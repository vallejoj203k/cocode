/**
 * Lo que necesita un buscador —y la vista previa de WhatsApp— para entender
 * cada pagina.
 *
 * **El problema que resuelve.** El frontend es una sola pagina: el servidor
 * manda siempre el mismo `index.html` y el navegador decide despues que
 * pintar. Eso significa que, sin esto, TODAS las direcciones del sitio llegan
 * con el mismo titulo y la misma descripcion. Google puede ejecutar el
 * JavaScript y acabar viendo el contenido, pero el rastreador de WhatsApp no:
 * compartir el enlace de un curso mostraba la vista previa generica.
 *
 * Asi que aqui se reescriben el titulo y las etiquetas sociales del HTML antes
 * de enviarlo, segun la ruta pedida. No es renderizar la pagina en el servidor
 * —el contenido lo sigue pintando el navegador—, es lo justo para que quien
 * lee solo la cabecera entienda de que va cada direccion.
 *
 * **Las rutas de la plataforma van marcadas para no indexarse.** /login,
 * /curriculo, /estudiantes y demas son la herramienta de trabajo: no pintan
 * nada sin sesion y no tienen ningun valor en un buscador.
 */
import { env } from '../config/env.js';
import { prisma } from './prisma.js';
import { aSlug } from './slug.js';
import { MARCA } from './marca.js';


const LEMA = 'Cursos de programación para niños';
const DESCRIPCION_BASE =
  'Python, Unity, Roblox, Blender, Figma y desarrollo web. Clases en vivo una vez por semana, en grupos pequeños. Primera clase gratis.';

/** Rutas de la herramienta interna: existen, pero no pintan nada sin sesion. */
const PRIVADAS = [
  '/login',
  '/soy-estudiante',
  '/curriculo',
  '/grupos',
  '/estudiantes',
  '/interesados',
  '/usuarios',
  '/finanzas',
  '/sugerencias',
  '/mi-cuenta',
];

/**
 * Un texto que va dentro de un atributo HTML tiene que salir escapado. Sin
 * esto, la descripcion de un curso con unas comillas cierra el atributo antes
 * de tiempo y rompe la cabecera entera.
 */
const escapar = (t = '') =>
  String(t)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Un resumen que quepa en la tarjeta de un buscador sin cortarse a la mitad. */
function recortar(texto, limite = 165) {
  const limpio = String(texto ?? '').replace(/\s+/g, ' ').trim();
  if (limpio.length <= limite) return limpio;
  const corte = limpio.slice(0, limite);
  return `${corte.slice(0, corte.lastIndexOf(' '))}…`;
}

/** La direccion publica del sitio, para los enlaces canonicos y el sitemap. */
export function baseDelSitio(req) {
  if (env.sitioUrl) return env.sitioUrl;
  // Sin variable configurada se deduce de la peticion. Sirve en desarrollo,
  // pero en produccion conviene fijarla: si no, el dominio con www y el de sin
  // www se declaran canonicos cada uno de si mismo y Google ve dos sitios.
  return `${req.protocol}://${req.get('host')}`;
}

/** Que titulo, descripcion y datos estructurados le tocan a cada ruta. */
export async function metaDeRuta(ruta, base) {
  if (PRIVADAS.some((p) => ruta === p || ruta.startsWith(`${p}/`))) {
    return { titulo: MARCA, descripcion: DESCRIPCION_BASE, url: `${base}${ruta}`, indexar: false };
  }

  const curso = ruta.startsWith('/cursos/') ? ruta.slice('/cursos/'.length).split('/')[0] : null;

  if (curso) {
    const cursos = await prisma.course.findMany({
      where: { activo: true },
      select: { nombre: true, descripcion: true, duracionMeses: true, edadSugerida: true },
    });
    const encontrado = cursos.find((c) => aSlug(c.nombre) === curso);

    // Un curso que ya no existe no debe quedarse en el indice de Google.
    if (!encontrado) {
      return { titulo: `Curso no disponible · ${MARCA}`, descripcion: DESCRIPCION_BASE, url: `${base}${ruta}`, indexar: false };
    }

    return {
      titulo: `${encontrado.nombre} · ${MARCA}`,
      descripcion: recortar(encontrado.descripcion || DESCRIPCION_BASE),
      url: `${base}/cursos/${curso}`,
      indexar: true,
      // Datos estructurados: le dicen a Google que esto es un curso y de quien
      // es, no un articulo cualquiera.
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: encontrado.nombre,
        description: recortar(encontrado.descripcion || DESCRIPCION_BASE, 300),
        url: `${base}/cursos/${curso}`,
        inLanguage: 'es',
        provider: { '@type': 'Organization', name: MARCA, url: base },
        ...(encontrado.edadSugerida ? { typicalAgeRange: encontrado.edadSugerida } : {}),
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
          courseWorkload: 'PT1H',
          ...(encontrado.duracionMeses ? { courseSchedule: {
            '@type': 'Schedule',
            repeatFrequency: 'P1W',
            repeatCount: encontrado.duracionMeses * 4,
          } } : {}),
        },
      },
    };
  }

  return {
    titulo: `${MARCA} · ${LEMA}`,
    descripcion: DESCRIPCION_BASE,
    url: `${base}/`,
    indexar: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: MARCA,
      description: DESCRIPCION_BASE,
      url: base,
      logo: `${base}/logo.svg`,
      image: `${base}/og.png`,
    },
  };
}

