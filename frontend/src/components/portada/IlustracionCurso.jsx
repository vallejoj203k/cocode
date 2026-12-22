/**
 * Ilustracion de cabecera de cada curso.
 *
 * **Por que dibujadas a mano y no los logos de las herramientas.** El logo de
 * Unity, el de Roblox o el de Figma son marcas registradas de otros. Decir "se
 * ensena Unity" es legitimo; usar su logotipo como imagen de nuestra pagina de
 * venta, no siempre, y cada empresa tiene sus propias normas. Lo mismo con las
 * capturas y los GIF del programa: una captura del editor de Unity contiene su
 * interfaz, y una sacada de internet es de quien la grabo.
 *
 * Asi que aqui se dibuja el OFICIO, no la marca: un mando para los juegos, una
 * ventana de navegador para la web, un cubo con fotogramas para el 3D. Son
 * formas genericas, son nuestras y no dependen del permiso de nadie.
 *
 * El dia que quieras ensenar el programa de verdad, graba tu propia pantalla
 * dando clase y pasale el archivo a `imagen`: eso si es tuyo. Mejor todavia,
 * ensena el trabajo de tus alumnos.
 */

/** Cada dibujo vive en un lienzo de 240x160 para que todos encajen igual. */
const LIENZO = { viewBox: '0 0 240 160', className: 'h-full w-full' };

function Juegos({ color }) {
  return (
    <svg {...LIENZO} role="img" aria-label="Ilustración de un mando de videojuegos">
      <rect x="38" y="52" width="164" height="78" rx="34" fill={color} opacity="0.14" />
      <rect x="52" y="62" width="136" height="58" rx="26" fill={color} opacity="0.3" />
      <rect x="76" y="82" width="26" height="7" rx="3.5" fill={color} />
      <rect x="85.5" y="72.5" width="7" height="26" rx="3.5" fill={color} />
      <circle cx="150" cy="80" r="7" fill={color} />
      <circle cx="166" cy="94" r="7" fill={color} />
      <circle cx="134" cy="94" r="7" fill={color} />
      <circle cx="150" cy="108" r="7" fill={color} />
    </svg>
  );
}

