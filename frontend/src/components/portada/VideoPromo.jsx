import { useRef, useState } from 'react';

/**
 * El video de promocion en la portada.
 *
 * **No se reproduce solo, y es una decision.** El video dura 37 segundos y
 * lleva voz: un autoplay tendria que ir en silencio —los navegadores bloquean
 * el sonido sin permiso— y en silencio este video no dice nada, porque lo que
 * cuenta lo cuenta hablando. Asi que se ve una miniatura con un boton de
 * reproducir y lo lanza quien quiera verlo.
 *
 * **Y por eso `preload="none"`.** Hasta que alguien pulsa, el navegador no
 * descarga un solo byte del video: solo la miniatura, que son 40 KB. Una
 * familia que entra desde el movil con datos no paga por un video que a lo
 * mejor no va a ver.
 *
 * El original venia a 29 MB; recomprimido son 3,3 MB sin que los subtitulos
 * quemados pierdan nitidez, que es lo unico que no se podia estropear porque
 * son el gancho.
 *
 * **Es vertical (9:16)**, grabado para el movil. Por eso ocupa una columna
 * estrecha en escritorio en vez de estirarse a lo ancho: un video vertical a
 * pantalla completa deja dos franjas negras enormes a los lados.
 */
export default function VideoPromo() {
  const video = useRef(null);
  const [sonando, setSonando] = useState(false);

  const reproducir = () => {
    setSonando(true);
    // El play va despues del render para que el elemento ya tenga controles.
    requestAnimationFrame(() => video.current?.play());
  };

  return (
    <section className="mx-auto mt-20 max-w-6xl scroll-mt-20 px-5 sm:px-8 lg:px-12" id="video">
      <div className="grid items-center gap-10 rounded-[22px] border border-tinta-900/[0.08] bg-gradient-to-br from-logic-50 to-white p-6 sm:p-10 lg:grid-cols-[300px_1fr] lg:gap-14">

        <div className="relative mx-auto w-full max-w-[300px] overflow-hidden rounded-[18px] bg-tinta-900 shadow-[0_24px_60px_-28px_rgba(20,24,36,0.45)]">
          <video
            ref={video}
            className="block h-auto w-full"
            poster="/video/promo-poster.jpg"
            preload="none"
            playsInline
            controls={sonando}
            onPlay={() => setSonando(true)}
          >
            <source src="/video/promo.mp4" type="video/mp4" />
            Tu navegador no puede reproducir este video.
          </video>

          {!sonando && (
            <button
              type="button"
              onClick={reproducir}
              aria-label="Reproducir el video de presentación"
              className="group absolute inset-0 grid place-items-center bg-tinta-900/25 transition hover:bg-tinta-900/15"
            >
              <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-white/95 shadow-lg transition group-hover:scale-110">
                {/* Triangulo de play dibujado, no un caracter: un simbolo de
                    fuente puede no existir en el tipo de letra y salir como
                    un cuadrito. */}
                <span className="ml-[5px] h-0 w-0 border-y-[13px] border-l-[21px] border-y-transparent border-l-logic-500" />
              </span>
            </button>
          )}
        </div>

        <div>
          <p className="text-[13px] font-bold uppercase tracking-[2px] text-logic-500">
            En menos de un minuto
          </p>
          <h2 className="mt-3 text-[clamp(26px,3.2vw,36px)] font-extrabold leading-[1.15] tracking-[-0.025em] text-balance">
            De pasar horas en la pantalla a crear lo que ahí aparece
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-tinta-600">
            Te cuento en video qué hacemos en Logic Plus, cómo son las clases y qué construye tu
            hijo. Dura 37 segundos.
          </p>
          <a
            href="#form"
            className="mt-7 inline-flex rounded-xl bg-logic-500 px-7 py-3.5 text-[15.5px] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-logic-600"
          >
            Agendar la clase de prueba
          </a>
        </div>

      </div>
    </section>
  );
}