/**
 * Reescribe la cabecera del HTML con los datos de la ruta.
 *
 * Se sustituyen las etiquetas que ya trae el `index.html` en lugar de anadir
 * otras: dos `og:title` en la misma pagina dejan en manos de cada rastreador
 * cual gana, y el resultado deja de ser predecible.
 */
export function inyectar(html, meta) {
  const imagen = `${meta.url.split('/').slice(0, 3).join('/')}/og.png`;
  let salida = html;

  const reemplazar = (patron, valor) => {
    salida = salida.replace(patron, valor);
  };

  reemplazar(/<title>[\s\S]*?<\/title>/, `<title>${escapar(meta.titulo)}</title>`);
  reemplazar(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${escapar(meta.descripcion)}" />`,
  );
  reemplazar(
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${escapar(meta.titulo)}" />`,
  );
  reemplazar(
    /<meta property="og:description"[^>]*>/,
    `<meta property="og:description" content="${escapar(meta.descripcion)}" />`,
  );
  reemplazar(
    /<meta property="og:url"[^>]*>/,
    `<meta property="og:url" content="${escapar(meta.url)}" />`,
  );
  reemplazar(
    /<meta property="og:image"[^>]*>/,
    `<meta property="og:image" content="${escapar(imagen)}" />`,
  );

  const extra = [
    `<link rel="canonical" href="${escapar(meta.url)}" />`,
    meta.indexar === false ? '<meta name="robots" content="noindex, follow" />' : '',
    meta.jsonLd
      ? `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  return salida.replace('</head>', `    ${extra}\n  </head>`);
}

/** Las direcciones que le ofrecemos a Google, con los cursos que existan hoy. */
export async function sitemap(base) {
  const cursos = await prisma.course.findMany({
    where: { activo: true },
    orderBy: [{ orden: 'asc' }],
    select: { nombre: true, updatedAt: true },
  });

  const urls = [
    { loc: `${base}/`, prioridad: '1.0', frecuencia: 'weekly' },
    ...cursos.map((c) => ({
      loc: `${base}/cursos/${aSlug(c.nombre)}`,
      prioridad: '0.8',
      frecuencia: 'monthly',
      fecha: c.updatedAt?.toISOString().slice(0, 10),
    })),
  ];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) =>
      [
        '  <url>',
        `    <loc>${escapar(u.loc)}</loc>`,
        u.fecha ? `    <lastmod>${u.fecha}</lastmod>` : '',
        `    <changefreq>${u.frecuencia}</changefreq>`,
        `    <priority>${u.prioridad}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n'),
    ),
    '</urlset>',
  ].join('\n');
}

/**
 * Lo que puede rastrear un buscador. Se bloquea la herramienta interna, no por
 * seguridad —eso lo hace la sesion— sino porque son paginas vacias para quien
 * no ha entrado, y llenar el indice de Google con ellas perjudica al sitio.
 */
export function robots(base) {
  return [
    'User-agent: *',
    'Allow: /$',
    'Allow: /cursos/',
    ...PRIVADAS.map((p) => `Disallow: ${p}`),
    'Disallow: /api/',
    '',
    `Sitemap: ${base}/sitemap.xml`,
    '',
  ].join('\n');
}