function Codigo({ color }) {
  return (
    <svg {...LIENZO} role="img" aria-label="Ilustración de una ventana de código">
      <rect x="34" y="34" width="172" height="100" rx="14" fill={color} opacity="0.14" />
      <rect x="34" y="34" width="172" height="22" rx="11" fill={color} opacity="0.3" />
      <circle cx="48" cy="45" r="4" fill={color} />
      <circle cx="62" cy="45" r="4" fill={color} />
      <circle cx="76" cy="45" r="4" fill={color} />
      <path d="M78 78l-16 16 16 16" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M162 78l16 16-16 16" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M133 72l-26 44" stroke={color} strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Web({ color }) {
  return (
    <svg {...LIENZO} role="img" aria-label="Ilustración de una página web y un teléfono">
      <rect x="26" y="34" width="134" height="96" rx="12" fill={color} opacity="0.14" />
      <rect x="26" y="34" width="134" height="20" rx="10" fill={color} opacity="0.3" />
      <rect x="40" y="42" width="60" height="5" rx="2.5" fill={color} opacity="0.7" />
      <rect x="40" y="66" width="70" height="9" rx="4.5" fill={color} />
      <rect x="40" y="84" width="104" height="5" rx="2.5" fill={color} opacity="0.55" />
      <rect x="40" y="96" width="88" height="5" rx="2.5" fill={color} opacity="0.55" />
      <rect x="40" y="110" width="44" height="12" rx="6" fill={color} />
      <rect x="170" y="54" width="46" height="76" rx="10" fill={color} opacity="0.3" />
      <rect x="177" y="64" width="32" height="48" rx="4" fill="white" opacity="0.65" />
    </svg>
  );
}

function Tresde({ color }) {
  return (
    <svg {...LIENZO} role="img" aria-label="Ilustración de un cubo en tres dimensiones">
      <path d="M120 36l62 32v56l-62 32-62-32V68z" fill={color} opacity="0.16" />
      <path d="M120 36l62 32-62 32-62-32z" fill={color} opacity="0.34" />
      <path d="M120 100v56l62-32V68z" fill={color} opacity="0.24" />
      <path
        d="M120 36l62 32v56l-62 32-62-32V68z"
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M120 100v56M120 100l62-32M120 100L58 68" stroke={color} strokeWidth="5" strokeLinejoin="round" />
      <circle cx="120" cy="100" r="8" fill={color} />
    </svg>
  );
}

function Diseno({ color }) {
  return (
    <svg {...LIENZO} role="img" aria-label="Ilustración de una mesa de trabajo de diseño">
      <rect x="40" y="36" width="160" height="96" rx="12" fill={color} opacity="0.14" />
      <rect x="58" y="54" width="58" height="58" rx="8" fill={color} opacity="0.34" />
      <circle cx="152" cy="70" r="16" fill={color} opacity="0.34" />
      <rect x="130" y="96" width="52" height="7" rx="3.5" fill={color} />
      <rect x="130" y="110" width="34" height="7" rx="3.5" fill={color} opacity="0.6" />
      <circle cx="58" cy="54" r="7" fill={color} />
      <circle cx="116" cy="112" r="7" fill={color} />
    </svg>
  );
}

function Bloques({ color }) {
  return (
    <svg {...LIENZO} role="img" aria-label="Ilustración de bloques de programación encajados">
      <path d="M48 44h96a8 8 0 018 8v10a8 8 0 01-8 8h-18a7 7 0 000 14h18a8 8 0 018 8v6H48z" fill={color} opacity="0.3" />
      <path d="M48 44h96a8 8 0 018 8v10a8 8 0 01-8 8h-18a7 7 0 000 14h18a8 8 0 018 8v6H48z" fill="none" stroke={color} strokeWidth="4" />
      <path d="M62 102h110a8 8 0 018 8v26a8 8 0 01-8 8H62z" fill={color} opacity="0.16" />
      <path d="M62 102h110a8 8 0 018 8v26a8 8 0 01-8 8H62z" fill="none" stroke={color} strokeWidth="4" />
      <rect x="76" y="118" width="46" height="7" rx="3.5" fill={color} />
    </svg>
  );
}

const DIBUJOS = { juegos: Juegos, codigo: Codigo, web: Web, tresde: Tresde, diseno: Diseno, bloques: Bloques };

/**
 * Se elige por el nombre del curso, no por su id: los ids cambian entre la base
 * de pruebas y la de produccion, y un curso nuevo que mencione "Unity" o "web"
 * ya entra bien sin tocar este archivo.
 */
export function dibujoDe(nombre = '') {
  const n = nombre.toLowerCase();
  if (n.includes('blender') || n.includes('3d') || n.includes('animaci')) return 'tresde';
  if (n.includes('diseñ') || n.includes('disen') || n.includes('figma')) return 'diseno';
  if (n.includes('web') || n.includes('página') || n.includes('pagina')) return 'web';
  if (n.includes('scratch') || n.includes('roblox') || n.includes('bloques')) return 'bloques';
  if (n.includes('unity') || n.includes('videojuego') || n.includes('juego')) return 'juegos';
  return 'codigo';
}

/**
 * `imagen` es la salida de emergencia honesta: en cuanto grabes una captura o
 * un GIF propio de una clase, se pasa por aqui y sustituye al dibujo. Hasta
 * entonces la pagina se ve entera igual, que es lo que importa.
 */
export default function IlustracionCurso({ nombre, imagen, color = '#2E38C9', className = '' }) {
  if (imagen) {
    return (
      <img
        src={imagen}
        alt={`Una clase del curso ${nombre}`}
        loading="lazy"
        className={`h-full w-full rounded-2xl object-cover ${className}`}
      />
    );
  }

  const Dibujo = DIBUJOS[dibujoDe(nombre)];
  return (
    <div className={`grid h-full w-full place-items-center rounded-2xl bg-logic-50 ${className}`}>
      <Dibujo color={color} />
    </div>
  );
}
