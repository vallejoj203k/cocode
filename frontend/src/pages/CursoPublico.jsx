import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useApi.js';
import { Cargando } from '../components/ui.jsx';
import { useTitulo } from '../hooks/useTitulo.js';
import FormularioInteres from '../components/portada/FormularioInteres.jsx';
import IlustracionCurso from '../components/portada/IlustracionCurso.jsx';
import IconoHerramienta from '../components/portada/IconoHerramienta.jsx';
import BotonPagar from '../components/portada/BotonPagar.jsx';
import Aparece from '../components/portada/Aparece.jsx';
import { HERRAMIENTAS, herramientasDe } from '../lib/herramientas.js';
import { LEMA, MARCA } from '../lib/marca.js';

/**
 * Pagina publica de un curso. Es la que se manda por WhatsApp cuando alguien
 * pregunta "¿y el de Unity de que va?".
 *
 * **Que ensena y que no.** Los once modulos con su objetivo y cuantas clases
 * tiene cada uno: suficiente para que una familia entienda el recorrido y se
 * decida. Los titulos de las clases y su contenido NO estan aqui — eso va en
 * el PDF del plan, que se entrega cuando alguien pregunta. Una pagina abierta
 * a internet la lee cualquiera, incluida la competencia.
 *
 * **Las imagenes.** Las ilustraciones son dibujos propios, no los logos de
 * Unity, Blender o Figma: son marcas de otros y cada una tiene sus normas. En
 * cuanto haya capturas o GIF grabados en clase, entran por `IlustracionCurso`
 * y sustituyen al dibujo sin tocar esta pagina.
 */
