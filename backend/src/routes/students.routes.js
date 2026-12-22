import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { ApiError, asyncHandler, paginated, parsePagination } from '../lib/http.js';
import { toJSON } from '../lib/serialize.js';
import {
  accountStudentIds,
  authenticate,
  authorize,
  isAdmin,
  isTutor,
  isVendedor,
  tutorGroupIds,
} from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { sincronizarAccesos } from '../services/access.service.js';

const router = Router();
router.use(authenticate);

const studentSchema = z.object({
  nombre: z.string().min(2, 'El nombre es obligatorio'),
  apellido: z.string().optional().nullable(),
  fechaNacimiento: z.coerce.date().optional().nullable(),
  acudienteNombre: z.string().optional().nullable(),
  acudienteTelefono: z.string().optional().nullable(),
  acudienteEmail: z.string().email('Email de acudiente invalido').optional().nullable().or(z.literal('')),
  /// Las clases son en linea y ya hay familias fuera de Colombia: sin esto no
  /// se sabe a que hora les queda bien la clase.
  pais: z.string().max(60).optional().nullable().or(z.literal('')),
  notas: z.string().optional().nullable(),
  userId: z.string().optional().nullable(),
  activo: z.boolean().optional(),
  /// Cursos a los que el admin le da acceso (los que pago).
  courseIds: z.array(z.string()).optional(),
});

/**
 * Filtro base segun el rol: el admin ve todo, el tutor solo los estudiantes de
 * sus grupos y la cuenta estudiante/acudiente solo a sus propios hijos.
 */
async function scopeForUser(req) {
  if (isAdmin(req)) return {};
  // El vendedor los ve a todos porque necesita encontrar a la familia a la que
  // acaba de vender para registrarle el pago. Editarlos sigue siendo del admin.
  if (isVendedor(req)) return {};
  if (isTutor(req)) {
    const groupIds = await tutorGroupIds(req.user.id);
    return { inscripciones: { some: { groupId: { in: groupIds }, estado: 'ACTIVO' } } };
  }
  const ids = await accountStudentIds(req.user.id);
  return { id: { in: ids } };
}

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const scope = await scopeForUser(req);
    const { search, groupId, activo, sinCuenta } = req.query;

    const where = {
      ...scope,
      ...(activo !== undefined ? { activo: activo === 'true' } : {}),
      ...(groupId ? { inscripciones: { some: { groupId, estado: 'ACTIVO' } } } : {}),
      // Ninos sin cuenta de acceso: nadie puede entrar a ver sus cursos, asi que
      // hay que poder listarlos para vincularlos a una cuenta existente.
      ...(sinCuenta === 'true' ? { userId: null } : {}),
      ...(search
        ? {
            OR: [
              { nombre: { contains: search, mode: 'insensitive' } },
              { apellido: { contains: search, mode: 'insensitive' } },
              { acudienteNombre: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [students, total] = await Promise.all([
      prisma.student.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ activo: 'desc' }, { nombre: 'asc' }],
        include: {
          user: { select: { id: true, nombre: true, email: true } },
          // Un acceso puede ser de curso, de modulo o de clase suelta. Los tres
          // se muestran, asi que hacen falta los nombres de los tres niveles.
          accesos: {
            include: {
              course: { select: { id: true, nombre: true } },
              module: {
                select: {
                  id: true,
                  numero: true,
                  nombre: true,
                  course: { select: { id: true, nombre: true } },
                },
              },
              clase: {
                select: {
                  id: true,
                  numeroClase: true,
                  nombre: true,
                  module: { select: { course: { select: { id: true, nombre: true } } } },
                },
              },
            },
          },
          inscripciones: {
            where: { estado: 'ACTIVO' },
            include: { group: { select: { id: true, nombre: true, courseId: true } } },
          },
        },
      }),
      prisma.student.count({ where }),
    ]);

    res.json(paginated(toJSON(students), total, { page, limit }));
  }),
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const scope = await scopeForUser(req);
    const student = await prisma.student.findFirst({
      where: { AND: [{ id: req.params.id }, scope] },
      include: {
        user: { select: { id: true, nombre: true, email: true } },
        // Los tres niveles de acceso: curso entero, modulo suelto o clase
        // suelta. Hacen falta los tres para saber cuantas clases tiene pagadas.
        accesos: {
          include: {
            course: { select: { id: true, nombre: true, _count: { select: { modulos: true } } } },
            module: {
              select: {
                id: true,
                numero: true,
                nombre: true,
                course: { select: { id: true, nombre: true } },
                _count: { select: { clases: true } },
              },
            },
            clase: {
              select: {
                id: true,
                numeroClase: true,
                nombre: true,
                module: { select: { nombre: true, course: { select: { id: true, nombre: true } } } },
              },
            },
          },
        },
        pagos: {
          orderBy: { fecha: 'desc' },
          take: 50,
          include: { course: { select: { id: true, nombre: true } } },
        },
        cobros: {
          orderBy: { createdAt: 'desc' },
          take: 20,
          select: {
            referencia: true,
            concepto: true,
            centavos: true,
            estado: true,
            metodoPago: true,
            createdAt: true,
          },
        },
        inscripciones: {
          include: {
            group: {
              select: {
                id: true,
                nombre: true,
                diaSemana: true,
                hora: true,
                courseId: true,
                course: { select: { id: true, nombre: true } },
              },
            },
          },
        },
        asistencias: {
          include: {
            groupProgress: {
              include: { clase: { include: { module: { select: { numero: true, nombre: true } } } } },
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 50,
        },
      },
    });
    if (!student) throw ApiError.notFound('Estudiante no encontrado');

    const totalAsistencias = student.asistencias.length;
    const presentes = student.asistencias.filter((a) => a.asistio).length;

    /**
     * Cuantas clases tiene habilitadas de verdad.
     *
     * Un acceso puede venir de tres sitios y hay que contarlos distinto: el de
     * un curso entero vale por todas sus clases, el de un modulo por las suyas,
     * y el de una clase suelta por una. Se cuentan los ids para no sumar dos
     * veces la misma clase cuando alguien tiene el curso Y una clase suelta del
     * mismo curso, que pasa cuando primero compro una y luego el curso entero.
     */
    const cursosConAcceso = student.accesos.filter((a) => a.courseId).map((a) => a.courseId);
    const clasesDeEsosCursos = cursosConAcceso.length
      ? await prisma.class.findMany({
          where: { module: { courseId: { in: cursosConAcceso } } },
          select: { id: true },
        })
      : [];
    const modulosSueltos = student.accesos.filter((a) => a.moduleId && !cursosConAcceso.length).map((a) => a.moduleId);
    const clasesDeEsosModulos = modulosSueltos.length
      ? await prisma.class.findMany({ where: { moduleId: { in: modulosSueltos } }, select: { id: true } })
      : [];

    const idsClases = new Set([
      ...clasesDeEsosCursos.map((c) => c.id),
      ...clasesDeEsosModulos.map((c) => c.id),
      ...student.accesos.filter((a) => a.classId).map((a) => a.classId),
    ]);

    const totalPagado = student.pagos.reduce((acc, p) => acc + Number(p.monto), 0);

    res.json({
      ...toJSON(student),
      resumen: {
        clasesRegistradas: totalAsistencias,
        asistencias: presentes,
        inasistencias: totalAsistencias - presentes,
        porcentajeAsistencia: totalAsistencias ? Math.round((presentes / totalAsistencias) * 100) : null,
        clasesConAcceso: idsClases.size,
        cursosConAcceso: new Set(cursosConAcceso).size,
        totalPagado,
        ultimoPago: student.pagos[0]?.fecha ?? null,
      },
    });
  }),
);

