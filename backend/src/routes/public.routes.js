/**
 * Lo unico que se sirve sin sesion: la informacion de venta de los cursos y el
 * formulario de interesados.
 *
 * Nada de aqui expone contenido del curriculo. Un desconocido puede ver que
 * cursos existen y de que van, pero no sus modulos ni sus clases: eso es lo que
 * se vende.
 */
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { env } from '../config/env.js';
import { ApiError, asyncHandler } from '../lib/http.js';
import { toJSON } from '../lib/serialize.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const leadSchema = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre'),
  telefono: z
    .string()
    .trim()
    .min(7, 'Escribe un telefono de contacto')
    .max(30, 'Ese telefono es demasiado largo'),
  email: z.string().trim().email('Ese correo no parece valido').optional().or(z.literal('')),
  nombreEstudiante: z.string().trim().max(120).optional().or(z.literal('')),
  edadEstudiante: z.coerce
    .number()
    .int()
    .min(3, 'Revisa la edad')
    .max(18, 'Este curso es para ninos')
    .optional()
    .nullable(),
  mensaje: z.string().trim().max(1000).optional().or(z.literal('')),
  courseId: z.string().min(1, 'Elige el curso que te interesa'),
  /// Campo trampa: invisible en el formulario, solo lo rellenan los bots. Se
  /// acepta cualquier valor a proposito; rechazarlo aqui le diria al bot que
  /// campo lo delato y volveria ajustado.
  web: z.string().max(200).optional(),
});

// Un formulario abierto a internet necesita freno. Es generoso para una familia
// que se equivoca y lo reenvia, y estrecho para un bot.
const limiteInteresados = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Hemos recibido varias solicitudes desde aqui. Intenta de nuevo en un rato o escribenos por telefono.',
  },
});

/**
 * Ajustes que la portada necesita saber antes de dibujarse. Va aparte del
 * catalogo porque no depende de la base de datos y puede cambiar sin tocar
 * cursos.
 */
router.get('/config', (_req, res) => {
  res.json({ whatsapp: env.whatsapp });
});

/**
 * Direccion legible para la pagina publica de cada curso. Se calcula del nombre
 * en vez de guardarse: con siete cursos no compensa una columna y una migracion,
 * y asi renombrar un curso arregla tambien su direccion.
 *
 * El precio de calcularlo: cambiar el nombre rompe los enlaces que alguien ya
 * haya compartido. Si algun dia se reparten enlaces en volumen, toca guardarlo.
 */
const aSlug = (nombre) =>
  nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Cursos que se ofrecen, con lo justo para decidir si interesan. */
router.get(
  '/courses',
  asyncHandler(async (_req, res) => {
    const courses = await prisma.course.findMany({
      where: { activo: true },
      orderBy: [{ orden: 'asc' }, { nombre: 'asc' }],
      select: {
        id: true,
        nombre: true,
        descripcion: true,
        duracionMeses: true,
        edadSugerida: true,
        _count: { select: { modulos: true } },
      },
    });

    res.json(
      toJSON(
        courses.map(({ _count, ...curso }) => ({
          ...curso,
          slug: aSlug(curso.nombre),
          modulos: _count.modulos,
        })),
      ),
    );
  }),
);

/**
 * Un curso con su temario, para su propia pagina de venta.
 *
 * **Donde esta la linea.** Salen los modulos con su objetivo y cuantas clases
 * tiene cada uno: es lo que convence a una familia y lo mismo que lleva el PDF
 * del plan. NO salen los titulos de las clases ni su contenido. Esto es una
 * pagina abierta a internet, y el plan clase a clase es lo que se entrega
 * cuando alguien pregunta, no lo que se regala a quien pase por delante.
 */
router.get(
  '/courses/:slug',
  asyncHandler(async (req, res) => {
    // Se busca por slug calculado, asi que hay que mirarlos todos. Con este
    // numero de cursos es una consulta trivial y evita guardar el slug.
    const courses = await prisma.course.findMany({
      where: { activo: true },
      select: { id: true, nombre: true },
    });
    const encontrado = courses.find((c) => aSlug(c.nombre) === req.params.slug);
    if (!encontrado) throw ApiError.notFound('Ese curso no existe o ya no se ofrece');

    const curso = await prisma.course.findUnique({
      where: { id: encontrado.id },
      select: {
        id: true,
        nombre: true,
        descripcion: true,
        duracionMeses: true,
        edadSugerida: true,
        modulos: {
          orderBy: [{ orden: 'asc' }, { numero: 'asc' }],
          select: {
            numero: true,
            nombre: true,
            objetivo: true,
            _count: { select: { clases: true } },
          },
        },
      },
    });

    res.json(
      toJSON({
        ...curso,
        slug: req.params.slug,
        totalClases: curso.modulos.reduce((n, m) => n + m._count.clases, 0),
        modulos: curso.modulos.map(({ _count, ...m }) => ({ ...m, clases: _count.clases })),
      }),
    );
  }),
);

router.post(
  '/leads',
  limiteInteresados,
  validate(leadSchema),
  asyncHandler(async (req, res) => {
    const { web, email, nombreEstudiante, mensaje, courseId, ...datos } = req.body;

    // Un bot que rellena el campo trampa recibe la misma respuesta que una
    // persona: si le dijeramos que fue rechazado, ajustaria y volveria.
    if (web) return res.status(201).json({ mensaje: 'Recibido' });

    // Un curso archivado o inexistente no invalida el interes: se guarda sin
    // curso y el vendedor lo aclara en la llamada.
    const curso = await prisma.course.findFirst({ where: { id: courseId, activo: true } });

    await prisma.lead.create({
      data: {
        ...datos,
        email: email || null,
        nombreEstudiante: nombreEstudiante || null,
        mensaje: mensaje || null,
        courseId: curso?.id ?? null,
      },
    });

    // No se devuelve el registro creado: nada de lo que hay dentro le sirve a
    // quien envia el formulario, y menos su id.
    res.status(201).json({ mensaje: 'Recibido' });
  }),
);

export default router;