export default function CursoPublico() {
  const { slug } = useParams();
  const { data: curso, cargando, error } = useFetch(`/public/courses/${slug}`);
  const { data: cursos } = useFetch('/public/courses');
  const { data: config } = useFetch('/public/config');

  useTitulo(curso?.nombre);

  if (cargando) return <Cargando texto="Cargando el curso..." />;

  if (error || !curso) {
    return (
      <div className="grid min-h-screen place-items-center bg-white px-6 font-marca text-center text-tinta-900">
        <div>
          <img src="/logo.svg" alt={MARCA} width="56" height="56" className="mx-auto h-14 w-14" />
          <h1 className="mt-5 text-2xl font-extrabold tracking-tight">Ese curso no está disponible</h1>
          <p className="mt-2 text-[15px] text-tinta-500">
            Puede que haya cambiado de nombre o que ya no se ofrezca.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-xl bg-logic-500 px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-logic-600"
          >
            Ver todos los cursos
          </Link>
        </div>
      </div>
    );
  }

  const otros = (cursos ?? []).filter((c) => c.slug !== slug).slice(0, 3);
  const herramientas = herramientasDe(curso.nombre);

  return (
    <div className="min-h-screen bg-white font-marca text-tinta-900">
      <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-tinta-900/[0.08] bg-white/[0.86] px-5 py-4 backdrop-blur-md sm:px-8 lg:px-12">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt={MARCA} width="42" height="42" className="h-10 w-10 shrink-0" />
          <div className="grid">
            <span className="text-[18.5px] font-extrabold leading-tight tracking-tight">{MARCA}</span>
            <span className="hidden text-[12.5px] text-tinta-500 sm:block">{LEMA}</span>
          </div>
        </Link>
        <nav className="flex items-center gap-5">
          <Link to="/#cursos" className="hidden text-[14.5px] font-semibold text-tinta-700 transition hover:text-logic-500 sm:block">
            Todos los cursos
          </Link>
          <a
            href="#inscribirse"
            className="rounded-full bg-logic-500 px-5 py-2.5 text-[14.5px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-logic-600"
          >
            Clase de prueba
          </a>
        </nav>
      </header>

      {/* --- Portada del curso ---------------------------------------------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-logic-50 to-[#FBFBFD] px-5 pb-16 pt-12 sm:px-8 lg:px-12">
        <div className="pointer-events-none absolute -right-32 -top-36 h-[380px] w-[380px] rounded-full bg-logic-500/[0.05]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_400px]">
          <div className="lp-entra lp-izquierda">
            <Link to="/#cursos" className="text-[14px] font-bold text-logic-500 hover:underline">
              ← Todos los cursos
            </Link>

            <h1 className="mt-4 text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.07] tracking-[-0.03em] text-balance">
              {curso.nombre}
            </h1>

            {curso.descripcion && (
              <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-tinta-600">{curso.descripcion}</p>
            )}

            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                curso.edadSugerida && ['Edad', curso.edadSugerida],
                ['Módulos', curso.modulos.length],
                ['Clases', curso.totalClases],
                curso.duracionMeses && ['Duración', `${curso.duracionMeses} meses`],
              ]
                .filter(Boolean)
                .map(([etiqueta, valor]) => (
                  <div key={etiqueta} className="rounded-xl border border-tinta-900/[0.08] bg-white px-4 py-3">
                    <dt className="text-[11.5px] font-bold uppercase tracking-wide text-tinta-400">
                      {etiqueta}
                    </dt>
                    <dd className="mt-0.5 text-[17px] font-extrabold">{valor}</dd>
                  </div>
                ))}
            </dl>

            {/* Las herramientas, arriba del todo: es lo primero que compara
                una familia que está mirando dos academias a la vez. */}
            {herramientas.length > 0 && (
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <span className="text-[13px] font-bold text-tinta-400">Se trabaja con</span>
                {herramientas.map((id) => (
                  <span
                    key={id}
                    className="inline-flex items-center gap-2 rounded-full border border-tinta-900/[0.09] bg-white py-1.5 pl-1.5 pr-3.5"
                  >
                    <IconoHerramienta id={id} size={24} />
                    <span className="text-[13.5px] font-bold">{HERRAMIENTAS[id].nombre}</span>
                  </span>
                ))}
              </div>
            )}

            <a
              href="#inscribirse"
              className="mt-8 inline-block rounded-xl bg-logic-500 px-7 py-4 text-base font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-logic-600 hover:shadow-[0_12px_26px_-12px_rgba(46,56,201,0.7)]"
            >
              Quiero la clase de prueba gratis
            </a>
          </div>

          <div className="lp-entra lp-derecha aspect-[3/2] w-full">
            <IlustracionCurso nombre={curso.nombre} />
          </div>
        </div>
      </section>

      {/* --- El plan --------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 lg:px-12">
        <Aparece desde="arriba">
          <h2 className="text-[clamp(26px,3.2vw,36px)] font-extrabold tracking-[-0.025em]">
            Qué aprende, módulo a módulo
          </h2>
          <p className="mt-1.5 max-w-2xl text-base text-tinta-500">
            {curso.modulos.length} módulos y {curso.totalClases} clases de una hora, una por semana.
            Cada módulo termina en algo que puede enseñar en casa.
          </p>
        </Aparece>

        {/*
          El temario va sin animacion de entrada, a diferencia del resto de la
          pagina. Es lo que de verdad vende el curso, y no tiene por que
          depender de que el navegador dispare un observador: si algo fallara,
          una familia veria una pagina medio vacia justo donde esta el
          argumento. Lo decorativo puede aparecer; esto se ve siempre.
        */}
        <ol className="mt-9 grid gap-4 md:grid-cols-2">
          {curso.modulos.map((m) => (
            <li
              key={m.numero}
              className="flex w-full gap-4 rounded-[16px] border border-tinta-900/[0.09] bg-white p-5 transition duration-300 hover:border-logic-500 hover:shadow-[0_18px_40px_-26px_rgba(46,56,201,0.5)]"
            >
              <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-logic-500 text-[15px] font-extrabold text-white">
                {m.numero}
              </span>
              <div>
                <h3 className="text-[17px] font-extrabold tracking-[-0.01em]">{m.nombre}</h3>
                {m.objetivo && (
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-tinta-600">{m.objetivo}</p>
                )}
                <p className="mt-2 text-[12.5px] font-bold uppercase tracking-wide text-tinta-400">
                  {m.clases} clases
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 rounded-[14px] border border-dashed border-logic-500/30 bg-logic-50 px-6 py-5 text-[15px] leading-relaxed text-tinta-600">
          <strong className="text-tinta-900">¿Quieres el plan clase a clase?</strong> Te lo mandamos
          en PDF cuando nos dejes tus datos. Incluye las {curso.totalClases} clases con su objetivo.
        </p>
      </section>

      {/* --- Las herramientas ------------------------------------------------ */}
      {herramientas.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 lg:px-12">
          <Aparece desde="arriba">
            <h2 className="text-[clamp(26px,3.2vw,36px)] font-extrabold tracking-[-0.025em]">
              Las herramientas que va a usar
            </h2>
            <p className="mt-1.5 max-w-2xl text-base text-tinta-500">
              Los mismos programas con los que se trabaja de verdad. Nada de versiones de juguete.
            </p>
          </Aparece>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {herramientas.map((id, i) => (
              <Aparece key={id} desde="abajo" retraso={i * 70} className="flex">
                <div className="flex w-full items-start gap-4 rounded-[16px] border border-tinta-900/[0.09] bg-white p-5">
                  <IconoHerramienta id={id} size={44} />
                  <div>
                    <h3 className="text-[16.5px] font-extrabold">{HERRAMIENTAS[id].nombre}</h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-tinta-600">
                      {HERRAMIENTAS[id].que}
                    </p>
                  </div>
                </div>
              </Aparece>
            ))}
          </div>
        </section>
      )}

      {/* --- Cómo son las clases --------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 lg:px-12">
        <Aparece desde="arriba">
          <h2 className="text-[clamp(26px,3.2vw,36px)] font-extrabold tracking-[-0.025em]">
            Cómo son las clases
          </h2>
        </Aparece>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['En vivo, no grabadas', 'Un profesor en la pantalla que responde cuando se atasca.'],
            ['Grupos pequeños', 'Pocos estudiantes por grupo, para que a todos les toque turno.'],
            ['Una hora por semana', 'El ritmo que deja hacer tareas, deporte y descansar.'],
            ['Termina en proyectos', 'Cada módulo cierra con algo suyo, terminado y presentable.'],
          ].map(([titulo, texto], i) => (
            <Aparece key={titulo} desde="abajo" retraso={i * 70} className="flex">
              <div className="w-full rounded-[16px] bg-tinta-900 p-6 text-white">
                <h3 className="text-[16.5px] font-extrabold">{titulo}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">{texto}</p>
              </div>
            </Aparece>
          ))}
        </div>
      </section>

      {/* --- Inscripción ------------------------------------------------------ */}
      <section
        id="inscribirse"
        className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-6 pt-16 sm:px-8 lg:px-12"
      >
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_440px]">
          <Aparece desde="izquierda">
            <h2 className="text-[clamp(26px,3.2vw,36px)] font-extrabold tracking-[-0.025em] text-balance">
              Empieza con una clase de prueba gratis
            </h2>
            <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-tinta-600">
              Sin compromiso y sin crear ninguna cuenta. Te llamamos para coordinar el horario,
              resolvemos tus dudas y tu hijo prueba una clase de {curso.nombre} antes de decidir.
            </p>
            <div className="mt-7 grid gap-3.5">
              {[
                'La clase de prueba es gratis y no obliga a nada',
                'Te contamos precios y horarios por teléfono',
                `Pensado para ${curso.edadSugerida ?? 'su edad'}`,
              ].map((linea) => (
                <div key={linea} className="flex items-start gap-3">
                  <span className="grid h-[22px] w-[22px] flex-none place-items-center rounded-full bg-logic-200 text-[13px] font-extrabold text-logic-500">
                    ✓
                  </span>
                  <span className="text-base text-tinta-700">{linea}</span>
                </div>
              ))}
            </div>
          </Aparece>

          <div className="lp-entra lp-derecha rounded-[18px] border border-tinta-900/[0.09] bg-white p-6 shadow-[0_24px_60px_-30px_rgba(20,24,36,0.28)] sm:p-8">
            <FormularioInteres
              cursoFijo={{ id: curso.id, nombre: curso.nombre }}
              whatsapp={config?.whatsapp}
              titulo={`Clase de prueba de ${curso.nombre}`}
              subtitulo="Gratis y sin compromiso. Te llamamos para coordinar el horario."
            />

            {/* Quien ya se decidio no tiene por que pasar por la clase de
                prueba. El boton solo aparece si hay pagos configurados. */}
            <BotonPagar curso={curso} />
          </div>
        </div>
      </section>

      {/* --- Otros cursos ----------------------------------------------------- */}
      {otros.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 lg:px-12">
          <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">Otros cursos</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {otros.map((c) => (
              <Link
                key={c.id}
                to={`/cursos/${c.slug}`}
                className="group rounded-[16px] border border-tinta-900/[0.09] bg-white p-5 transition hover:-translate-y-1 hover:border-logic-500"
              >
                <div className="aspect-[3/2] w-full">
                  <IlustracionCurso nombre={c.nombre} />
                </div>
                <h3 className="mt-4 text-[16px] font-extrabold group-hover:text-logic-500">{c.nombre}</h3>
                {c.edadSugerida && (
                  <p className="mt-1 text-[13.5px] text-tinta-500">{c.edadSugerida}</p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      <footer className="border-t border-tinta-900/[0.08] px-5 py-8 text-center text-[13.5px] text-tinta-400 sm:px-8">
        {MARCA} · {LEMA}
      </footer>
    </div>
  );
}