router.post(
  '/',
  authorize('ADMIN'),
  validate(studentSchema),
  asyncHandler(async (req, res) => {
    const { courseIds, ...data } = req.body;
    if (data.acudienteEmail === '') data.acudienteEmail = null;
    if (data.pais === '') data.pais = null;

    const student = await prisma.student.create({ data });
    if (courseIds?.length) await sincronizarAccesos(student.id, courseIds, req.user.id);

    res.status(201).json(toJSON(student));
  }),
);

router.patch(
  '/:id',
  authorize('ADMIN'),
  validate(studentSchema.partial()),
  asyncHandler(async (req, res) => {
    const { courseIds, ...data } = req.body;
    if (data.acudienteEmail === '') data.acudienteEmail = null;
    if (data.pais === '') data.pais = null;

    const student = await prisma.student.update({ where: { id: req.params.id }, data });
    // Se envia la lista completa: lo que no venga se revoca.
    if (courseIds) await sincronizarAccesos(student.id, courseIds, req.user.id);

    const actualizado = await prisma.student.findUnique({
      where: { id: student.id },
      include: { accesos: { include: { course: { select: { id: true, nombre: true } } } } },
    });
    res.json(toJSON(actualizado));
  }),
);

/** Baja logica para no perder asistencia ni historial de pagos. */
router.delete(
  '/:id',
  authorize('ADMIN'),
  asyncHandler(async (req, res) => {
    const student = await prisma.student.update({
      where: { id: req.params.id },
      data: { activo: false },
    });
    await prisma.studentGroup.updateMany({
      where: { studentId: student.id, estado: 'ACTIVO' },
      data: { estado: 'RETIRADO' },
    });
    res.json({ mensaje: 'Estudiante dado de baja', student: toJSON(student) });
  }),
);

export default router;
