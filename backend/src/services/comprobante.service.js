import { prisma } from '../lib/prisma.js';
import { enviar } from '../lib/correo.js';
import { env } from '../config/env.js';
import { MARCA } from '../lib/marca.js';

/**
 * El comprobante de pago que recibe la familia.
 *
 * **Qué es y qué no es.** Es un comprobante: deja constancia de qué se pagó,
 * cuánto y cuándo, con su referencia. No es una factura electrónica con valor
 * fiscal, que en Colombia tiene requisitos propios y la emite la DIAN a través
 * de un proveedor autorizado. El texto no dice "factura" en ningún sitio, para
 * no insinuar algo que no es.
 *
 * **Un fallo del correo no afecta al pago.** Esto se llama desde el webhook,
 * ya con el pago registrado. Si el servidor de correo no responde, se anota y
 * se sigue: el dinero entró y el acceso está concedido pase lo que pase.
 *
 * **No se manda dos veces.** Wompi puede reenviar un evento, así que el cobro
 * guarda cuándo se envió y no se vuelve a enviar.
 */

const TIPOS = {
  CURSO_COMPLETO: 'Curso completo',
  MENSUALIDAD: 'Mensualidad',
  MODULO: 'Un módulo',
  CLASE: 'Una clase',
};

const pesos = (centavos) => `$${(centavos / 100).toLocaleString('es-CO')} COP`;

const fecha = (d) =>
  new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

/** El HTML del correo. Tablas y estilos en línea: es lo que entienden los gestores de correo. */
function cuerpo({ nombre, concepto, tipo, centavos, referencia, cuando, equivalente }) {
  const fila = (k, v) =>
    `<tr><td style="padding:10px 0;color:#737A8C;font-size:14px;">${k}</td>` +
    `<td style="padding:10px 0;text-align:right;color:#141824;font-size:14px;font-weight:600;">${v}</td></tr>`;

  return `<!doctype html><html lang="es"><body style="margin:0;background:#F4F6FF;padding:28px 14px;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" style="max-width:520px;margin:0 auto;background:#fff;border-radius:14px;padding:32px;">
    <tr><td>
      <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#2E38C9;font-weight:bold;">${MARCA}</p>
      <h1 style="margin:10px 0 0;font-size:24px;color:#141824;">Recibimos tu pago</h1>
      <p style="margin:14px 0 0;font-size:15px;line-height:1.55;color:#525A6E;">
        Hola${nombre ? ` ${nombre}` : ''}, gracias. Este es el comprobante de tu pago.
        Te escribimos pronto para coordinar el horario.
      </p>

      <table role="presentation" style="width:100%;margin-top:24px;border-top:1px solid #E9EAF0;">
        ${fila('Concepto', concepto)}
        ${fila('Tipo', TIPOS[tipo] ?? tipo)}
        ${fila('Valor', pesos(centavos) + (equivalente ? ` <span style="color:#737A8C;font-weight:400;">(≈ ${equivalente})</span>` : ''))}
        ${fila('Fecha', fecha(cuando))}
        ${fila('Referencia', `<code style="font-size:13px;">${referencia}</code>`)}
      </table>

      <p style="margin:26px 0 0;font-size:13px;line-height:1.6;color:#737A8C;">
        Guarda este correo. Si algo no cuadra, respóndelo y lo revisamos.
      </p>
      ${
        env.sitioUrl
          ? `<p style="margin:18px 0 0;font-size:13px;"><a href="${env.sitioUrl}" style="color:#2E38C9;">${env.sitioUrl.replace(/^https?:\/\//, '')}</a></p>`
          : ''
      }
    </td></tr>
  </table>
</body></html>`;
}

/** La versión en texto plano, para quien no ve HTML y para los filtros de spam. */
function textoPlano({ nombre, concepto, tipo, centavos, referencia, cuando }) {
  return [
    `${MARCA} · Comprobante de pago`,
    '',
    `Hola${nombre ? ` ${nombre}` : ''}, recibimos tu pago. Gracias.`,
    '',
    `Concepto:   ${concepto}`,
    `Tipo:       ${TIPOS[tipo] ?? tipo}`,
    `Valor:      ${pesos(centavos)}`,
    `Fecha:      ${fecha(cuando)}`,
    `Referencia: ${referencia}`,
    '',
    'Te escribimos pronto para coordinar el horario.',
    'Si algo no cuadra, responde a este correo.',
  ].join('\n');
}

/**
 * Manda el comprobante de un cobro aprobado. Nunca lanza.
 *
 * @param {string} chargeId
 * @returns {Promise<{enviado: boolean, motivo?: string}>}
 */
export async function enviarComprobante(chargeId) {
  try {
    const cobro = await prisma.charge.findUnique({
      where: { id: chargeId },
      include: {
        student: {
          select: {
            nombre: true,
            apellido: true,
            // El correo de una familia esta en el acudiente o en su cuenta de
            // acceso; el estudiante no tiene uno propio. Un nino de diez anos
            // no recibe la factura.
            acudienteEmail: true,
            acudienteNombre: true,
            user: { select: { email: true } },
          },
        },
      },
    });

    if (!cobro) return { enviado: false, motivo: 'el cobro no existe' };
    if (cobro.estado !== 'APROBADO') return { enviado: false, motivo: 'el cobro no está aprobado' };
    if (cobro.comprobanteEnviadoEn) return { enviado: false, motivo: 'ya se había enviado' };

    // El correo del pagador manda sobre los demas: es quien acaba de pagar y
    // la direccion que escribio en la pasarela hace un segundo. Despues el
    // del acudiente, y por ultimo el de la cuenta de acceso.
    const para =
      cobro.pagadorEmail || cobro.student?.acudienteEmail || cobro.student?.user?.email || null;
    if (!para) return { enviado: false, motivo: 'no hay correo al que mandarlo' };

    const nombre =
      (cobro.pagadorNombre || cobro.student?.acudienteNombre || cobro.student?.nombre || '')
        .split(' ')[0] || null;
    const equivalente =
      env.tasaUsd > 0 ? `US$${Math.round(cobro.centavos / 100 / env.tasaUsd).toLocaleString('es-CO')}` : null;

    const datos = {
      nombre,
      concepto: cobro.concepto,
      tipo: cobro.tipo,
      centavos: cobro.centavos,
      referencia: cobro.referencia,
      cuando: cobro.updatedAt ?? new Date(),
      equivalente,
    };

    const resultado = await enviar({
      para,
      asunto: `Comprobante de tu pago · ${MARCA}`,
      html: cuerpo(datos),
      texto: textoPlano(datos),
    });

    if (resultado.enviado) {
      await prisma.charge.update({
        where: { id: cobro.id },
        data: { comprobanteEnviadoEn: new Date() },
      });
    }
    return resultado;
  } catch (e) {
    // Nunca hacia arriba: ver la cabecera del fichero.
    const motivo = [e.code, e.message].filter(Boolean).join(': ') || String(e);
    console.error(`[comprobante] falló para el cobro ${chargeId}: ${motivo}`);
    return { enviado: false, motivo };
  }
}
