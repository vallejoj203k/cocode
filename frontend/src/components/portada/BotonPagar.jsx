import { useState } from 'react';
import { api } from '../../api/client.js';
import { useFetch } from '../../hooks/useApi.js';
import { MensajeError } from '../ui.jsx';
import { Campo, ENTRADA } from './FormularioInteres.jsx';

/**
 * Pagar un curso desde su propia pagina.
 *
 * **Como llega el usuario a Wompi.** Con un formulario HTML corriente, por
 * GET, que es la forma que Wompi documenta y prueba para su Checkout Web. Se
 * podria construir la direccion a mano, pero los nombres de los campos llevan
 * dos puntos —`signature:integrity`— y como los codifique cada navegador no es
 * algo que convenga adivinar con dinero de por medio: dejar que el navegador
 * envie un formulario normal es exactamente lo que ellos esperan.
 *
 * **Nada de lo que viaja aqui es secreto.** La llave publica lo es por
 * definicion y la firma solo sirve para esta referencia y este monto. El precio
 * lo calcula el servidor; el formulario solo lo transporta.
 */
export default function BotonPagar({ curso }) {
  // Los precios de ESTE curso, no los generales: mostrar uno que cambia al
  // llegar a la pasarela seria peor que no mostrarlo.
  const { data: precios } = useFetch('/pagos/precios', { courseId: curso.id });
  const [abierto, setAbierto] = useState(false);
  const [tipo, setTipo] = useState('CURSO_COMPLETO');
  const [moduloId, setModuloId] = useState('');
  const [claseId, setClaseId] = useState('');
  const [datos, setDatos] = useState({ nombre: '', email: '', telefono: '' });
  const [error, setError] = useState(null);
  const [yendo, setYendo] = useState(false);

  if (!precios?.activo) return null;

  /**
   * Se ofrece el curso entero, un modulo suelto o una clase suelta.
   *
   * Un modulo y una clase NO se pueden cobrar sin decir cual: el dinero
   * entraria y el alumno no tendria acceso a nada. El servidor lo rechaza con
   * un 400, asi que aqui hay que preguntarlo, y por eso aparecen los
   * desplegables de abajo en cuanto se elige uno de los dos.
   *
   * El primer mes no sale aqui a proposito: en un curso corto resultaba mas
   * barato pagar mes a mes que el curso completo, o sea que quien mas se
   * compromete pagaba mas. Si se vuelve a ofrecer, antes hay que arreglar eso.
   */
  const AQUI = ['CURSO_COMPLETO', 'MODULO', 'CLASE'];
  const opciones = AQUI.map((t) => (precios.opciones ?? []).find((o) => o.tipo === t)).filter(Boolean);
  if (opciones.length === 0) return null;

  // La duracion sale del propio curso, no de un texto fijo. Decia "11 meses"
  // para todos, y desde que hay cursos de tres era sencillamente falso en la
  // pantalla donde la familia decide pagar.
  const etiqueta = {
    CURSO_COMPLETO: curso.duracionMeses
      ? `Curso completo (${curso.duracionMeses} meses)`
      : 'Curso completo',
    MODULO: 'Un módulo suelto',
    CLASE: 'Una clase suelta',
  };
  const elegido = opciones.find((o) => o.tipo === tipo) ?? opciones[0];
  const cambiar = (campo) => (e) => setDatos({ ...datos, [campo]: e.target.value });

  /**
   * El equivalente en dolares, para quien no piensa en pesos. "$550.000"
   * asusta a alguien de Ecuador hasta que ve que son unos 130 dolares.
   *
   * Se redondea a dolares enteros a proposito: dar centavos fingiria una
   * precision que no existe, porque el cargo real lo convierte el banco de
   * quien paga, a su tasa y con su comision.
   */
  const enUsd = (pesos) =>
    precios.usd?.tasa > 0 ? `US$${Math.round(pesos / precios.usd.tasa).toLocaleString('es-CO')}` : null;

  const modulos = curso.modulos ?? [];
  const moduloElegido = modulos.find((m) => m.id === moduloId) ?? modulos[0];
  const unidades = moduloElegido?.unidades ?? [];
  const claseElegida = unidades.find((u) => u.id === claseId) ?? unidades[0];
  const hayQueElegir = elegido.tipo === 'MODULO' || elegido.tipo === 'CLASE';
  // Sin modulos cargados no se puede elegir, y cobrar a ciegas no es opcion.
  const puedePagar = !hayQueElegir || (moduloElegido && (elegido.tipo === 'MODULO' || claseElegida));

  const pagar = async (e) => {
    e.preventDefault();
    setYendo(true);
    setError(null);
    try {
      const cobro = await api.post('/pagos/checkout', {
        tipo: elegido.tipo,
        courseId: curso.id,
        // Solo se manda lo que corresponde al tipo: un cobro de curso completo
        // con un classId pegado seria una peticion incoherente.
        ...(elegido.tipo === 'MODULO' ? { moduleId: moduloElegido.id } : {}),
        ...(elegido.tipo === 'CLASE'
          ? { moduleId: moduloElegido.id, classId: claseElegida.id }
          : {}),
        pagador: datos,
      });

      // Formulario de verdad, no una redireccion construida a mano.
      const form = document.createElement('form');
      form.method = 'GET';
      form.action = cobro.checkout.url;
      const campos = {
        'public-key': cobro.checkout.publicKey,
        currency: cobro.checkout.currency,
        'amount-in-cents': cobro.checkout.amountInCents,
        reference: cobro.checkout.reference,
        'signature:integrity': cobro.checkout.signature,
        'redirect-url': cobro.checkout.redirectUrl,
        'customer-data:email': datos.email,
        'customer-data:full-name': datos.nombre,
      };
      for (const [nombre, valor] of Object.entries(campos)) {
        if (valor === null || valor === undefined || valor === '') continue;
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = nombre;
        input.value = String(valor);
        form.appendChild(input);
      }
      document.body.appendChild(form);
      form.submit();
    } catch (err) {
      setError(err);
      setYendo(false);
    }
  };

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="mt-3 w-full rounded-xl border border-logic-500/35 py-3.5 text-[15px] font-bold text-logic-500 transition hover:-translate-y-0.5 hover:bg-logic-50"
      >
        Prefiero pagar e inscribirme ya
      </button>
    );
  }

  return (
    <form onSubmit={pagar} className="mt-5 rounded-[14px] border border-logic-500/25 bg-logic-50 p-5">
      <h3 className="text-[17px] font-extrabold">Inscríbete y paga ahora</h3>
      <p className="mt-1 text-[13.5px] leading-relaxed text-tinta-500">
        Pago seguro con Wompi: tarjeta, Nequi, PSE o Bancolombia. Te llamamos igual para coordinar
        el horario.
      </p>

      <div className="mt-4 grid min-w-0 gap-3">
        <Campo etiqueta="Qué quieres pagar" requerido>
          <select className={ENTRADA} value={tipo} onChange={(e) => setTipo(e.target.value)}>
            {opciones.map((o) => (
              <option key={o.tipo} value={o.tipo}>
                {etiqueta[o.tipo]} · ${o.valor.toLocaleString('es-CO')}
                {enUsd(o.valor) ? ` (≈ ${enUsd(o.valor)})` : ''}
              </option>
            ))}
          </select>
        </Campo>

        {hayQueElegir && modulos.length > 0 && (
          <Campo etiqueta={elegido.tipo === 'MODULO' ? 'Cuál módulo' : 'De qué módulo'} requerido>
            <select
              className={ENTRADA}
              value={moduloElegido?.id ?? ''}
              onChange={(e) => {
                setModuloId(e.target.value);
                setClaseId('');
              }}
            >
              {modulos.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.numero}. {m.nombre}
                </option>
              ))}
            </select>
          </Campo>
        )}

        {elegido.tipo === 'CLASE' && unidades.length > 0 && (
          <Campo etiqueta="Cuál clase" requerido ayuda="Si no sabes cuál, elige la 1 y lo cuadramos por teléfono">
            <select className={ENTRADA} value={claseElegida?.id ?? ''} onChange={(e) => setClaseId(e.target.value)}>
              {unidades.map((u) => (
                <option key={u.id} value={u.id}>
                  Clase {u.numeroClase} de {unidades.length}
                </option>
              ))}
            </select>
          </Campo>
        )}

        <Campo etiqueta="Tu nombre" requerido>
          <input className={ENTRADA} value={datos.nombre} onChange={cambiar('nombre')} required minLength={2} />
        </Campo>

        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <Campo etiqueta="Correo" requerido>
            <input type="email" className={ENTRADA} value={datos.email} onChange={cambiar('email')} required />
          </Campo>
          <Campo etiqueta="Teléfono" requerido>
            <input className={ENTRADA} value={datos.telefono} onChange={cambiar('telefono')} required minLength={7} />
          </Campo>
        </div>
      </div>

      <MensajeError error={error} />

      <button
        type="submit"
        disabled={yendo || !puedePagar}
        className="mt-4 w-full rounded-xl bg-logic-500 py-3.5 text-[15.5px] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-logic-600 disabled:opacity-60"
      >
        {yendo ? 'Llevándote a pagar…' : `Pagar $${elegido.valor.toLocaleString('es-CO')} COP`}
      </button>

      {enUsd(elegido.valor) && (
        <p className="mt-2.5 text-center text-[12.5px] leading-relaxed text-tinta-400">
          Son unos <strong className="text-tinta-500">{enUsd(elegido.valor)}</strong>. El cobro se
          hace en pesos colombianos; si tu tarjeta es de otro país, tu banco hace la conversión a su
          tasa, así que el valor final puede variar un poco.
        </p>
      )}

      <p className="mt-2.5 text-center text-[12.5px] text-tinta-400">
        Te lleva a Wompi. Nosotros no guardamos los datos de tu tarjeta.
      </p>
    </form>
  );
}
