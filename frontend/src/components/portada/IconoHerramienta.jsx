import { useState } from 'react';
import { HERRAMIENTAS } from '../../lib/herramientas.js';

/**
 * El icono de una herramienta.
 *
 * Primero intenta cargar `/herramientas/<id>.svg`. Si ese archivo existe —es
 * decir, si has descargado el logo oficial desde la pagina de marca de la
 * empresa y lo has guardado ahi— se usa ese. Si no existe, el navegador falla
 * al cargarlo y se dibuja el glifo propio sin que se note nada roto.
 *
 * Ese orden es a proposito: el logo oficial es cosa tuya, porque las
 * condiciones de uso las acepta quien las lee, y el dibujo propio es lo que
 * sostiene la pagina mientras tanto.
 */

/** Glifos propios: geometria simple en el color de cada herramienta. */
function Glifo({ id, color }) {
  const comun = { width: '100%', height: '100%', viewBox: '0 0 48 48', 'aria-hidden': true };

  switch (id) {
    case 'python':
      return (
        <svg {...comun}>
          <path d="M24 6c-7 0-6 3-6 3v4h12v2H13s-5-.6-5 7 4 7 4 7h4v-5s-.3-4 4-4h8s4 .1 4-4V9s.4-3-8-3z" fill={color} />
          <path d="M24 42c7 0 6-3 6-3v-4H18v-2h17s5 .6 5-7-4-7-4-7h-4v5s.3 4-4 4h-8s-4-.1-4 4v10s-.4 3 8 3z" fill={color} opacity="0.55" />
        </svg>
      );
    case 'unity':
      return (
        <svg {...comun}>
          <path d="M24 5l16 9.5v19L24 43 8 33.5v-19z" fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" />
          <path d="M24 15l10 5.8v11.4L24 38l-10-5.8V20.8z" fill={color} />
        </svg>
      );
    case 'csharp':
      return (
        <svg {...comun}>
          <path d="M24 5l16 9.5v19L24 43 8 33.5v-19z" fill={color} opacity="0.18" />
          <path d="M28 19a7 7 0 100 10" fill="none" stroke={color} strokeWidth="3.4" strokeLinecap="round" />
          <path d="M33 17v10M38 17v10M31 20h9M31 24h9" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'roblox':
      return (
        <svg {...comun}>
          <rect x="9" y="12" width="30" height="30" rx="2" transform="rotate(-12 24 27)" fill={color} />
          <rect x="19" y="22" width="11" height="11" rx="1.4" transform="rotate(-12 24 27)" fill="#fff" />
        </svg>
      );
    case 'lua':
      return (
        <svg {...comun}>
          <circle cx="21" cy="25" r="14" fill={color} />
          <circle cx="29" cy="17" r="4.5" fill={color} />
          <circle cx="27" cy="19" r="4.5" fill="#fff" />
        </svg>
      );
    case 'blender':
      return (
        <svg {...comun}>
          <path d="M8 27a13 13 0 1026 0z" fill={color} opacity="0.3" />
          <circle cx="27" cy="27" r="10" fill="none" stroke={color} strokeWidth="3.2" />
          <circle cx="27" cy="27" r="3.4" fill={color} />
          <path d="M11 16h14l-5 6H9z" fill={color} />
        </svg>
      );
    case 'figma':
      return (
        <svg {...comun}>
          <path d="M18 6h6v10h-6a5 5 0 010-10z" fill={color} />
          <path d="M24 6h6a5 5 0 010 10h-6z" fill={color} opacity="0.75" />
          <path d="M18 16h6v10h-6a5 5 0 010-10z" fill={color} opacity="0.55" />
          <circle cx="29" cy="21" r="5" fill={color} opacity="0.85" />
          <path d="M18 26h6v5a5 5 0 11-6-5z" fill={color} opacity="0.4" />
        </svg>
      );
    case 'photopea':
      return (
        <svg {...comun}>
          <rect x="7" y="9" width="34" height="30" rx="4" fill={color} opacity="0.18" />
          <path d="M18 17h6a5.5 5.5 0 010 11h-2v6h-4z" fill={color} />
          <circle cx="32" cy="18" r="3" fill={color} opacity="0.7" />
        </svg>
      );
    // El numero del escudo se dibuja con trazos y no con <text>: dentro de un
    // SVG, un <text> lo recoge el texto de la pagina y acaba apareciendo suelto
    // en buscadores y lectores de pantalla como un "5" sin contexto.
    case 'html':
      return (
        <svg {...comun}>
          <path d="M11 7h26l-2.4 28L24 39l-10.6-4z" fill={color} opacity="0.22" />
          <path d="M11 7h26l-2.4 28L24 39l-10.6-4z" fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M28 18h-7l-.6 6H28l-.7 6-3.3 1-3.3-1-.2-2.4" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg {...comun}>
          <path d="M11 7h26l-2.4 28L24 39l-10.6-4z" fill={color} opacity="0.22" />
          <path d="M11 7h26l-2.4 28L24 39l-10.6-4z" fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M28.5 20.5A4.5 4.5 0 0020 23v2a4.5 4.5 0 008.5 2" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...comun}>
          <rect x="8" y="8" width="32" height="32" rx="4" fill={color} />
          <path d="M22 20v9a3 3 0 01-5 2M28 31a4 4 0 005 1.5c2.5-.4 2.8-3.4.4-4.4-2-.8-4.4-1-4.4-3.6 0-2 2-3 4-2.6 1.2.2 1.9.8 2.4 1.6" fill="none" stroke="#1d1d1d" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'vscode':
      return (
        <svg {...comun}>
          <path d="M34 7l7 3.4v27.2L34 41l-16-13-7 5.3-4-2.6L17 24 7 15.3l4-2.6 7 5.3z" fill={color} opacity="0.22" />
          <path d="M34 13v22L19 24z" fill={color} />
        </svg>
      );
    case 'scratch':
      return (
        <svg {...comun}>
          <path d="M10 14h16a6 6 0 016 6v2h5l-7 7-7-7h5v-2H10z" fill={color} />
          <rect x="10" y="26" width="22" height="9" rx="3" fill={color} opacity="0.55" />
        </svg>
      );
    default:
      return (
        <svg {...comun}>
          <circle cx="24" cy="24" r="16" fill={color} opacity="0.25" />
        </svg>
      );
  }
}

/**
 * Se prueban varias extensiones porque los kits de marca de cada empresa vienen
 * en lo que les da la gana: unos en SVG, otros solo en PNG. Si solo buscaramos
 * .svg, quien descargue el PNG oficial veria el glifo y no entenderia por que.
 */
const EXTENSIONES = ['svg', 'png', 'webp'];

export default function IconoHerramienta({ id, size = 40, className = '' }) {
  const [intento, setIntento] = useState(0);
  const h = HERRAMIENTAS[id];
  if (!h) return null;

  const sinLogo = intento >= EXTENSIONES.length;

  return (
    <span
      className={`inline-grid flex-none place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      {sinLogo ? (
        <Glifo id={id} color={h.color} />
      ) : (
        <img
          key={EXTENSIONES[intento]}
          src={`/herramientas/${id}.${EXTENSIONES[intento]}`}
          alt={h.nombre}
          width={size}
          height={size}
          loading="lazy"
          onError={() => setIntento((n) => n + 1)}
          className="h-full w-full object-contain"
        />
      )}
    </span>
  );
}
