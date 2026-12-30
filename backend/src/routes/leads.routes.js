/**
 * Gestion de interesados. La usan el vendedor y el admin.
 *
 * Entran por dos puertas: el formulario publico de la portada, y el alta a mano
 * de aqui (`POST /`), para los contactos propios a los que se va a llamar sin
 * que hayan dejado sus datos en ningun sitio.
 *
 * El paso importante es `POST /:id/convertir`: crea la cuenta de la familia, la
 * ficha del nino y su acceso al curso en una sola operacion. Esta aqui y no en
 * `/users` a proposito, porque asi el vendedor puede dar de alta una familia sin
 * que se le abra la gestion de usuarios entera.
 */
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { ApiError, asyncHandler, paginated, parsePagination } from '../lib/http.js';
import { publicUser, toJSON } from '../lib/serialize.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { sincronizarAccesos } from '../services/access.service.js';

const router = Router();
router.use(authenticate, authorize('ADMIN', 'VENDEDOR'));

const ESTADOS = ['NUEVO', 'CONTACTADO', 'INSCRITO', 'DESCARTADO'];

const updateSchema = z.object({
  estado: z.enum(ESTADOS).optional(),
  notas: z.string().max(2000).optional().nullable(),
});

/**
 * Alta a mano, para los contactos que no salen del formulario publico: el
 * conocido al que se va a llamar, el papa que pregunto en la puerta del
 * colegio. Se parece al del formulario pero con una diferencia deliberada: ahi
 * el curso es obligatorio —la familia entro por un curso concreto— y aqui no,
 * porque cuando uno apunta a un conocido todavia no sabe cual le encaja.
 */
const crearSchema = z.object({
  nombre: z.string().trim().min(2, 'Escribe el nombre de la persona'),
  telefono: z.string().trim().min(7, 'Escribe un telefono de contacto').max(30),
  email: z.string().trim().email('Ese correo no parece valido').optional().or(z.literal('')),
  nombreEstudiante: z.string().trim().max(120).optional().or(z.literal('')),
  edadEstudiante: z.coerce.number().int().min(3, 'Revisa la edad').max(18).optional().nullable(),
  courseId: z.string().optional().nullable(),
  notas: z.string().trim().max(2000).optional().or(z.literal('')),
});

/** Solo los digitos: "300 123 4567" y "3001234567" son el mismo telefono. */
const soloDigitos = (t) => String(t).replace(/\D/g, '');

