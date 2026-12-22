/**
 * Las dos firmas de Wompi.
 *
 * Son lo unico de esta integracion que no se puede equivocar sin consecuencias:
 * la primera evita que alguien cambie el monto antes de pagar, y la segunda
 * evita que alguien invente un pago aprobado que nunca ocurrio. Todo lo demas
 * se arregla; esto se cobra.
 *
 * Las dos funciones estan verificadas contra los ejemplos de la documentacion
 * oficial, que publica la cadena de entrada y el hash esperado. La suite usa
 * esos mismos valores: si Wompi cambiara el algoritmo, las pruebas se caen
 * antes que el dinero.
 *
 * Referencias:
 *   https://docs.wompi.co/docs/colombia/widget-checkout-web/  (firma de integridad)
 *   https://docs.wompi.co/docs/colombia/eventos/              (firma de eventos)
 */
import crypto from 'node:crypto';

const sha256 = (cadena) => crypto.createHash('sha256').update(cadena, 'utf8').digest('hex');

/**
 * Firma de integridad para el Checkout.
 *
 * Es el hash de referencia + monto en centavos + moneda + secreto, EN ESE
 * ORDEN. Si se altera cualquiera de los tres primeros por el camino —por
 * ejemplo bajando el monto en el formulario— la firma deja de cuadrar y Wompi
 * rechaza la transaccion.
 *
 * `expiraEn`, si se envia, va entre la moneda y el secreto.
 */
export function firmaDeIntegridad({ referencia, centavos, moneda = 'COP', expiraEn, secreto }) {
  if (!secreto) throw new Error('Falta WOMPI_INTEGRITY_SECRET');
  const cadena = `${referencia}${centavos}${moneda}${expiraEn ?? ''}${secreto}`;
  return sha256(cadena);
}

/**
 * Comprueba que un evento viene de Wompi y no de alguien que descubrio la URL.
 *
 * El checksum se construye concatenando los valores de los campos que el propio
 * evento lista en `signature.properties`, luego el timestamp, luego el secreto
 * de eventos.
 *
 * **Las propiedades se leen del evento, nunca se dan por fijas.** La
 * documentacion avisa de que esa lista puede cambiar con el tiempo; un codigo
 * que asuma las tres de hoy empezaria a rechazar eventos legitimos el dia que
 * Wompi anada una cuarta, y los pagos dejarian de registrarse sin que nadie se
 * entere.
 */
export function eventoEsAutentico(evento, secreto, checksumCabecera) {
  if (!secreto) throw new Error('Falta WOMPI_EVENTS_SECRET');

  const propiedades = evento?.signature?.properties;
  const esperado = checksumCabecera || evento?.signature?.checksum;
  if (!Array.isArray(propiedades) || propiedades.length === 0 || !esperado) return false;
  if (evento?.timestamp === undefined || evento?.timestamp === null) return false;

  // "transaction.amount_in_cents" se resuelve bajando por el objeto data.
  const valores = propiedades.map((ruta) =>
    ruta.split('.').reduce((obj, clave) => (obj == null ? undefined : obj[clave]), evento.data),
  );
  // Un campo que no existe hace que la firma no cuadre; mejor eso que firmar
  // sobre "undefined" y dar por bueno un evento al que le faltan datos.
  if (valores.some((v) => v === undefined || v === null)) return false;

  const calculado = sha256(`${valores.join('')}${evento.timestamp}${secreto}`);

  // Comparacion en tiempo constante: comparar hashes con === filtra informacion
  // por el tiempo que tarda en fallar.
  const a = Buffer.from(calculado, 'utf8');
  const b = Buffer.from(String(esperado).toLowerCase(), 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/**
 * Referencia unica de la transaccion. Wompi exige que no se repita nunca: dos
 * pagos con la misma referencia son, para ellos, el mismo pago.
 *
 * Lleva dentro a quien y que se le cobra para poder reconstruirlo desde el
 * dashboard de Wompi sin abrir la base de datos.
 */
export function nuevaReferencia(prefijo = 'LP') {
  const momento = Date.now().toString(36).toUpperCase();
  const azar = crypto.randomBytes(5).toString('hex').toUpperCase();
  return `${prefijo}-${momento}-${azar}`;
}

/** Wompi trabaja en centavos; la plataforma, en pesos. */
export const aCentavos = (pesos) => Math.round(Number(pesos) * 100);
export const aPesos = (centavos) => Number(centavos) / 100;
