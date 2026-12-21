/**
 * Paginas web desde cero: 11 modulos x 4 clases = 44 clases de 1 hora, una por
 * semana (~11 meses). Mismo formato que el resto de cursos de la plataforma.
 *
 * **Por que este curso entra sin pelear por hardware.** Unity exige un PC con
 * 8 GB de RAM; aqui basta un navegador y un editor de texto. Una familia que no
 * puede con Unity si puede con esto, y eso convierte una llamada perdida en una
 * venta.
 *
 * **La publicacion va en el modulo 4, no al final.** Al cuarto mes el
 * estudiante tiene una direccion propia que le manda a sus amigos y que la
 * abuela abre en el celular. En un curso de once meses con pago mensual, lo que
 * sostiene la matricula es que el chico quiera volver la semana siguiente.
 *
 * **Por que 12 a 16.** Debajo de 12 el HTML se puede seguir pero CSS y
 * JavaScript piden abstraccion; por arriba, a los 17 ya conviene algo mas
 * exigente. Si alguien de 11 lo pide y viene de Scratch o Roblox, funciona.
 */

export const curso = {
  nombre: 'Páginas web desde cero',
  descripcion:
    'Desarrollo web con HTML, CSS y JavaScript: 11 módulos de 4 clases, una clase semanal de una hora. Al cuarto mes el estudiante ya tiene su página publicada en internet con un enlace propio, y termina el curso con una aplicación web hecha por él. Funciona en cualquier computador: no hace falta una máquina potente.',
  duracionMeses: 11,
  edadSugerida: '12 a 16 años',
  orden: 5,
};

