/**
 * La garantia del correo: pase lo que pase, NUNCA lanza.
 *
 * Esto es lo unico que de verdad no se puede romper. El comprobante se manda
 * desde el webhook de Wompi, con el pago ya registrado: si un servidor de
 * correo caido, lento o mal configurado hiciera lanzar a esta funcion, el
 * webhook devolveria un 500, Wompi lo reintentaria, y alguien que pago podria
 * quedarse sin su acceso por culpa de un correo.
 *
 * Una molestia (no llega el comprobante) nunca puede convertirse en un
 * problema (pague y no tengo nada).
 */
process.env.SMTP_HOST = '127.0.0.1';
process.env.SMTP_PUERTO = '1';           // puerto cerrado a proposito
process.env.SMTP_USUARIO = 'nadie@localhost';
process.env.SMTP_CLAVE = 'no-sirve';

const { enviar, comprobarConexion } = await import('../src/lib/correo.js');
const { enviarComprobante } = await import('../src/services/comprobante.service.js');

let fallos = 0;
const comprobar = (ok, texto) => { console.log(`${ok ? '✓' : '✗'} ${texto}`); if (!ok) fallos++; };

// --- 1. Con el servidor de correo caido ---
const r1 = await enviar({ para: 'a@b.com', asunto: 'x', texto: 'x' });
comprobar(r1.enviado === false, 'con el servidor caído devuelve que no se envió, en vez de lanzar');
comprobar(Boolean(r1.motivo), `y dice por qué: "${r1.motivo}"`);

// --- 2. El motivo nunca sale vacio ---
comprobar(r1.motivo.trim().length > 3, 'el motivo no es una cadena vacía: se puede diagnosticar');

// --- 3. Sin destinatario tampoco revienta ---
const r2 = await enviar({ para: null, asunto: 'x', texto: 'x' });
comprobar(r2.enviado === false && r2.motivo === 'sin destinatario', 'sin destinatario lo dice y no lanza');

// --- 4. Un cobro que no existe ---
const r3 = await enviarComprobante('no-existe-este-cobro');
comprobar(r3.enviado === false, 'un cobro inexistente no lanza');
comprobar(r3.motivo === 'el cobro no existe', `lo explica: "${r3.motivo}"`);

// --- 5. Comprobar la conexion tampoco lanza ---
const r4 = await comprobarConexion();
comprobar(r4.ok === false && Boolean(r4.motivo), 'comprobar la conexión falla limpio y con motivo');

console.log(fallos ? `\n${fallos} fallos` : '\nTodo OK');
process.exit(fallos ? 1 : 0);
