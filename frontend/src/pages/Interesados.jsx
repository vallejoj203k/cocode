import { useState } from 'react';
import { api } from '../api/client.js';
import { useFetch } from '../hooks/useApi.js';
import {
  Badge,
  Campo,
  Cargando,
  EncabezadoPagina,
  EstadoVacio,
  MensajeError,
  Modal,
  Tarjeta,
} from '../components/ui.jsx';
import { formatoFecha } from '../lib/format.js';
import SelectorCursos from '../components/SelectorCursos.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const ESTADOS = [
  { id: 'NUEVO', etiqueta: 'Nuevos', tono: 'rojo', ayuda: 'Todavía nadie los ha llamado' },
  { id: 'CONTACTADO', etiqueta: 'Contactados', tono: 'ambar', ayuda: 'Ya se habló con ellos' },
  { id: 'INSCRITO', etiqueta: 'Inscritos', tono: 'verde', ayuda: 'Pagaron y tienen cuenta' },
  { id: 'DESCARTADO', etiqueta: 'Descartados', tono: 'gris', ayuda: 'No siguieron adelante' },
];

const tono = (estado) => ESTADOS.find((e) => e.id === estado)?.tono ?? 'gris';
const etiqueta = (estado) => ESTADOS.find((e) => e.id === estado)?.etiqueta ?? estado;

const NUEVO_VACIO = {
  nombre: '',
  telefono: '',
  email: '',
  nombreEstudiante: '',
  edadEstudiante: '',
  courseId: '',
  notas: '',
};

/**
 * Alta a mano de un contacto propio.
 *
 * Solo el nombre y el telefono son obligatorios: lo demas se averigua llamando,
 * y pedirlo todo por adelantado haria que se apuntara en una nota del movil en
 * lugar de aqui.
 */