export const modulos = [
  {
    numero: 1,
    nombre: 'La web por dentro',
    objetivo: 'Entender qué es una página web y escribir la primera con las manos.',
    descripcion: 'Cómo funciona internet por encima, y las etiquetas que sostienen todo.',
    clases: [
      {
        numeroClase: 1,
        nombre: '¿Qué pasa cuando abres una página?',
        objetivo: 'Entender que una página web es un archivo de texto que alguien escribió.',
        contenido:
          'Abrimos una página cualquiera y pulsamos "ver código fuente": detrás de todo lo bonito hay texto. Explicación sencilla de navegador, servidor y dirección web, con el ejemplo del restaurante: tú pides, la cocina manda. Se instala el editor de código.',
        conceptosClave: ['navegador', 'servidor', 'código fuente', 'HTML'],
      },
      {
        numeroClase: 2,
        nombre: 'Nuestra primera página',
        objetivo: 'Crear un archivo HTML y abrirlo en el navegador.',
        contenido:
          'Creamos index.html, escribimos el esqueleto mínimo y lo abrimos con doble clic. La magia del curso en su versión más pequeña: escribir algo y verlo aparecer. Etiquetas de apertura y cierre, y el primer error típico: olvidar cerrar una.',
        conceptosClave: ['etiqueta', 'index.html', 'abrir y cerrar'],
      },
      {
        numeroClase: 3,
        nombre: 'Texto, títulos y listas',
        objetivo: 'Dar forma al contenido de la página.',
        contenido:
          'Títulos de h1 a h6, párrafos, negrita, cursiva y listas con y sin viñetas. Por qué un h1 no es "letra grande" sino "lo más importante de la página". Ejercicio: pasar a HTML una receta de cocina escrita en papel.',
        conceptosClave: ['h1', 'párrafo', 'lista', 'jerarquía'],
      },
      {
        numeroClase: 4,
        nombre: 'Imágenes y enlaces',
        objetivo: 'Conectar la página con imágenes y con otras páginas.',
        contenido:
          'La etiqueta img y la ruta del archivo, que es donde falla todo el mundo la primera vez. El texto alternativo y por qué importa. Enlaces a otras páginas y entre archivos propios. Proyecto: tres páginas enlazadas entre sí.',
        conceptosClave: ['img', 'ruta', 'alt', 'enlace'],
      },
    ],
  },
  {
    numero: 2,
    nombre: 'HTML de verdad',
    objetivo: 'Escribir HTML ordenado, con sentido, y saber inspeccionarlo.',
    descripcion: 'Estructura, semántica y las herramientas del navegador.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'La estructura de una página',
        objetivo: 'Entender las partes fijas de todo documento HTML.',
        contenido:
          'head y body: lo que no se ve y lo que sí. El título de la pestaña, el idioma y la codificación —y qué pasa cuando falta y aparecen símbolos raros en vez de las tildes. Se arregla una página con acentos rotos.',
        conceptosClave: ['head', 'body', 'charset', 'title'],
      },
      {
        numeroClase: 2,
        nombre: 'Etiquetas que significan algo',
        objetivo: 'Elegir la etiqueta por lo que es, no por cómo se ve.',
        contenido:
          'header, nav, main, section, article y footer. Comparamos una página hecha toda con div contra la misma con etiquetas semánticas: se ven igual, pero una la entiende un lector de pantalla y un buscador, y la otra no. Ejercicio: reorganizar una página desordenada.',
        conceptosClave: ['semántica', 'header', 'main', 'footer'],
      },
      {
        numeroClase: 3,
        nombre: 'Las herramientas del navegador',
        objetivo: 'Mirar dentro de cualquier página y aprender de ella.',
        contenido:
          'Abrimos las DevTools con F12: inspeccionar un elemento, ver su HTML y cambiarlo en vivo. Se desarma la página de un periódico famoso para ver cómo está hecha. Aviso necesario: lo que se cambia ahí no se guarda, solo se ve en tu pantalla.',
        conceptosClave: ['DevTools', 'inspeccionar', 'elemento'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: tu página de presentación',
        objetivo: 'Montar una página personal completa, solo con HTML.',
        contenido:
          'Cada estudiante hace su propia página: quién es, qué le gusta, sus fotos y sus enlaces. Sin estilos todavía, a propósito: se ve fea y funciona perfecto. Esa página será el hilo conductor de los próximos módulos.',
        conceptosClave: ['proyecto', 'estructura', 'contenido propio'],
      },
    ],
  },
  {
    numero: 3,
    nombre: 'CSS: darle aspecto',
    objetivo: 'Separar el contenido de su apariencia y controlar cómo se ve.',
    descripcion: 'Estilos, colores, tipografía y el modelo de caja.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Nuestro primer estilo',
        objetivo: 'Conectar una hoja de estilos y cambiar el aspecto de la página.',
        contenido:
          'Creamos styles.css y lo enlazamos. La regla de CSS: selector, propiedad y valor. Cambiamos el color de fondo y vemos la página de presentación transformarse de golpe. Por qué el CSS va aparte y no mezclado en el HTML.',
        conceptosClave: ['CSS', 'selector', 'propiedad', 'hoja de estilos'],
      },
      {
        numeroClase: 2,
        nombre: 'Colores y tipografía',
        objetivo: 'Elegir colores y letras que se lean bien.',
        contenido:
          'Colores por nombre, hexadecimal y rgb. Tamaños, pesos y espaciado de línea. Importar una tipografía de Google Fonts. Conversación corta sobre contraste: texto gris claro sobre blanco es bonito en la pantalla del profesor y no se lee en el celular al sol.',
        conceptosClave: ['hexadecimal', 'font-family', 'contraste', 'Google Fonts'],
      },
      {
        numeroClase: 3,
        nombre: 'El modelo de caja',
        objetivo: 'Entender que todo elemento es una caja con márgenes por dentro y por fuera.',
        contenido:
          'Contenido, padding, borde y margen, vistos en las DevTools con el dibujo de colores. La diferencia entre padding y margin explicada con una caja de zapatos. box-sizing y por qué se pone al principio de todo CSS.',
        conceptosClave: ['padding', 'margin', 'borde', 'box-sizing'],
      },
      {
        numeroClase: 4,
        nombre: 'Clases: estilos que se reutilizan',
        objetivo: 'Aplicar el mismo estilo a muchos elementos sin repetir código.',
        contenido:
          'El atributo class y el selector con punto. Varias clases en un mismo elemento. Qué gana cuando dos reglas se contradicen, explicado sin la palabra "cascada" la primera vez. Ejercicio: una tarjeta reutilizable para las tres secciones de tu página.',
        conceptosClave: ['class', 'reutilizar', 'especificidad'],
      },
    ],
  },
  {
    numero: 4,
    nombre: 'Colocar y publicar',
    objetivo: 'Maquetar la página, que se vea bien en el celular, y ponerla en internet.',
    descripcion: 'Flexbox, Grid, diseño adaptable y la primera publicación real.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Flexbox',
        objetivo: 'Poner cosas en fila o en columna sin pelearse.',
        contenido:
          'display:flex y los que se usan de verdad: direction, justify-content, align-items y gap. Montamos un menú de navegación horizontal y una fila de tarjetas. Se practica con un juego de retos cortos antes de tocar el proyecto.',
        conceptosClave: ['flex', 'justify-content', 'align-items', 'gap'],
      },
      {
        numeroClase: 2,
        nombre: 'Grid',
        objetivo: 'Montar rejillas de verdad, en filas y columnas a la vez.',
        contenido:
          'display:grid, columnas con fr y repeat, y el hueco entre celdas. Cuándo Grid y cuándo Flexbox: uno para la estructura de la página, el otro para alinear cosas dentro. Ejercicio: una galería de imágenes en rejilla.',
        conceptosClave: ['grid', 'fr', 'columnas', 'rejilla'],
      },
      {
        numeroClase: 3,
        nombre: 'Que se vea bien en el celular',
        objetivo: 'Hacer que la página se adapte al tamaño de la pantalla.',
        contenido:
          'La etiqueta viewport —sin ella nada de esto funciona— y las media queries. Probamos la página en el modo responsive de las DevTools y la abrimos en el celular de verdad. Dato que convence: la mayoría de quien visite su página lo hará desde el teléfono.',
        conceptosClave: ['responsive', 'media query', 'viewport'],
      },
      {
        numeroClase: 4,
        nombre: 'Publicamos: tu página en internet',
        objetivo: 'Conseguir una dirección propia que cualquiera pueda abrir.',
        contenido:
          'Subimos la página a GitHub Pages o Netlify y obtenemos un enlace público. Qué significa que ahora esté "en internet" y no solo en su computador. Cada estudiante le manda el enlace a su familia en clase. Entrega del módulo: una página real, publicada y adaptada al celular.',
        conceptosClave: ['publicar', 'GitHub Pages', 'enlace público', 'hosting'],
      },
    ],
  },
  {
    numero: 5,
    nombre: 'JavaScript: las bases',
    objetivo: 'Dar los primeros pasos en el lenguaje que hace pensar a la página.',
    descripcion: 'Variables, decisiones, repeticiones y funciones.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Nuestro primer script',
        objetivo: 'Escribir JavaScript y ver su resultado.',
        contenido:
          'Enlazamos un archivo .js y escribimos console.log. La consola de las DevTools como cuaderno de pruebas. Provocamos un error a propósito y aprendemos que el mensaje rojo dice la línea exacta: leerlo en vez de asustarse.',
        conceptosClave: ['JavaScript', 'console.log', 'consola', 'error'],
      },
      {
        numeroClase: 2,
        nombre: 'Variables y datos',
        objetivo: 'Guardar información y operar con ella.',
        contenido:
          'let y const, y por qué se usa const salvo que haga falta cambiar el valor. Números, textos y booleanos. Operaciones, y la trampa clásica de sumar un número con un texto. Ejercicio: una calculadora de edad en la consola.',
        conceptosClave: ['let', 'const', 'tipo de dato', 'operador'],
      },
      {
        numeroClase: 3,
        nombre: 'Decisiones',
        objetivo: 'Hacer que el programa elija según la situación.',
        contenido:
          'if, else if y else. Comparaciones, y la diferencia entre asignar con = y comparar con ===. Condiciones combinadas con && y ||. Ejercicio: un programa que decide qué ponerse según la temperatura.',
        conceptosClave: ['if', 'comparación', '===', 'condición'],
      },
      {
        numeroClase: 4,
        nombre: 'Repetir y funciones',
        objetivo: 'Evitar escribir veinte veces lo mismo.',
        contenido:
          'El bucle for, y las funciones como cajas con nombre que reciben algo y devuelven algo. Parámetros y return explicados con la máquina de jugos: entra fruta, sale jugo. Reto: una función que dibuje una tabla de multiplicar en la consola.',
        conceptosClave: ['for', 'función', 'parámetro', 'return'],
      },
    ],
  },
  {
    numero: 6,
    nombre: 'La página responde',
    objetivo: 'Cambiar la página desde el código y reaccionar a lo que hace el visitante.',
    descripcion: 'El DOM, los eventos y la primera página interactiva.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Encontrar elementos del HTML',
        objetivo: 'Alcanzar desde JavaScript lo que está escrito en la página.',
        contenido:
          'querySelector y querySelectorAll, usando los mismos selectores que ya conocen de CSS: ahí se ve para qué servía aprenderlos bien. Guardamos elementos en variables. Error inevitable y necesario: buscar un elemento que aún no existe y recibir null.',
        conceptosClave: ['DOM', 'querySelector', 'null'],
      },
      {
        numeroClase: 2,
        nombre: 'Cambiar la página desde el código',
        objetivo: 'Modificar el contenido y el aspecto sin tocar el HTML.',
        contenido:
          'textContent para el texto, classList para añadir y quitar clases, y style para casos puntuales. Por qué conviene cambiar clases en lugar de estilos sueltos. Ejercicio: un botón que cambia el texto y el color de un título.',
        conceptosClave: ['textContent', 'classList', 'modificar el DOM'],
      },
      {
        numeroClase: 3,
        nombre: 'Eventos: clics y teclas',
        objetivo: 'Hacer que algo ocurra cuando el visitante actúa.',
        contenido:
          'addEventListener con click, y después teclado y envío de formulario. La idea de fondo: el código no corre de arriba abajo, se queda esperando. Ejercicio: un botón que cuenta cuántas veces lo han pulsado.',
        conceptosClave: ['evento', 'addEventListener', 'click', 'escuchar'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: una página que reacciona',
        objetivo: 'Juntar DOM y eventos en algo que se pueda enseñar.',
        contenido:
          'Cada estudiante elige: un juego de adivinar el número, un cuestionario de preguntas o una ruleta de decisiones. Se construye entero en clase y se sube al enlace que ya tienen publicado. Primera versión interactiva de su sitio.',
        conceptosClave: ['proyecto', 'interactividad', 'publicar cambios'],
      },
    ],
  },
  {
    numero: 7,
    nombre: 'Listas, datos y memoria',
    objetivo: 'Manejar muchos datos a la vez y que la página los recuerde.',
    descripcion: 'Arrays, objetos, dibujar listas y guardar en el navegador.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Listas de datos',
        objetivo: 'Guardar varias cosas en una sola variable.',
        contenido:
          'Arrays: crear, leer por posición, añadir y quitar. Recorrerlos con forEach. La posición cero y por qué el primero es el 0, que confunde a todo el mundo una vez y luego nunca más. Ejercicio: la lista de canciones favoritas.',
        conceptosClave: ['array', 'índice', 'forEach', 'push'],
      },
      {
        numeroClase: 2,
        nombre: 'Objetos',
        objetivo: 'Agrupar datos que van juntos.',
        contenido:
          'Un objeto con propiedades: nombre, edad, foto. Arrays de objetos, que es como están los datos en el mundo real. Acceder con punto. Ejercicio: la lista de personajes de su serie favorita, con tres datos cada uno.',
        conceptosClave: ['objeto', 'propiedad', 'array de objetos'],
      },
      {
        numeroClase: 3,
        nombre: 'Dibujar una lista en la página',
        objetivo: 'Generar HTML a partir de los datos, en vez de escribirlo a mano.',
        contenido:
          'Recorremos un array y creamos un elemento por cada dato. Plantillas de texto con acentos graves. El cambio de mentalidad del módulo: la página deja de ser fija y pasa a dibujarse desde los datos; cambiar el array cambia la pantalla.',
        conceptosClave: ['plantilla', 'generar HTML', 'datos y vista'],
      },
      {
        numeroClase: 4,
        nombre: 'Que no se pierda al recargar',
        objetivo: 'Conservar la información entre visitas.',
        contenido:
          'localStorage para guardar y leer. Comprobamos primero el problema: añades cosas, recargas y desaparecen. JSON para guardar listas enteras. Proyecto: una lista de tareas que sobrevive a cerrar el navegador.',
        conceptosClave: ['localStorage', 'JSON', 'persistencia'],
      },
    ],
  },
  {
    numero: 8,
    nombre: 'Formularios y datos de fuera',
    objetivo: 'Recoger lo que escribe el visitante y traer información de internet.',
    descripcion: 'Formularios, validación y consumo de una API real.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Formularios',
        objetivo: 'Pedirle datos al visitante.',
        contenido:
          'Campos de texto, correo, número, desplegables y botones. La etiqueta label y por qué un campo sin etiqueta es un problema real para quien usa lector de pantalla. Leemos los valores desde JavaScript al enviar.',
        conceptosClave: ['form', 'input', 'label', 'submit'],
      },
      {
        numeroClase: 2,
        nombre: 'Validar lo que escribe la gente',
        objetivo: 'Avisar de los errores antes de que causen problemas.',
        contenido:
          'Validación del propio navegador con required y type, y validación propia con JavaScript. Mensajes que ayudan en vez de regañar: "Escribe tu correo" en lugar de "Error en el campo 3". Ejercicio: un formulario de contacto que revisa lo que recibe.',
        conceptosClave: ['required', 'validar', 'mensaje de error'],
      },
      {
        numeroClase: 3,
        nombre: 'Traer datos de internet',
        objetivo: 'Pedirle información a otro servicio y mostrarla.',
        contenido:
          'Qué es una API, con la comparación del mesero: tú pides, él va a la cocina y vuelve. fetch, la espera con async y await, y leer la respuesta en JSON. Usamos una API pública y gratuita, sin registro.',
        conceptosClave: ['API', 'fetch', 'async', 'JSON'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: una app que consulta datos',
        objetivo: 'Montar algo útil con datos que no son tuyos.',
        contenido:
          'A elegir: el clima de tu ciudad, un buscador de películas o fichas de Pokémon. Se maneja también el caso feo: qué mostrar mientras carga y qué hacer si falla la conexión. Una app que no avisa de que está cargando parece rota.',
        conceptosClave: ['proyecto', 'estado de carga', 'manejo de errores'],
      },
    ],
  },
  {
    numero: 9,
    nombre: 'Que se vea profesional',
    objetivo: 'Subir el acabado de bueno a que parezca hecho por alguien que sabe.',
    descripcion: 'Animaciones, variables CSS, modo oscuro y accesibilidad.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Transiciones y animaciones',
        objetivo: 'Que los cambios se sientan suaves en vez de dar saltos.',
        contenido:
          'transition en botones y enlaces, transform para mover y escalar, y keyframes para animaciones propias. La regla que se repite todo el módulo: si la animación se nota, sobra. Se compara la misma página con y sin ellas.',
        conceptosClave: ['transition', 'transform', 'keyframes'],
      },
      {
        numeroClase: 2,
        nombre: 'Variables CSS y modo oscuro',
        objetivo: 'Cambiar toda la paleta tocando un solo sitio.',
        contenido:
          'Definimos los colores como variables y los usamos en toda la hoja. Después añadimos modo oscuro redefiniendo solo esas variables, y respetamos lo que el visitante tenga puesto en su sistema. Un botón para alternarlo que recuerda la elección.',
        conceptosClave: ['variables CSS', 'modo oscuro', 'prefers-color-scheme'],
      },
      {
        numeroClase: 3,
        nombre: 'Que la pueda usar cualquiera',
        objetivo: 'Hacer la página utilizable para quien no ve o no usa ratón.',
        contenido:
          'Recorremos la propia página solo con el teclado y descubrimos qué no se alcanza. Contraste, textos alternativos, foco visible y orden lógico. Se prueba con el lector de pantalla del sistema: la clase que más cambia la forma de programar de todo el curso.',
        conceptosClave: ['accesibilidad', 'teclado', 'foco', 'contraste'],
      },
      {
        numeroClase: 4,
        nombre: 'Detalles que marcan la diferencia',
        objetivo: 'Rematar lo que distingue una página de aficionado de una buena.',
        contenido:
          'Icono de la pestaña, título y descripción, la imagen que sale al compartir por WhatsApp, y una página de error propia. Se comparte el enlace en un grupo para ver la tarjeta de vista previa: ahí se entiende de golpe para qué sirve esto.',
        conceptosClave: ['favicon', 'meta', 'vista previa', 'página 404'],
      },
    ],
  },
  {
    numero: 10,
    nombre: 'Listo para enseñar',
    objetivo: 'Dejar el sitio rápido, encontrable y probado por otros.',
    descripcion: 'Rendimiento, buscadores, pruebas con usuarios y dominio propio.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Que cargue rápido',
        objetivo: 'Encontrar qué está haciendo lenta la página.',
        contenido:
          'Medimos con Lighthouse y leemos el informe. La causa número uno en páginas de principiante: imágenes enormes sin redimensionar. Las comprimimos y volvemos a medir para ver el número subir. Carga diferida de imágenes.',
        conceptosClave: ['Lighthouse', 'peso de imágenes', 'rendimiento'],
      },
      {
        numeroClase: 2,
        nombre: 'Que Google la encuentre',
        objetivo: 'Entender cómo un buscador lee una página.',
        contenido:
          'Título, descripción y encabezados bien usados; aquí se cobra lo aprendido sobre semántica en el módulo 2. Qué es y para qué sirve un sitemap. Honestidad sobre el tema: aparecer el primero no se consigue con trucos.',
        conceptosClave: ['SEO', 'meta descripción', 'encabezados'],
      },
      {
        numeroClase: 3,
        nombre: 'Probarlo con otros',
        objetivo: 'Descubrir lo que solo se ve cuando navega alguien de fuera.',
        contenido:
          'Cada estudiante usa el sitio de otro sin explicaciones, mientras el autor mira callado y toma notas. Es la clase más incómoda y la más útil: casi siempre aparece que no se entiende dónde hay que hacer clic. Se corrige lo que salió.',
        conceptosClave: ['prueba de usuario', 'observar', 'iterar'],
      },
      {
        numeroClase: 4,
        nombre: 'Dominio propio',
        objetivo: 'Pasar de una dirección prestada a una que sea suya.',
        contenido:
          'Qué es un dominio, cuánto cuesta y cómo se conecta con la página ya publicada. Se explica el DNS sin tecnicismos: la agenda de contactos de internet. Quien no quiera comprar uno se queda con el enlace gratuito, que funciona igual.',
        conceptosClave: ['dominio', 'DNS', 'hosting'],
      },
    ],
  },
  {
    numero: 11,
    nombre: 'Proyecto final',
    objetivo: 'Diseñar, construir y presentar un sitio propio de principio a fin.',
    descripcion: 'Un proyecto decidido por el estudiante, con entrega y presentación pública.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'La idea y el alcance',
        objetivo: 'Elegir un proyecto que de verdad quepa en cuatro clases.',
        contenido:
          'Cada estudiante propone su sitio y lo escribe en una ficha: para quién es, qué tiene que poder hacer y qué NO va a tener. El trabajo del profesor es recortar: la causa número uno de proyectos finales sin terminar es un alcance imposible. Boceto en papel antes de escribir código.',
        conceptosClave: ['alcance', 'boceto', 'planificación'],
      },
      {
        numeroClase: 2,
        nombre: 'Construimos la estructura',
        objetivo: 'Levantar el HTML y la maqueta completos.',
        contenido:
          'Todo el contenido y la maquetación, sin interactividad todavía y con los colores provisionales. Al final de la clase se puede navegar por el sitio entero aunque no haga nada. Se publica ya, aunque esté a medias: publicar pronto evita sorpresas el último día.',
        conceptosClave: ['maqueta', 'estructura', 'publicar pronto'],
      },
      {
        numeroClase: 3,
        nombre: 'Interactividad y pulido',
        objetivo: 'Añadir el JavaScript y rematar el aspecto.',
        contenido:
          'La funcionalidad propia del proyecto, los estilos definitivos y el repaso de accesibilidad y velocidad. Lista de pendientes ordenada por lo que más se nota. Se reserva la última media hora para comprobar el sitio en un celular de verdad.',
        conceptosClave: ['prioridades', 'pulido', 'prueba en móvil'],
      },
      {
        numeroClase: 4,
        nombre: 'Presentación final',
        objetivo: 'Presentar el sitio terminado y verlo en manos de otros.',
        contenido:
          'Sesión abierta a las familias. Cada estudiante presenta su sitio en dos minutos —qué quiso hacer, qué le costó, qué aprendió— y comparte el enlace para que lo abran ahí mismo desde sus celulares. Se cierra el curso con un trabajo público del que presumir.',
        conceptosClave: ['presentar', 'portafolio', 'cierre'],
      },
    ],
  },
];

export default { curso, modulos };
