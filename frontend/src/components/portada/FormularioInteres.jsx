import { useState } from 'react';
import { api } from '../../api/client.js';
import { MensajeError } from '../ui.jsx';
import { MARCA } from '../../lib/marca.js';

/**
 * El formulario de interesados, compartido por la portada y por la pagina de
 * cada curso.
 *
 * Vive aqui y no dentro de la portada porque es la unica pieza del sitio
 * publico que mueve dinero: si se duplicara, el dia que haya que cambiar un
 * texto o anadir un campo quedaria a medias en una de las dos paginas, y la
 * mitad de los interesados llegaria con datos distintos.
 *
 * Con `cursoFijo` el curso ya viene elegido y no se pregunta: quien llega desde
 * la pagina de un curso ya dijo cual le interesa, y volver a preguntarselo es
 * un campo mas entre el y la llamada.
 */

const VACIO = {
  nombre: '',
  telefono: '',
  email: '',
  nombreEstudiante: '',
  edadEstudiante: '',
  courseId: '',
  web: '',
};

/**
 * `w-full` y `min-w-0` no son adorno: sin ellos los campos se salen de la caja.
 *
 * Un `<input>` y sobre todo un `<select>` tienen un ancho natural propio —el
 * del texto mas largo de sus opciones—, y dentro de una rejilla un elemento no
 * se encoge por debajo de su contenido salvo que se le diga. En la columna
 * lateral, que es estrecha, eso desbordaba la tarjeta: se veia el campo
 * cortado por el borde justo en la pantalla donde alguien decide pagar.
 *
 * `w-full` hace que el campo ocupe su columna y no su ancho natural; `min-w-0`
 * permite que la columna sea mas estrecha que el contenido. Hacen falta los
 * dos: con uno solo el desbordamiento vuelve.
 */
export const ENTRADA =
  'w-full min-w-0 rounded-[10px] border border-tinta-900/15 bg-[#FBFBFD] px-3.5 py-3 text-[15px] text-tinta-900 outline-none transition ' +
  'focus:border-logic-500 focus:bg-white focus:ring-4 focus:ring-logic-500/12';

export function Campo({ etiqueta, requerido, ancho = '', ayuda, children }) {
  return (
    <label className={`grid min-w-0 gap-1.5 ${ancho}`}>
      <span className="text-[13px] font-bold text-tinta-700">
        {etiqueta} {requerido && <span className="text-rose-500">*</span>}
      </span>
      {children}
      {ayuda && <span className="text-[12px] leading-snug text-tinta-400">{ayuda}</span>}
    </label>
  );
}

export default function FormularioInteres({ cursos, cursoFijo, whatsapp, titulo, subtitulo }) {
  const [form, setForm] = useState({ ...VACIO, courseId: cursoFijo?.id ?? '' });
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  const [enviado, setEnviado] = useState(false);

  const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  const wa = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        cursoFijo
          ? `Hola, quiero información sobre el curso ${cursoFijo.nombre} de ${MARCA}`
          : `Hola, quiero información sobre los cursos de ${MARCA}`,
      )}`
    : null;

  const enviar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    try {
      await api.post('/public/leads', {
        ...form,
        courseId: cursoFijo?.id ?? form.courseId,
        email: form.email || undefined,
        nombreEstudiante: form.nombreEstudiante || undefined,
        edadEstudiante: form.edadEstudiante === '' ? undefined : Number(form.edadEstudiante),
      });
      setEnviado(true);
    } catch (err) {
      setError(err);
    } finally {
      setEnviando(false);
    }
  };

  if (enviado) {
    return (
      <div className="py-6 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-wapp-50 text-3xl text-wapp-500">
          ✓
        </span>
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight">¡Gracias!</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-tinta-500">
          Recibimos tus datos. Te llamamos pronto al número que nos dejaste para coordinar la clase
          de prueba y resolver tus dudas.
        </p>
        <button
          type="button"
          className="mt-6 rounded-[10px] border border-tinta-900/15 px-5 py-3 text-[15px] font-bold text-tinta-700 transition hover:bg-logic-50"
          onClick={() => {
            setForm({ ...VACIO, courseId: cursoFijo?.id ?? '' });
            setEnviado(false);
          }}
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={enviar}>
      <h2 className="text-2xl font-extrabold tracking-tight">{titulo ?? 'Agenda la clase de prueba'}</h2>
      <p className="mb-6 mt-2 text-[14.5px] leading-relaxed text-tinta-500">
        {subtitulo ?? 'Gratis y sin compromiso. Te llamamos para coordinar el horario.'}
      </p>

      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <Campo etiqueta="Tu nombre" requerido ancho="sm:col-span-2">
          <input
            className={ENTRADA}
            value={form.nombre}
            onChange={cambiar('nombre')}
            placeholder="Nombre del papá, mamá o acudiente"
            required
          />
        </Campo>

        <Campo etiqueta="Teléfono / WhatsApp" requerido>
          <input
            className={ENTRADA}
            value={form.telefono}
            onChange={cambiar('telefono')}
            placeholder="300 123 4567"
            required
          />
        </Campo>

        <Campo etiqueta="Correo (opcional)">
          <input type="email" className={ENTRADA} value={form.email} onChange={cambiar('email')} />
        </Campo>

        {cursoFijo ? (
          <div className="rounded-[10px] bg-logic-50 px-3.5 py-3 sm:col-span-2">
            <span className="text-[13px] font-bold text-tinta-700">Curso</span>
            <p className="text-[15px] font-extrabold text-logic-500">{cursoFijo.nombre}</p>
          </div>
        ) : (
          <Campo etiqueta="Curso que te interesa" requerido ancho="sm:col-span-2">
            <select className={ENTRADA} value={form.courseId} onChange={cambiar('courseId')} required>
              <option value="">Elige un curso…</option>
              {(cursos ?? []).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                  {c.edadSugerida ? ` (${c.edadSugerida})` : ''}
                </option>
              ))}
            </select>
          </Campo>
        )}

        <Campo etiqueta="Nombre del niño o niña">
          <input className={ENTRADA} value={form.nombreEstudiante} onChange={cambiar('nombreEstudiante')} />
        </Campo>

        <Campo etiqueta="Edad">
          <input
            type="number"
            min="3"
            max="18"
            className={ENTRADA}
            value={form.edadEstudiante}
            onChange={cambiar('edadEstudiante')}
          />
        </Campo>
      </div>

      {/* Trampa para bots: nadie que use la página lo ve ni lo enfoca. */}
      <div className="hidden" aria-hidden="true">
        <label>
          No rellenes este campo
          <input tabIndex={-1} autoComplete="off" value={form.web} onChange={cambiar('web')} />
        </label>
      </div>

      <MensajeError error={error} />

      <button
        type="submit"
        disabled={enviando}
        className="mt-6 w-full rounded-xl bg-logic-500 py-4 text-base font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-logic-600 hover:shadow-[0_12px_26px_-12px_rgba(46,56,201,0.7)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {enviando ? 'Enviando…' : 'Quiero mi clase de prueba gratis'}
      </button>

      {wa && (
        <>
          <div className="mt-3.5 flex items-center gap-2.5">
            <span className="h-px flex-1 bg-tinta-900/10" />
            <span className="text-[12.5px] text-tinta-300">o</span>
            <span className="h-px flex-1 bg-tinta-900/10" />
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="mt-3.5 block rounded-xl border border-wapp-500/35 py-3.5 text-center text-[15px] font-bold text-wapp-500 transition hover:-translate-y-0.5 hover:bg-wapp-50"
          >
            Prefiero escribir por WhatsApp
          </a>
        </>
      )}
    </form>
  );
}