function FormularioInteresado({ cursos, onCerrar, onGuardado }) {
  const [form, setForm] = useState(NUEVO_VACIO);
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const campo = (clave) => (e) => setForm({ ...form, [clave]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    try {
      await api.post('/leads', {
        nombre: form.nombre,
        telefono: form.telefono,
        email: form.email || undefined,
        nombreEstudiante: form.nombreEstudiante || undefined,
        edadEstudiante: form.edadEstudiante === '' ? null : Number(form.edadEstudiante),
        courseId: form.courseId || null,
        notas: form.notas || undefined,
      });
      onGuardado();
    } catch (err) {
      setError(err);
      setEnviando(false);
    }
  };

  return (
    <Modal abierto titulo="Añadir interesado" onCerrar={onCerrar} ancho="max-w-xl">
      <form onSubmit={enviar} className="space-y-4">
        <p className="text-sm text-slate-500">
          Para la gente a la que vas a llamar tú: conocidos, recomendados, quien preguntó por
          WhatsApp. Entra a la lista como <strong>Nuevo</strong>, igual que los de la página.
        </p>

        <MensajeError error={error} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Nombre del adulto" requerido ayuda="Con quien vas a hablar">
            <input className="input" value={form.nombre} onChange={campo('nombre')} required />
          </Campo>
          <Campo etiqueta="Teléfono" requerido>
            <input className="input" value={form.telefono} onChange={campo('telefono')} required />
          </Campo>
        </div>

        <Campo etiqueta="Correo">
          <input type="email" className="input" value={form.email} onChange={campo('email')} />
        </Campo>

        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Nombre del niño o niña">
            <input
              className="input"
              value={form.nombreEstudiante}
              onChange={campo('nombreEstudiante')}
            />
          </Campo>
          <Campo etiqueta="Edad">
            <input
              type="number"
              min={3}
              max={18}
              className="input"
              value={form.edadEstudiante}
              onChange={campo('edadEstudiante')}
            />
          </Campo>
        </div>

        <Campo etiqueta="Curso que le puede encajar" ayuda="Si todavía no lo sabes, déjalo en blanco">
          <select className="input" value={form.courseId} onChange={campo('courseId')}>
            <option value="">Sin decidir</option>
            {(cursos ?? []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
                {c.edadSugerida ? ` · ${c.edadSugerida}` : ''}
              </option>
            ))}
          </select>
        </Campo>

        <Campo etiqueta="Notas" ayuda="De qué lo conoces, quién lo recomendó, cuándo llamarlo…">
          <textarea className="input" rows={3} value={form.notas} onChange={campo('notas')} />
        </Campo>

        <div className="flex justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={onCerrar}>
            Cancelar
          </button>
          <button type="submit" className="btn-primary" disabled={enviando}>
            {enviando ? 'Guardando…' : 'Añadir a la lista'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

/** Ficha del interesado: estado, notas y el paso de crear su cuenta. */
function FichaInteresado({ lead, cursos, onCerrar, onGuardado }) {
  const { esAdmin } = useAuth();
  const [notas, setNotas] = useState(lead.notas ?? '');
  const [borrando, setBorrando] = useState(false);
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [creandoCuenta, setCreandoCuenta] = useState(false);

  // Se propone lo que dejó en el formulario para no teclearlo otra vez.
  const [cuenta, setCuenta] = useState({
    nombre: lead.nombre,
    email: lead.email ?? '',
    password: '',
    estudianteNombre: lead.nombreEstudiante ?? '',
    estudianteApellido: '',
    courseIds: lead.courseId ? [lead.courseId] : [],
  });

  const guardar = async (estado) => {
    setEnviando(true);
    setError(null);
    try {
      await api.patch(`/leads/${lead.id}`, { estado, notas: notas || null });
      onGuardado();
    } catch (err) {
      setError(err);
      setEnviando(false);
    }
  };

  /**
   * Borrar es para limpiar pruebas, no para gestionar interesados: a quien no
   * siguio adelante se le marca como descartado y se queda ahi, que es
   * informacion util. Por eso el boton esta dentro de la ficha y no en la
   * fila, pide confirmar, y solo lo ve el administrador.
   *
   * Si el servidor avisa de que hay pagos, se vuelve a preguntar nombrando el
   * importe. Borrar y descubrir despues que habia dinero de por medio es
   * justo lo que no puede pasar.
   */
  const borrar = async (confirmado = false) => {
    if (!confirmado && !window.confirm(`¿Borrar a "${lead.nombre}"? No se puede deshacer.`)) return;
    setBorrando(true);
    setError(null);
    try {
      await api.del(`/leads/${lead.id}`, confirmado ? { confirmar: true } : undefined);
      onGuardado();
    } catch (err) {
      setBorrando(false);
      // 409 = tiene pagos. Se pregunta otra vez con el aviso del servidor.
      if (err?.status === 409 && /pago/i.test(err?.message ?? '')) {
        if (window.confirm(`${err.message}\n\n¿Borrarlo de todas formas?`)) return borrar(true);
        return;
      }
      setError(err);
    }
  };

  const crearCuenta = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    try {
      await api.post(`/leads/${lead.id}/convertir`, {
        nombre: cuenta.nombre,
        email: cuenta.email,
        password: cuenta.password,
        estudiante: {
          nombre: cuenta.estudianteNombre,
          apellido: cuenta.estudianteApellido || null,
          courseIds: cuenta.courseIds,
        },
      });
      onGuardado();
    } catch (err) {
      setError(err);
      setEnviando(false);
    }
  };

  return (
    <Modal abierto titulo={lead.nombre} onCerrar={onCerrar} ancho="max-w-2xl">
      <div className="space-y-5">
        <dl className="grid gap-3 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-slate-500">Teléfono</dt>
            <dd className="font-medium text-slate-800">
              <a href={`tel:${lead.telefono}`} className="text-marca-600 hover:underline">
                {lead.telefono}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Correo</dt>
            <dd className="font-medium text-slate-800">{lead.email ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Curso de interés</dt>
            <dd className="font-medium text-slate-800">{lead.course?.nombre ?? 'No indicó'}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Niño o niña</dt>
            <dd className="font-medium text-slate-800">
              {lead.nombreEstudiante ?? '—'}
              {lead.edadEstudiante ? ` (${lead.edadEstudiante} años)` : ''}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-slate-500">Llegó</dt>
            <dd className="font-medium text-slate-800">{formatoFecha(lead.createdAt)}</dd>
          </div>
          {lead.mensaje && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-slate-500">Su mensaje</dt>
              <dd className="whitespace-pre-line text-slate-700">{lead.mensaje}</dd>
            </div>
          )}
        </dl>

        {(lead.cobros ?? []).length > 0 && !lead.user && (
          <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-900">
            <strong>Ya pagó en línea.</strong>{' '}
            {lead.cobros
              .map((c) => `${c.concepto} · $${(c.centavos / 100).toLocaleString('es-CO')}`)
              .join(' · ')}
            . Al crearle la cuenta, ese pago queda registrado a nombre del alumno.
          </div>
        )}

        <MensajeError error={error} />

        {lead.user ? (
          <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
            <strong>Ya tiene cuenta:</strong> {lead.user.email}. Su acceso está listo.
          </p>
        ) : creandoCuenta ? (
          <form onSubmit={crearCuenta} className="space-y-4 rounded-lg border border-slate-200 p-4">
            <h3 className="text-sm font-semibold text-slate-800">Crear la cuenta de la familia</h3>

            <Campo etiqueta="Nombre de la cuenta" requerido>
              <input
                className="input"
                value={cuenta.nombre}
                onChange={(e) => setCuenta({ ...cuenta, nombre: e.target.value })}
                required
              />
            </Campo>

            <div className="grid gap-4 sm:grid-cols-2">
              <Campo etiqueta="Correo para entrar" requerido>
                <input
                  type="email"
                  className="input"
                  value={cuenta.email}
                  onChange={(e) => setCuenta({ ...cuenta, email: e.target.value })}
                  required
                />
              </Campo>
              <Campo etiqueta="Contraseña" requerido ayuda="Mínimo 8 caracteres. Dísela por teléfono.">
                <input
                  className="input"
                  value={cuenta.password}
                  onChange={(e) => setCuenta({ ...cuenta, password: e.target.value })}
                  minLength={8}
                  required
                />
              </Campo>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Campo etiqueta="Nombre del niño" requerido>
                <input
                  className="input"
                  value={cuenta.estudianteNombre}
                  onChange={(e) => setCuenta({ ...cuenta, estudianteNombre: e.target.value })}
                  required
                />
              </Campo>
              <Campo etiqueta="Apellido">
                <input
                  className="input"
                  value={cuenta.estudianteApellido}
                  onChange={(e) => setCuenta({ ...cuenta, estudianteApellido: e.target.value })}
                />
              </Campo>
            </div>

            <div>
              <p className="label">
                Cursos que pagó <span className="text-rose-500">*</span>
              </p>
              <SelectorCursos
                cursos={cursos ?? []}
                seleccion={cuenta.courseIds}
                onCambio={(courseIds) => setCuenta({ ...cuenta, courseIds })}
                requerido
              />
            </div>

            <div className="flex justify-end gap-2">
              <button type="button" className="btn-secondary" onClick={() => setCreandoCuenta(false)}>
                Cancelar
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={enviando || cuenta.courseIds.length === 0}
              >
                {enviando ? 'Creando…' : 'Crear cuenta y marcar inscrito'}
              </button>
            </div>
          </form>
        ) : (
          <>
            <Campo etiqueta="Notas de la gestión" ayuda="Qué se habló, cuándo volver a llamar…">
              <textarea
                className="input"
                rows={3}
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
              />
            </Campo>

            <div className="flex flex-wrap items-center gap-2">
              {esAdmin && (
                <button
                  type="button"
                  className="btn mr-auto text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  onClick={() => borrar()}
                  disabled={enviando || borrando}
                  title="Borrar definitivamente. Para los que no siguieron, usa Descartar."
                >
                  {borrando ? 'Borrando…' : 'Borrar'}
                </button>
              )}
              <button
                type="button"
                className="btn text-rose-600 hover:bg-rose-50"
                onClick={() => guardar('DESCARTADO')}
                disabled={enviando}
              >
                Descartar
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => guardar('CONTACTADO')}
                disabled={enviando}
              >
                Guardar como contactado
              </button>
              <button type="button" className="btn-primary" onClick={() => setCreandoCuenta(true)}>
                Confirmó el pago → crear cuenta
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}

export default function Interesados() {
  const [filtro, setFiltro] = useState('');
  const [busqueda, setBusqueda] = useState('');
  // La lista crecia en silencio: mostraba cien y no decia que hubiera mas, asi
  // que un interesado podia sencillamente no existir para quien mira.
  const [pagina, setPagina] = useState(1);
  const POR_PAGINA = 50;
  const { data, cargando, error, recargar } = useFetch('/leads', {
    estado: filtro === 'PAGARON' ? '' : filtro,
    pago: filtro === 'PAGARON' ? 'true' : '',
    search: busqueda,
    limit: POR_PAGINA,
    page: pagina,
  });
  const { data: cursos } = useFetch('/curriculum/courses', { activo: 'true' });
  const [abierto, setAbierto] = useState(null);
  const [anadiendo, setAnadiendo] = useState(false);

  if (cargando) return <Cargando />;
  if (error) return <MensajeError error={error} onReintentar={recargar} />;

  const leads = data?.items ?? [];
  const resumen = data?.resumen ?? {};
  const total = data?.meta?.total ?? leads.length;
  const paginas = data?.meta?.totalPages ?? 1;
  const desde = total === 0 ? 0 : (pagina - 1) * POR_PAGINA + 1;

  return (
    <>
      <EncabezadoPagina
        titulo="Interesados"
        descripcion="Quien dejó sus datos en la página pública, más los contactos que añadas tú. Llámalos, y cuando confirmen el pago créales la cuenta desde aquí."
        acciones={
          <button
            type="button"
            className="btn-primary whitespace-nowrap"
            onClick={() => setAnadiendo(true)}
          >
            + Añadir interesado
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {/*
          Primero los que pagaron. Es lo unico de esta pantalla donde ya hay
          dinero de por medio: esa familia puso su tarjeta y todavia no tiene
          acceso a su curso.
        */}
        <button
          type="button"
          onClick={() => {
            setFiltro(filtro === 'PAGARON' ? '' : 'PAGARON');
            setPagina(1);
          }}
          className="text-left"
        >
          <Tarjeta
            titulo="Pagaron"
            valor={resumen.PAGARON ?? 0}
            detalle={
              filtro === 'PAGARON'
                ? 'Filtrando por este estado'
                : (resumen.PAGARON ?? 0) > 0
                  ? '¡Créales la cuenta ya!'
                  : 'Nadie pendiente'
            }
            icono="dinero"
            tono={(resumen.PAGARON ?? 0) > 0 ? 'verde' : undefined}
          />
        </button>
        {ESTADOS.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => {
              setFiltro(filtro === e.id ? '' : e.id);
              setPagina(1);
            }}
            className="text-left"
          >
            <Tarjeta
              titulo={e.etiqueta}
              valor={resumen[e.id] ?? 0}
              detalle={filtro === e.id ? 'Filtrando por este estado' : e.ayuda}
              icono={e.id === 'NUEVO' ? 'pendiente' : e.id === 'CONTACTADO' ? 'telefono' : e.id === 'INSCRITO' ? 'hecho' : 'prohibido'}
              tono={e.tono === 'gris' ? undefined : e.tono}
            />
          </button>
        ))}
      </div>

      <input
        className="input mt-6 max-w-md"
        placeholder="Buscar por nombre, teléfono o correo..."
        value={busqueda}
        onChange={(e) => {
          setBusqueda(e.target.value);
          setPagina(1);
        }}
      />

      {leads.length === 0 ? (
        <div className="mt-6">
          <EstadoVacio
            titulo={filtro || busqueda ? 'Sin resultados' : 'Todavía no hay interesados'}
            descripcion={
              filtro || busqueda
                ? 'Prueba quitando el filtro o buscando otra cosa.'
                : 'Aquí aparece quien deje sus datos en la página pública. Mientras tanto, añade tú a quien vayas a llamar.'
            }
            icono="interesados"
            accion={
              !filtro && !busqueda ? (
                <button type="button" className="btn-primary" onClick={() => setAnadiendo(true)}>
                  + Añadir interesado
                </button>
              ) : null
            }
          />
        </div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="table-base">
            <thead>
              <tr>
                <th>Interesado</th>
                <th>Teléfono</th>
                <th>Curso</th>
                <th>Estado</th>
                <th>Llegó</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id}>
                  <td>
                    <span className="font-medium text-slate-900">{l.nombre}</span>
                    {l.nombreEstudiante && (
                      <span className="block text-xs text-slate-500">
                        Niño: {l.nombreEstudiante}
                        {l.edadEstudiante ? ` (${l.edadEstudiante})` : ''}
                      </span>
                    )}
                  </td>
                  <td className="text-slate-600">
                    <a href={`tel:${l.telefono}`} className="text-marca-600 hover:underline">
                      {l.telefono}
                    </a>
                  </td>
                  <td className="text-slate-600">{l.course?.nombre ?? '—'}</td>
                  <td>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(l.cobros ?? []).length > 0 && !l.user && (
                        <Badge tono="verde">
                          Pagó ${(l.cobros[0].centavos / 100).toLocaleString('es-CO')}
                        </Badge>
                      )}
                      <Badge tono={tono(l.estado)}>{etiqueta(l.estado)}</Badge>
                    </div>
                  </td>
                  <td className="text-xs text-slate-500">{formatoFecha(l.createdAt)}</td>
                  <td>
                    <button type="button" className="btn-secondary text-xs" onClick={() => setAbierto(l)}>
                      Atender
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
            <p className="text-sm text-slate-500">
              {total === 0
                ? 'Sin interesados'
                : `${desde}–${desde + leads.length - 1} de ${total} interesados`}
            </p>
            {paginas > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="btn-secondary text-xs"
                  disabled={pagina <= 1}
                  onClick={() => setPagina((n) => Math.max(1, n - 1))}
                >
                  Anteriores
                </button>
                <span className="text-xs text-slate-500">
                  Página {pagina} de {paginas}
                </span>
                <button
                  type="button"
                  className="btn-secondary text-xs"
                  disabled={pagina >= paginas}
                  onClick={() => setPagina((n) => n + 1)}
                >
                  Siguientes
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {anadiendo && (
        <FormularioInteresado
          cursos={cursos}
          onCerrar={() => setAnadiendo(false)}
          onGuardado={() => {
            setAnadiendo(false);
            recargar();
          }}
        />
      )}

      {abierto && (
        <FichaInteresado
          lead={abierto}
          cursos={cursos}
          onCerrar={() => setAbierto(null)}
          onGuardado={() => {
            setAbierto(null);
            recargar();
          }}
        />
      )}
    </>
  );
}
