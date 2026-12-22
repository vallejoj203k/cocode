/**
 * Las herramientas que se usan en cada curso.
 *
 * **Por que esto existe.** Un dibujo generico de un mando no dice "Unity", y
 * una familia que compara academias quiere ver con que se trabaja. Nombrar la
 * herramienta que de verdad se ensena es ademas el uso legitimo de una marca
 * ajena: decir "en este curso se usa Figma" identifica un producto real, que
 * es justo para lo que sirve su nombre.
 *
 * **De donde salen los iconos.** Los glifos de aqui son dibujos propios,
 * geometricos y en el color de cada herramienta: identifican sin reproducir el
 * logotipo registrado de nadie.
 *
 * **Como poner los logos oficiales.** Si quieres los de verdad, cada empresa
 * los publica en su pagina de marca con sus condiciones. Descargalos y
 * guardalos como `frontend/public/herramientas/<id>.svg` —por ejemplo
 * `unity.svg`— y esta pieza los usara automaticamente en lugar del dibujo. No
 * hay que tocar ni una linea de codigo. Revisa las condiciones de cada una
 * antes: no todas permiten lo mismo.
 */

export const HERRAMIENTAS = {
  python: {
    nombre: 'Python',
    que: 'El lenguaje de programación con el que empieza casi todo el mundo.',
    color: '#3776AB',
  },
  unity: {
    nombre: 'Unity',
    que: 'El motor con el que se hacen juegos de verdad, para PC, consola y móvil.',
    color: '#1D1D1D',
  },
  csharp: {
    nombre: 'C#',
    que: 'El lenguaje con el que se programa dentro de Unity.',
    color: '#68217A',
  },
  roblox: {
    nombre: 'Roblox Studio',
    que: 'El editor donde se construyen y publican juegos de Roblox.',
    color: '#E2231A',
  },
  lua: {
    nombre: 'Lua',
    que: 'El lenguaje que da vida a lo que se construye en Roblox.',
    color: '#000080',
  },
  blender: {
    nombre: 'Blender',
    que: 'Modelado y animación 3D. Gratuito y usado por estudios profesionales.',
    color: '#EA7600',
  },
  figma: {
    nombre: 'Figma',
    que: 'Donde se diseñan interfaces y marcas. Funciona en el navegador.',
    color: '#A259FF',
  },
  photopea: {
    nombre: 'Photopea',
    que: 'Edición de imagen y fotomontaje, gratis y sin instalar nada.',
    color: '#18A497',
  },
  html: {
    nombre: 'HTML',
    que: 'La estructura de toda página web.',
    color: '#E34F26',
  },
  css: {
    nombre: 'CSS',
    que: 'Lo que decide cómo se ve una página.',
    color: '#1572B6',
  },
  javascript: {
    nombre: 'JavaScript',
    que: 'Lo que hace que una página reaccione a quien la usa.',
    color: '#F7DF1E',
  },
  vscode: {
    nombre: 'Visual Studio Code',
    que: 'El editor de código que usan los programadores todos los días.',
    color: '#0078D4',
  },
  scratch: {
    nombre: 'Scratch',
    que: 'Programación por bloques, para empezar sin escribir código.',
    color: '#F6A623',
  },
};

/**
 * Que herramientas lleva cada curso. Se decide por el nombre y no por el id
 * porque los ids cambian entre la base de pruebas y la de produccion, y un
 * curso nuevo que mencione la herramienta ya entra bien sin tocar este archivo.
 */
export function herramientasDe(nombre = '') {
  const n = nombre.toLowerCase();
  if (n.includes('unity') || n.includes('videojuego')) return ['unity', 'csharp', 'vscode'];
  if (n.includes('blender') || n.includes('animaci')) return ['blender', 'unity'];
  if (n.includes('figma') || n.includes('diseñ') || n.includes('disen')) return ['figma', 'photopea'];
  if (n.includes('web') || n.includes('página') || n.includes('pagina')) {
    return ['html', 'css', 'javascript', 'vscode'];
  }
  if (n.includes('roblox')) return ['roblox', 'lua'];
  if (n.includes('scratch')) return ['scratch'];
  if (n.includes('python')) return ['python', 'vscode'];
  return [];
}
