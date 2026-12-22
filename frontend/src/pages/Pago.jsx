import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useTitulo } from '../hooks/useTitulo.js';
import { LEMA, MARCA } from '../lib/marca.js';

/**
 * A donde vuelve el cliente despues de pagar.
 *
 * **Esta pagina no decide nada.** Lee el estado que NUESTRO servidor ya tiene,
 * que a su vez solo cambia cuando llega el webhook firmado de Wompi. Volver
 * aqui no significa haber pagado: alguien puede escribir esta direccion a mano,
 * o cerrar la pasarela a medias y pulsar "atras".
 *
 * Por eso tambien reintenta un par de veces: el navegador suele volver antes de
 * que el webhook haya llegado, asi que lo normal es encontrar el cobro todavia
 * pendiente durante unos segundos. Eso no es un error, es el orden natural de
 * las cosas, y la pagina lo dice en lugar de dar por fallado un pago que esta
 * en camino.
 */
export default function Pago() {
  const [params] = useSearchParams();
  const referencia = params.get('reference') ?? params.get('referencia');
  const [cobro, setCobro] = useState(null);
  const [intentos, setIntentos] = useState(0);
  const [sinReferencia] = useState(!referencia);

  useTitulo('Tu pago');

  useEffect(() => {
    if (!referencia) return undefined;
    let vivo = true;

    const mirar = async () => {
      try {
        const datos = await api.get(`/pagos/cobros/${referencia}`);
        if (!vivo) return;
        setCobro(datos);
        // Mientras siga pendiente se vuelve a mirar, hasta seis veces.
        if (datos.estado === 'PENDIENTE' && intentos < 6) {
          setTimeout(() => vivo && setIntentos((n) => n + 1), 2500);
        }
      } catch {
        if (vivo) setCobro({ noEncontrado: true });
      }
    };

    mirar();
    return () => {
      vivo = false;
    };
  }, [referencia, intentos]);

  const estado = cobro?.estado;
  const pinta = {
    APROBADO: {
      icono: '✓',
      fondo: 'bg-wapp-50 text-wapp-500',
      titulo: '¡Pago recibido!',
      texto: 'Te llamamos hoy mismo para coordinar el horario de la primera clase.',
    },
    RECHAZADO: {
      icono: '✕',
      fondo: 'bg-rose-50 text-rose-500',
      titulo: 'El pago no se completó',
      texto:
        'Tu banco no autorizó el cobro. No se te descontó nada. Puedes intentarlo con otra tarjeta, o escríbenos y lo resolvemos por otra vía.',
    },
    ANULADO: {
      icono: '✕',
      fondo: 'bg-rose-50 text-rose-500',
      titulo: 'El pago se anuló',
      texto: 'No se te descontó nada. Si fue un error, puedes intentarlo de nuevo.',
    },
    ERROR: {
      icono: '!',
      fondo: 'bg-amber-50 text-amber-600',
      titulo: 'Algo salió mal con el pago',
      texto: 'Escríbenos y lo revisamos contigo antes de que vuelvas a intentarlo.',
    },
    PENDIENTE: {
      icono: '…',
      fondo: 'bg-logic-100 text-logic-500',
      titulo: 'Estamos confirmando tu pago',
      texto:
        'Suele tardar unos segundos. Si pagaste, no vuelvas a intentarlo: te escribimos en cuanto se confirme.',
    },
  }[estado];

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-b from-logic-50 to-white px-5 font-marca text-tinta-900">
      <div className="w-full max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-3">
          <img src="/logo.svg" alt={MARCA} width="44" height="44" className="h-11 w-11" />
          <span className="text-[19px] font-extrabold tracking-tight">{MARCA}</span>
        </Link>

        <div className="mt-8 rounded-[18px] border border-tinta-900/[0.09] bg-white p-8 shadow-[0_24px_60px_-30px_rgba(20,24,36,0.25)]">
          {sinReferencia || cobro?.noEncontrado ? (
            <>
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-tinta-100 text-3xl text-tinta-400">
                ?
              </span>
              <h1 className="mt-4 text-2xl font-extrabold tracking-tight">No encontramos ese pago</h1>
              <p className="mt-2 text-[15px] leading-relaxed text-tinta-500">
                Puede que el enlace esté incompleto. Si ya pagaste, no lo intentes otra vez:
                escríbenos y lo verificamos.
              </p>
            </>
          ) : !cobro ? (
            <p className="py-8 text-[15px] text-tinta-500">Consultando tu pago…</p>
          ) : (
            <>
              <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full text-3xl ${pinta.fondo}`}>
                {pinta.icono}
              </span>
              <h1 className="mt-4 text-2xl font-extrabold tracking-tight">{pinta.titulo}</h1>
              <p className="mt-2 text-[15px] leading-relaxed text-tinta-500">{pinta.texto}</p>

              <dl className="mt-6 grid gap-2 rounded-xl bg-[#FBFBFD] p-4 text-left text-[14px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-tinta-400">Concepto</dt>
                  <dd className="text-right font-bold">{cobro.concepto}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-tinta-400">Valor</dt>
                  <dd className="font-bold">${cobro.valor?.toLocaleString('es-CO')}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-tinta-400">Referencia</dt>
                  <dd className="font-mono text-[12.5px]">{cobro.referencia}</dd>
                </div>
              </dl>

              <p className="mt-4 text-[13px] text-tinta-400">
                Guarda esta referencia: es con la que podemos encontrar tu pago.
              </p>
            </>
          )}

          <Link
            to="/"
            className="mt-7 inline-block rounded-xl bg-logic-500 px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-logic-600"
          >
            Volver al inicio
          </Link>
        </div>

        <p className="mt-6 text-[13px] text-tinta-400">
          {MARCA} · {LEMA}
        </p>
      </div>
    </div>
  );
}