const convertirSchema = z.object({
  nombre: z.string().min(2, 'El nombre de la cuenta es obligatorio'),
  email: z.string().email('Email invalido'),
  password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres'),
  telefono: z.string().optional().nullable(),
  estudiante: z.object({
    nombre: z.string().min(2, 'El nombre del nino es obligatorio'),
    apellido: z.string().optional().nullable(),
    courseIds: z.array(z.string()).min(1, 'Debes asignarle al menos un curso'),
  }),
});

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const { estado, search } = req.query;

    const where = {
      ...(estado && ESTADOS.includes(estado) ? { estado } : {}),
      // Quien ya pago y todavia no tiene cuenta: lo mas urgente de esta lista.
      ...(req.query.pago === 'true'
        ? { pagoConfirmadoEn: { not: null }, userId: null }
        : {}),
      ...(search
        ? {
            OR: [
              { nombre: { contains: search, mode: 'insensitive' } },
              { telefono: { contains: search, mode: 'insensitive' } },
              { email: { contains: search, mode: 'insensitive' } },
              { nombreEstudiante: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [leads, total, porEstado, pagaron] = await Promise.all([
      prisma.lead.findMany({
        where,
        skip,
        take: limit,
        // Los nuevos primero: son los que hay que llamar hoy.
        // Quien pago y no tiene cuenta, primero de todo. Va en la consulta y
        // no sobre el resultado: ordenar despues solo reordena los que ya
        // vinieron, y quien pagara mas alla del limite no llegaria a entrar.
        orderBy: [{ pagoConfirmadoEn: { sort: 'desc', nulls: 'last' } }, { estado: 'asc' }, { createdAt: 'desc' }],
        include: {
          course: { select: { id: true, nombre: true } },
          atendidoPor: { select: { id: true, nombre: true } },
          user: { select: { id: true, email: true } },
          // Lo que haya pagado ya. Sin esto, en la lista un interesado que
          // pago se ve exactamente igual que uno al que solo se llamo.
          cobros: {
            where: { estado: 'APROBADO' },
            select: { referencia: true, centavos: true, concepto: true, createdAt: true },
            orderBy: { createdAt: 'desc' },
          },
        },
      }),
      prisma.lead.count({ where }),
      prisma.lead.groupBy({ by: ['estado'], _count: { _all: true } }),
      prisma.lead.count({ where: { pagoConfirmadoEn: { not: null }, userId: null } }),
    ]);

    res.json({
      ...paginated(toJSON(leads), total, { page, limit }),
      resumen: {
        ...Object.fromEntries(ESTADOS.map((e) => [
          e,
          porEstado.find((p) => p.estado === e)?._count._all ?? 0,
        ])),
        PAGARON: pagaron,
      },
    });
  }),
);

router.post(
  '/',
  validate(crearSchema),
  asyncHandler(async (req, res) => {
    const { nombre, telefono, email, nombreEstudiante, edadEstudiante, courseId, notas } = req.body;

    // Llamar dos veces al mismo conocido para venderle lo mismo es peor que no
    // llamarlo, asi que se avisa antes de duplicarlo. Se comparan los digitos
    // porque nadie escribe un telefono igual dos veces.
    const digitos = soloDigitos(telefono);
    const existentes = await prisma.lead.findMany({
      take: 2000,
      select: { id: true, nombre: true, telefono: true, estado: true },
    });
    const repetido = existentes.find((l) => soloDigitos(l.telefono) === digitos);
    if (repetido) {
      throw ApiError.conflict(
        `Ya tienes a ${repetido.nombre} con ese teléfono. Búscalo en la lista en vez de crearlo otra vez.`,
      );
    }

    // Un curso archivado o inexistente no invalida el alta: se guarda sin curso
    // y se decide luego, igual que hace el formulario publico.
    const curso = courseId
      ? await prisma.course.findFirst({ where: { id: courseId, activo: true } })
      : null;

    const lead = await prisma.lead.create({
      data: {
        nombre,
        telefono,
        email: email || null,
        nombreEstudiante: nombreEstudiante || null,
        edadEstudiante: edadEstudiante ?? null,
        notas: notas || null,
        courseId: curso?.id ?? null,
        // Quien lo apunta se queda como responsable de llamarlo.
        atendidoPorId: req.user.id,
      },
      include: {
        course: { select: { id: true, nombre: true } },
        atendidoPor: { select: { id: true, nombre: true } },
        user: { select: { id: true, email: true } },
      },
    });

    res.status(201).json(toJSON(lead));
  }),
);

router.patch(
  '/:id',
  validate(updateSchema),
  asyncHandler(async (req, res) => {
    const lead = await prisma.lead.findUnique({ where: { id: req.params.id } });
    if (!lead) throw ApiError.notFound('Interesado no encontrado');

    const { estado, notas } = req.body;

    const actualizado = await prisma.lead.update({
      where: { id: lead.id },
      data: {
        ...(estado ? { estado } : {}),
        ...(notas !== undefined ? { notas } : {}),
        // Quien lo mueve se queda como responsable, para saber a quien preguntar.
        atendidoPorId: req.user.id,
        // La fecha del primer contacto no se pisa si vuelve a tocarse.
        ...(estado && estado !== 'NUEVO' && !lead.contactadoEn
          ? { contactadoEn: new Date() }
          : {}),
      },
      include: {
        course: { select: { id: true, nombre: true } },
        atendidoPor: { select: { id: true, nombre: true } },
        user: { select: { id: true, email: true } },
      },
    });

    res.json(toJSON(actualizado));
  }),
);

/**
 * Borra un interesado. Solo ADMIN.
 *
 * **Por que solo el administrador** y no tambien quien hace las llamadas: un
 * interesado borrado no se recupera, y quien llama no tiene por que cargar con
 * esa decision. Marcarlo como descartado es lo suyo; borrarlo es otra cosa.
 *
 * **Lo que NO se lleva por delante.** Si el interesado tiene cobros, estos
 * sobreviven con su vinculo vacio (`onDelete: SetNull` en el esquema), asi que
 * el dinero sigue en Finanzas. Borrar un interesado no puede hacer desaparecer
 * un pago: eso descuadraria la contabilidad sin que nadie se entere.
 *
 * **Por eso hace falta confirmar cuando hay dinero de por medio.** Sin
 * `?confirmar=true` se responde 409 explicando que hay un pago, en vez de
 * borrar y que se descubra despues. Un interesado de prueba no tiene pagos y
 * se borra directo.
 */
router.delete(
  '/:id',
  authorize('ADMIN'),
  asyncHandler(async (req, res) => {
    const lead = await prisma.lead.findUnique({
      where: { id: req.params.id },
      include: { cobros: { select: { id: true, estado: true, centavos: true } } },
    });
    if (!lead) throw ApiError.notFound('Interesado no encontrado');

    if (lead.userId) {
      throw ApiError.conflict(
        'Este interesado ya tiene una cuenta de familia creada. Borra la cuenta desde Usuarios si de verdad quieres quitarlo.',
      );
    }

    const pagados = lead.cobros.filter((c) => c.estado === 'APROBADO');
    if (pagados.length > 0 && req.query.confirmar !== 'true') {
      const total = pagados.reduce((n, c) => n + c.centavos, 0) / 100;
      throw ApiError.conflict(
        `Este interesado tiene ${pagados.length} pago(s) por $${total.toLocaleString('es-CO')}. ` +
          'Si lo borras, los pagos siguen en Finanzas pero pierden a quién pertenecen.',
      );
    }

    await prisma.lead.delete({ where: { id: lead.id } });
    res.json({ borrado: true, nombre: lead.nombre, pagosHuerfanos: pagados.length });
  }),
);

/** Crea la cuenta de la familia, el nino y sus cursos a partir del interesado. */
router.post(
  '/:id/convertir',
  validate(convertirSchema),
  asyncHandler(async (req, res) => {
    const lead = await prisma.lead.findUnique({ where: { id: req.params.id } });
    if (!lead) throw ApiError.notFound('Interesado no encontrado');
    if (lead.userId) throw ApiError.conflict('Este interesado ya tiene una cuenta creada');

    const { nombre, email, password, telefono, estudiante } = req.body;

    const repetido = await prisma.user.findUnique({ where: { email } });
    if (repetido) throw ApiError.conflict('Ya existe una cuenta con ese correo');

    const cursos = await prisma.course.findMany({
      where: { id: { in: estudiante.courseIds } },
      select: { id: true },
    });
    if (cursos.length !== estudiante.courseIds.length) {
      throw ApiError.badRequest('Alguno de los cursos indicados no existe');
    }

    // La cuenta y el nino se crean juntos: una cuenta sin nino no ve nada, y es
    // justo el estado a medias que hay que evitar.
    const creado = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          nombre,
          email,
          passwordHash: await bcrypt.hash(password, 10),
          rol: 'ESTUDIANTE',
          telefono: telefono || lead.telefono,
        },
      });

      const student = await tx.student.create({
        data: {
          nombre: estudiante.nombre,
          apellido: estudiante.apellido || null,
          userId: user.id,
          acudienteNombre: nombre,
          acudienteTelefono: lead.telefono,
          acudienteEmail: lead.email,
        },
      });

      await tx.lead.update({
        where: { id: lead.id },
        data: {
          estado: 'INSCRITO',
          userId: user.id,
          atendidoPorId: req.user.id,
          contactadoEn: lead.contactadoEn ?? new Date(),
        },
      });

      /**
       * Si ya habia pagado en linea, ese dinero estaba cobrado pero sin pago
       * contable: un pago pertenece obligatoriamente a un alumno, y hasta
       * ahora no habia alumno. Este es el momento en que lo hay.
       *
       * Se enlaza en vez de crear uno nuevo para que no se cuente dos veces: el
       * resumen financiero suma los cobros sin pago asignado, y en cuanto este
       * queda enlazado deja de aparecer ahi.
       */
      const cobrados = await tx.charge.findMany({
        where: { leadId: lead.id, estado: 'APROBADO', paymentId: null },
      });

      for (const cobro of cobrados) {
        const pago = await tx.payment.create({
          data: {
            studentId: student.id,
            monto: cobro.centavos / 100,
            fecha: cobro.updatedAt,
            metodoPago: 'TARJETA',
            tipo: cobro.tipo,
            periodoCubierto: cobro.periodoCubierto,
            concepto: cobro.concepto,
            nota: `Pagado en línea antes de crear la cuenta · ${cobro.referencia}`,
            courseId: cobro.courseId,
            moduleId: cobro.moduleId,
            classId: cobro.classId,
          },
        });
        await tx.charge.update({
          where: { id: cobro.id },
          data: { paymentId: pago.id, studentId: student.id },
        });
      }

      return { user, student, cobrosEnlazados: cobrados.length };
    });

    await sincronizarAccesos(creado.student.id, estudiante.courseIds, req.user.id);

    res.status(201).json({
      usuario: publicUser(creado.user),
      estudiante: toJSON(creado.student),
    });
  }),
);

export default router;
