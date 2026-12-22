import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useApi.js';
import { Badge, Cargando, EncabezadoPagina, EstadoVacio, MensajeError, Tarjeta } from '../components/ui.jsx';
import { capitalizar, formatoFecha, formatoMoneda, nombreCompleto } from '../lib/format.js';
import Icono from '../components/Icono.jsx';

export default function EstudianteDetalle() {
  const { id } = useParams();
  const { data: estudiante, cargando, error, recargar } = useFetch(`/students/${id}`);

  if (cargando) return <Cargando />;
  if (error) return <MensajeError error={error} onReintentar={recargar} />;

  const { resumen, asistencias } = estudiante;

  // Los cursos que puede estudiar: los que le habilitaron mas los de sus grupos,
  // porque estar inscrito ya implica el curso completo.
  const cursosHabilitados = [
    ...new Set([
      ...(estudiante.accesos ?? []).filter((a) => a.course).map((a) => a.course.nombre),
      ...estudiante.inscripciones
        .filter((i) => i.estado === 'ACTIVO' && i.group.course)
        .map((i) => i.group.course.nombre),
    ]),
  ];

  return (
    <>
      <EncabezadoPagina
        titulo={nombreCompleto(estudiante)}
        descripcion={
          estudiante.acudienteNombre
            ? `Acudiente: ${estudiante.acudienteNombre}${
                estudiante.acudienteTelefono ? ` · ${estudiante.acudienteTelefono}` : ''
              }`
            : 'Sin datos de acudiente'
        }
        acciones={
          <Link to="/" className="btn-secondary gap-1.5">
            <Icono nombre="volver" size={16} />
            Volver
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        <Tarjeta
          titulo="Asistencia"
          valor={resumen.porcentajeAsistencia === null ? '—' : `${resumen.porcentajeAsistencia}%`}
          detalle={`${resumen.asistencias} de ${resumen.clasesRegistradas} clases`}
          icono="hecho"
          tono="verde"
        />
        <Tarjeta titulo="Inasistencias" valor={resumen.inasistencias} icono="aviso" tono="ambar" />
        <Tarjeta
          titulo="Grupos"
          valor={estudiante.inscripciones.filter((i) => i.estado === 'ACTIVO').length}
          detalle={
            estudiante.inscripciones
              .filter((i) => i.estado === 'ACTIVO')
              .map((i) => `${i.group.nombre} (${capitalizar(i.group.diaSemana)} ${i.group.hora})`)
              .join(' · ') || 'Sin grupo asignado'
          }
          icono="grupos"
          tono="violeta"
        />
        {/* Tener el curso habilitado y estar en un grupo son cosas distintas:
            lo primero da acceso al material, lo segundo pone horario y tutor.
            Se muestran aparte para no confundir "sin grupo" con "sin curso". */}
        <Tarjeta
          titulo="Cursos habilitados"
          valor={cursosHabilitados.length}
          detalle={cursosHabilitados.join(' · ') || 'Sin curso habilitado'}
          icono="curriculo"
          tono="azul"
        />
        {/* Clases a las que puede entrar, contando el acceso venga del curso
            entero, de un modulo o de una clase suelta. */}
        <Tarjeta
          titulo="Clases pagadas"
          valor={resumen.clasesConAcceso ?? 0}
          detalle={
            resumen.totalPagado
              ? `${formatoMoneda(resumen.totalPagado)} pagados en total`
              : 'Todavía sin pagos registrados'
          }
          icono="clase"
          tono="verde"
        />
      </div>

      {/* Datos de contacto, incluido el pais: las clases son en vivo y una
          familia en otro huso horario necesita otro horario. */}
      <dl className="card mt-6 grid gap-4 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-xs text-slate-500">País</dt>
          <dd className="font-medium text-slate-800">{estudiante.pais || '—'}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Acudiente</dt>
          <dd className="font-medium text-slate-800">{estudiante.acudienteNombre || '—'}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Teléfono</dt>
          <dd className="font-medium text-slate-800">
            {estudiante.acudienteTelefono ? (
              <a href={`tel:${estudiante.acudienteTelefono}`} className="text-marca-600 hover:underline">
                {estudiante.acudienteTelefono}
              </a>
            ) : (
              '—'
            )}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Cuenta de acceso</dt>
          <dd className="font-medium text-slate-800">{estudiante.user?.email ?? 'Sin cuenta'}</dd>
        </div>
      </dl>

      {(estudiante.pagos ?? []).length > 0 && (
        <>
          <h2 className="mt-8 text-lg font-semibold text-slate-900">Pagos</h2>
          <div className="card mt-3 overflow-x-auto">
            <table className="table-base">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Concepto</th>
                  <th>Curso</th>
                  <th>Medio</th>
                  <th className="text-right">Monto</th>
                </tr>
              </thead>
              <tbody>
                {estudiante.pagos.map((p) => (
                  <tr key={p.id}>
                    <td className="whitespace-nowrap text-slate-600">{formatoFecha(p.fecha)}</td>
                    <td>
                      <span className="font-medium text-slate-900">{p.concepto ?? p.tipo}</span>
                      {p.periodoCubierto && (
                        <span className="block text-xs text-slate-500">Periodo {p.periodoCubierto}</span>
                      )}
                    </td>
                    <td className="text-slate-600">{p.course?.nombre ?? '—'}</td>
                    <td className="text-slate-600">{capitalizar(p.metodoPago)}</td>
                    <td className="whitespace-nowrap text-right font-bold text-slate-900">
                      {formatoMoneda(Number(p.monto))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {estudiante.notas && (
        <div className="card mt-6 p-5">
          <h2 className="text-sm font-semibold text-slate-700">Notas generales</h2>
          <p className="mt-1 whitespace-pre-line text-sm text-slate-600">{estudiante.notas}</p>
        </div>
      )}

      <h2 className="mt-8 text-lg font-semibold text-slate-900">Historial de clases</h2>
      {asistencias.length === 0 ? (
        <div className="mt-3">
          <EstadoVacio
            titulo="Todavía no hay clases registradas"
            descripcion="Cuando el tutor tome asistencia, el historial aparecerá aquí."
            icono="asistencia"
          />
        </div>
      ) : (
        <div className="card mt-3 overflow-x-auto">
          <table className="table-base">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Módulo</th>
                <th>Clase</th>
                <th>Asistencia</th>
                <th>Observación del tutor</th>
              </tr>
            </thead>
            <tbody>
              {asistencias.map((a) => (
                <tr key={a.id}>
                  <td className="whitespace-nowrap text-slate-600">{formatoFecha(a.groupProgress.fechaDictada)}</td>
                  <td className="text-slate-600">M{a.groupProgress.clase.module.numero}</td>
                  <td className="font-medium text-slate-800">{a.groupProgress.clase.nombre}</td>
                  <td>
                    <Badge tono={a.asistio ? 'verde' : 'rojo'}>{a.asistio ? 'Asistió' : 'No asistió'}</Badge>
                  </td>
                  <td className="text-sm text-slate-600">{a.nota ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
