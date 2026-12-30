import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

/**
 * Enviar correo por SMTP, con el propio correo de la escuela.
 *
 * **Un fallo aqui NO puede tumbar lo que lo llamo.** Esto se usa desde el
 * webhook de pagos: si el servidor de correo esta caido, el pago sigue siendo
 * valido y tiene que quedar registrado igual. Por eso `enviar` nunca lanza:
 * devuelve si pudo o no, lo deja escrito en el registro, y quien lo llamo
 * sigue adelante. Un comprobante que no sale se reenvia a mano; un pago que no
 * se registra por culpa del correo es un cliente que pago y no tiene nada.
 *
 * **La clave no vive en el codigo.** `SMTP_CLAVE` es una variable de entorno y
 * no se escribe en ningun fichero del repositorio. En Gmail y en la mayoria de
 * proveedores hace falta una "clave de aplicacion", no la del correo.
 */

let transporte = null;

/** Se crea una sola vez: abrir una conexion por correo seria un desperdicio. */
function obtenerTransporte() {
  if (transporte) return transporte;
  if (!env.smtp.configurado) return null;

  transporte = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.puerto,
    // 465 es SSL directo; 587 y los demas negocian TLS despues de conectar.
    secure: env.smtp.puerto === 465,
    auth: { user: env.smtp.usuario, pass: env.smtp.clave },
  });
  return transporte;
}

/**
 * Manda un correo. Nunca lanza.
 *
 * @returns {Promise<{enviado: boolean, motivo?: string}>}
 */
export async function enviar({ para, asunto, html, texto }) {
  if (!para) return { enviado: false, motivo: 'sin destinatario' };

  const t = obtenerTransporte();
  if (!t) return { enviado: false, motivo: 'el correo no está configurado' };

  try {
    await t.sendMail({ from: env.smtp.desde, to: para, subject: asunto, html, text: texto });
    return { enviado: true };
  } catch (e) {
    // Se deja constancia pero no se propaga: ver la cabecera del fichero.
    // El motivo se compone con `code` porque los errores de red traen ahi lo
    // util —ECONNREFUSED, EAUTH, ETIMEDOUT— y a veces el mensaje viene vacio.
    // Un aviso sin motivo no sirve de nada cuando el correo falla de noche.
    const motivo = [e.code, e.message].filter(Boolean).join(': ') || String(e);
    console.error(`[correo] no se pudo enviar a ${para}: ${motivo}`);
    return { enviado: false, motivo };
  }
}

/** Para comprobar la configuracion sin mandarle nada a nadie. */
export async function comprobarConexion() {
  const t = obtenerTransporte();
  if (!t) return { ok: false, motivo: 'el correo no está configurado' };
  try {
    await t.verify();
    return { ok: true };
  } catch (e) {
    return { ok: false, motivo: [e.code, e.message].filter(Boolean).join(': ') || String(e) };
  }
}

/** Solo para las pruebas: olvida el transporte para que se vuelva a crear. */
export function reiniciarTransporte() {
  transporte = null;
}
