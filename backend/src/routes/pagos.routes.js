/**
 * Cobros por Wompi.
 *
 * Tres puertas, con publicos muy distintos:
 *
 *   POST /pagos/checkout        quien compra. Puede no tener sesion: alguien
 *                               que llega desde la pagina de un curso todavia
 *                               no es cliente.
 *   POST /pagos/wompi/eventos   solo Wompi. Lo unico que lo autoriza es la
 *                               firma del evento; no hay sesion que valga.
 *   GET  /pagos/cobros/:ref     el navegador al volver de pagar, para saber
 *                               como quedo. Lee NUESTRA base, no la de Wompi.
 */
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { env } from '../config/env.js';
import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../lib/http.js';
import { eventoEsAutentico } from '../lib/wompi.js';
import { validate } from '../middleware/validate.js';
import { authenticate } from '../middleware/auth.js';
import { aplicarResultado, catalogoDePrecios, crearCobro } from '../services/cobros.service.js';

const router = Router();

const checkoutSchema = z.object({
  tipo: z.enum(['MENSUALIDAD', 'CURSO_COMPLETO', 'MODULO', 'CLASE']),
  courseId: z.string().optional().nullable(),
  moduleId: z.string().optional().nullable(),
  classId: z.string().optional().nullable(),
  studentId: z.string().optional().nullable(),
  leadId: z.string().optional().nullable(),
  // Nota: no hay campo de monto, y no es un olvido. El precio lo pone el
  // servidor; aceptarlo del cliente seria dejar que cada cual decida cuanto
  // paga.
  pagador: z
    .object({
      nombre: z.string().trim().min(2, 'Escribe tu nombre'),
      email: z.string().trim().email('Ese correo no parece válido'),
      telefono: z.string().trim().min(7, 'Escribe un teléfono').max(30),
    })
    .optional(),
});

/**
 * Que se puede comprar hoy y a que precio.
 *
 * Devuelve tambien el ambiente. No es un dato secreto —el prefijo de la llave
 * publica ya lo delata, y esa llave viaja en el HTML— y sirve para comprobar
 * desde fuera si la pasarela esta cobrando de verdad o sigue en pruebas. Es la
 * diferencia entre creer que se hizo el cambio y saberlo.
 */
router.get(
  '/precios',
  asyncHandler(async (req, res) => {
    res.json({
      activo: env.wompi.configurado,
      ambiente: env.wompi.ambiente,
      cobraDeVerdad: env.wompi.ambiente === 'prod',
      moneda: 'COP',
      // Solo para ensenar un equivalente; se cobra en pesos pase lo que pase.
      ...(env.tasaUsd > 0 ? { usd: { tasa: env.tasaUsd, fecha: env.tasaUsdFecha } } : {}),
      // Con `courseId` se devuelven los precios de ese curso. Sin el, los
      // generales. La pagina de un curso tiene que mostrar SU precio: uno que
      // cambiara al llegar a la pasarela seria peor que no mostrarlo.
      opciones: await catalogoDePrecios(req.query.courseId ?? null),
    });
  }),
);

/**
 * Crea un cobro. Abierto sin sesion, asi que lleva freno: un formulario de
 * pago abierto a internet se usa para probar tarjetas robadas en serie.
 */
router.post(
  '/checkout',
  rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Demasiados intentos de pago desde aquí. Intenta de nuevo en un rato.' },
  }),
  validate(checkoutSchema),
  asyncHandler(async (req, res) => {
    const base = env.sitioUrl ?? `${req.protocol}://${req.get('host')}`;
    const cobro = await crearCobro({ ...req.body, redirectUrl: `${base}/pago` });
    res.status(201).json(cobro);
  }),
);

/**
 * El webhook de Wompi.
 *
 * Lo primero y mas importante es la firma: sin ella, cualquiera que descubra
 * esta direccion puede mandar un "pago aprobado" y abrirse un curso gratis.
 *
 * Los codigos de respuesta estan elegidos pensando en los reintentos de Wompi,
 * que repite el aviso hasta tres veces si no recibe un 200:
 *
 *   401  firma invalida. No viene de Wompi, no hay nada que reintentar.
 *   200  procesado, o referencia que no es nuestra. En ambos casos, listo.
 *   500  fallo nuestro. Aqui SI queremos que reintente.
 */
router.post(
  '/wompi/eventos',
  asyncHandler(async (req, res) => {
    const evento = req.body;

    if (!env.wompi.eventsSecret) {
      console.error('[wompi] llega un evento y no hay WOMPI_EVENTS_SECRET configurado');
      return res.status(500).json({ error: 'Pagos sin configurar' });
    }

    if (!eventoEsAutentico(evento, env.wompi.eventsSecret, req.get('X-Event-Checksum'))) {
      console.warn('[wompi] evento con firma inválida, descartado');
      return res.status(401).json({ error: 'Firma inválida' });
    }

    // Un evento de Sandbox no debe tocar datos reales, ni al reves.
    if (evento.environment && evento.environment !== env.wompi.ambiente) {
      console.warn(`[wompi] evento de ambiente "${evento.environment}" descartado`);
      return res.status(200).json({ recibido: true, ignorado: 'otro ambiente' });
    }

    if (evento.event !== 'transaction.updated') {
      return res.status(200).json({ recibido: true, ignorado: evento.event });
    }

    const transaccion = evento.data?.transaction;
    if (!transaccion?.reference) return res.status(200).json({ recibido: true, ignorado: 'sin referencia' });

    const resultado = await aplicarResultado(transaccion);
    console.log(
      `[wompi] ${transaccion.reference} → ${transaccion.status}` +
        (resultado.aplicado ? ' (aplicado)' : ` (no aplicado: ${resultado.motivo})`),
    );
    return res.status(200).json({ recibido: true });
  }),
);

/**
 * Como quedo un cobro. Lo consulta la pagina a la que Wompi devuelve al
 * usuario. Devuelve lo justo para pintar el resultado: ni datos del pagador ni
 * nada que no deba ver quien tenga la referencia.
 */
router.get(
  '/cobros/:referencia',
  asyncHandler(async (req, res) => {
    const cobro = await prisma.charge.findUnique({
      where: { referencia: req.params.referencia },
      select: {
        referencia: true,
        concepto: true,
        centavos: true,
        estado: true,
        metodoPago: true,
        createdAt: true,
        course: { select: { nombre: true } },
      },
    });
    if (!cobro) return res.status(404).json({ error: 'No encontramos ese pago' });
    res.json({ ...cobro, valor: cobro.centavos / 100 });
  }),
);

/** Los cobros de la plataforma, para el equipo. */
router.get(
  '/',
  authenticate,
  asyncHandler(async (req, res) => {
    if (!['ADMIN', 'VENDEDOR'].includes(req.user.rol)) {
      return res.status(403).json({ error: 'No tienes acceso a los cobros' });
    }
    const cobros = await prisma.charge.findMany({
      take: 100,
      orderBy: { createdAt: 'desc' },
      include: {
        course: { select: { nombre: true } },
        student: { select: { id: true, nombre: true, apellido: true } },
        lead: { select: { id: true, nombre: true } },
      },
    });
    res.json(cobros.map((c) => ({ ...c, valor: c.centavos / 100 })));
  }),
);

export default router;
