/**
 * Diseno digital con Figma: 11 modulos x 4 clases = 44 clases de 1 hora, una
 * por semana (~11 meses). Mismo formato que el resto de cursos.
 *
 * **De donde salen las decisiones de cobertura.** Se reviso la oferta que ya
 * existe para esta edad para no quedar por debajo de lo que una familia espera
 * cuando pregunta por "diseno digital": herramientas gratuitas de navegador,
 * del logotipo a la identidad completa, redes, interfaz, impresion, y un
 * portafolio al final. El temario, la estructura y los textos de aqui son
 * propios; lo que se tomo de fuera es la expectativa del mercado, no el
 * material de nadie.
 *
 * **La espina dorsal: una marca propia.** En el modulo 1 cada estudiante
 * inventa la suya —un estudio de videojuegos, un canal, una marca de ropa, una
 * cafeteria— y TODO lo que disena despues es para ella. Sin esa espina, un
 * curso que toca grafico, interfaz e imagen es un muestrario: cuarenta y cuatro
 * horas divididas en tres no alcanzan para dominar nada. Con ella, es como
 * trabaja un estudio de verdad.
 *
 * **Figma y Photopea, las dos gratis y en el navegador.** Ningun estudiante
 * queda fuera por no tener licencia de Adobe ni un computador potente, al
 * contrario que en Unity o Blender. Es la misma ventaja del curso de web.
 */

export const curso = {
  nombre: 'Diseño digital con Figma',
  descripcion:
    'Diseño gráfico y digital con Figma y Photopea, dos herramientas profesionales gratuitas que funcionan en el navegador: 11 módulos de 4 clases, una clase semanal de una hora. Cada estudiante inventa su propia marca en la primera clase y diseña todo para ella —logotipo, identidad, redes sociales, página web e impresos— hasta terminar con un portafolio propio que puede enseñar. No necesita un computador potente ni comprar programas.',
  duracionMeses: 11,
  edadSugerida: '13 a 17 años',
  orden: 7,
};

export const modulos = [
  {
    numero: 1,
    nombre: 'Qué hace un diseñador',
    objetivo: 'Aprender a mirar el diseño con criterio y elegir la marca que acompañará todo el curso.',
    descripcion: 'Qué es diseñar, cómo se recibe un encargo y cuál será tu proyecto.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'El diseño está en todas partes',
        objetivo: 'Darse cuenta de que todo lo que nos rodea lo decidió alguien.',
        contenido:
          'Salimos a mirar: el empaque de unas papas, la señal de un baño, el ícono de una aplicación. Alguien eligió ese color, ese tipo de letra y ese tamaño, y lo hizo por una razón. Diferencia entre diseñar y decorar: lo primero resuelve un problema, lo segundo adorna.',
        conceptosClave: ['diseño', 'intención', 'función', 'mirada crítica'],
      },
      {
        numeroClase: 2,
        nombre: 'Lo bueno, lo malo y por qué',
        objetivo: 'Argumentar por qué un diseño funciona en vez de decir si gusta.',
        contenido:
          'Comparamos parejas de diseños reales —dos afiches, dos aplicaciones, dos empaques— y se explica cuál comunica mejor y por qué. Se prohíbe la palabra "feo": hay que decir qué falla. Aquí se aprende el vocabulario que se usará para criticar los trabajos del grupo todo el curso.',
        conceptosClave: ['crítica', 'legibilidad', 'jerarquía', 'argumentar'],
      },
      {
        numeroClase: 3,
        nombre: 'El encargo',
        objetivo: 'Entender que un diseñador trabaja para alguien, no para sí mismo.',
        contenido:
          'Qué es un encargo y qué preguntas hay que hacer antes de abrir ningún programa: para quién es, qué tiene que lograr, dónde se va a ver. El profesor hace de cliente difícil y los estudiantes le sacan la información. Primera lección incómoda: un diseño precioso que no cumple el encargo está mal.',
        conceptosClave: ['encargo', 'público', 'objetivo', 'preguntar'],
      },
      {
        numeroClase: 4,
        nombre: 'Tu marca',
        objetivo: 'Elegir el proyecto que atraviesa los once módulos.',
        contenido:
          'Cada estudiante inventa una marca: un estudio de videojuegos, un canal, una marca de ropa, una cafetería, una banda. Escribe en una ficha a quién se dirige, qué vende y con qué personalidad habla. Esa ficha gobierna todas las decisiones del curso: desde hoy, nada se diseña "porque se ve bonito".',
        conceptosClave: ['marca', 'público objetivo', 'personalidad', 'proyecto'],
      },
    ],
  },
  {
    numero: 2,
    nombre: 'Color',
    objetivo: 'Elegir colores con criterio y no por gusto.',
    descripcion: 'Cómo funciona el color, cómo se combina y qué transmite.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Cómo funciona el color',
        objetivo: 'Manejar los tres mandos con los que se describe cualquier color.',
        contenido:
          'Tono, saturación y brillo, probados moviendo cada uno por separado. Por qué en pantalla se mezcla con luz y en papel con tinta, y qué sorpresas da eso al imprimir. El código hexadecimal, que es como se pasan los colores entre programas y personas.',
        conceptosClave: ['tono', 'saturación', 'brillo', 'hexadecimal'],
      },
      {
        numeroClase: 2,
        nombre: 'Combinaciones que funcionan',
        objetivo: 'Construir una paleta que no pelee consigo misma.',
        contenido:
          'Paletas por contraste, por cercanía y en una sola familia. La proporción que ordena casi todo: un color manda, otro acompaña y un tercero acentúa, y no al revés. Ejercicio: tres paletas distintas para una misma pieza y se compara el efecto.',
        conceptosClave: ['paleta', 'contraste', 'proporción', 'acento'],
      },
      {
        numeroClase: 3,
        nombre: 'Lo que el color dice sin hablar',
        objetivo: 'Elegir el color según lo que debe transmitir, no según el favorito.',
        contenido:
          'Por qué los bancos usan azul, los descuentos rojo y lo ecológico verde, y en qué casos esas reglas se rompen a propósito. Se analizan marcas conocidas del país. Ejercicio: la misma pieza teñida de cuatro maneras y los compañeros adivinan de qué negocio es.',
        conceptosClave: ['psicología del color', 'sector', 'expectativa'],
      },
      {
        numeroClase: 4,
        nombre: 'La paleta de tu marca',
        objetivo: 'Fijar los colores definitivos del proyecto.',
        contenido:
          'Cada estudiante elige la paleta de su marca y la justifica delante del grupo con la ficha del módulo 1 en la mano. Se comprueba el contraste del texto sobre cada color: una paleta preciosa en la que no se lee nada no sirve. Queda escrita para el resto del curso.',
        conceptosClave: ['paleta propia', 'justificar', 'contraste de texto'],
      },
    ],
  },
  {
    numero: 3,
    nombre: 'Tipografía',
    objetivo: 'Entender que la letra también habla, y elegirla en consecuencia.',
    descripcion: 'Familias, combinaciones, jerarquía y la letra de tu marca.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Las letras tienen carácter',
        objetivo: 'Distinguir las grandes familias y lo que sugiere cada una.',
        contenido:
          'Con y sin remates, de caja, manuscritas y de máquina. Se escribe la misma palabra en seis tipografías y se ve cómo cambia su significado sin tocar una letra. Dónde encontrar tipografías gratuitas y legales, y por qué eso importa si la marca llegara a venderse.',
        conceptosClave: ['tipografía', 'familia', 'carácter', 'licencia'],
      },
      {
        numeroClase: 2,
        nombre: 'Que se lea',
        objetivo: 'Ajustar el texto para que la lectura sea cómoda.',
        contenido:
          'Tamaño, interlineado, espacio entre letras y ancho de la línea. La regla práctica: una línea demasiado larga cansa y una demasiado corta corta el ritmo. Se corrige un texto maltratado hasta dejarlo cómodo, y se compara el antes y el después.',
        conceptosClave: ['interlineado', 'ancho de línea', 'legibilidad'],
      },
      {
        numeroClase: 3,
        nombre: 'Jerarquía',
        objetivo: 'Guiar la mirada por la pieza en el orden correcto.',
        contenido:
          'Tamaño, peso, color y espacio como herramientas para decir qué se lee primero. Se prueba el truco de entrecerrar los ojos: lo que sigue destacando borroso es lo que de verdad manda. Ejercicio: un afiche con seis datos, ordenados por importancia.',
        conceptosClave: ['jerarquía', 'peso', 'espacio', 'orden de lectura'],
      },
      {
        numeroClase: 4,
        nombre: 'La tipografía de tu marca',
        objetivo: 'Cerrar la pareja de tipografías del proyecto.',
        contenido:
          'Una para títulos y otra para textos, elegidas para que se lleven bien sin confundirse. Se prueban sobre la paleta del módulo 2. Con color y letra decididos, la marca ya tiene voz aunque todavía no tenga logotipo.',
        conceptosClave: ['pareja tipográfica', 'coherencia', 'voz de marca'],
      },
    ],
  },
  {
    numero: 4,
    nombre: 'Figma',
    objetivo: 'Manejar con soltura la herramienta donde se hará casi todo el curso.',
    descripcion: 'Formas, vectores, organización y trabajo ordenado.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'El tablero de trabajo',
        objetivo: 'Orientarse en Figma y crear el archivo del proyecto.',
        contenido:
          'Lienzo infinito, marcos, capas y paneles. Crear, mover, alinear y distribuir. Se montan los primeros marcos con la paleta y las tipografías ya elegidas. Se nombran las capas desde el primer día: un archivo de treinta capas llamadas "Rectángulo 12" es inservible en una semana.',
        conceptosClave: ['Figma', 'marco', 'capa', 'alinear'],
      },
      {
        numeroClase: 2,
        nombre: 'Dibujar con vectores',
        objetivo: 'Construir formas propias que se pueden agrandar sin perder calidad.',
        contenido:
          'La pluma, los nodos y las curvas. Operaciones de unir, restar e intersecar, que es como se construyen casi todos los íconos. Qué es un vector frente a una imagen de puntos, y por qué un logotipo tiene que ser vector. Reto: cinco íconos sencillos a partir de figuras básicas.',
        conceptosClave: ['vector', 'nodo', 'operaciones booleanas', 'ícono'],
      },
      {
        numeroClase: 3,
        nombre: 'Componentes y estilos',
        objetivo: 'Hacer una vez y reutilizar en todas partes.',
        contenido:
          'Guardar colores y tipografías como estilos, y convertir elementos en componentes. Cambiar el original y ver cambiar todas las copias. Es el mismo principio que las clases en el curso de páginas web: un cambio, un sitio.',
        conceptosClave: ['componente', 'estilo', 'reutilizar', 'maestro y copia'],
      },
      {
        numeroClase: 4,
        nombre: 'Trabajar como un equipo',
        objetivo: 'Organizar el archivo para que otro lo entienda.',
        contenido:
          'Páginas dentro del archivo, comentarios y compartir por enlace. Se intercambian archivos entre compañeros y cada uno deja dos comentarios en el del otro. Un archivo ordenado no es manía: es lo que permite que alguien más trabaje contigo.',
        conceptosClave: ['organización', 'comentarios', 'compartir', 'trabajo en equipo'],
      },
    ],
  },
  {
    numero: 5,
    nombre: 'Imagen y fotomontaje',
    objetivo: 'Trabajar con fotografías e imágenes de puntos sin estropearlas.',
    descripcion: 'Photopea: recortes, ajustes, capas y composición.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Photopea y las imágenes de puntos',
        objetivo: 'Entender en qué se diferencia una foto de un vector.',
        contenido:
          'Abrimos Photopea, que es gratuito y funciona en el navegador. Píxeles, resolución y qué pasa al agrandar una foto pequeña. Formatos: cuándo JPG, cuándo PNG y para qué sirve el fondo transparente. Dónde conseguir imágenes libres de derechos.',
        conceptosClave: ['píxel', 'resolución', 'PNG', 'derechos de imagen'],
      },
      {
        numeroClase: 2,
        nombre: 'Recortar y seleccionar',
        objetivo: 'Separar un elemento de su fondo con limpieza.',
        contenido:
          'Selecciones rápidas, a mano alzada y por color, y el repaso fino de los bordes. Se recorta un objeto difícil —pelo, vidrio, plantas— que es donde se nota quién tuvo paciencia. Máscaras en lugar de borrar, para poder volver atrás.',
        conceptosClave: ['selección', 'máscara', 'borde', 'no destructivo'],
      },
      {
        numeroClase: 3,
        nombre: 'Ajustes y color',
        objetivo: 'Corregir una foto y darle un tratamiento propio.',
        contenido:
          'Brillo, contraste, niveles y saturación. Darle a varias fotos distintas un mismo tratamiento para que parezcan de la misma familia: eso es lo que hace que un perfil de redes se vea coherente. Capas de ajuste, que se pueden modificar siempre.',
        conceptosClave: ['niveles', 'capa de ajuste', 'tratamiento', 'coherencia'],
      },
      {
        numeroClase: 4,
        nombre: 'Fotomontaje',
        objetivo: 'Combinar varias imágenes en una escena creíble.',
        contenido:
          'Juntar elementos de distintas fotos cuidando luz, sombra y perspectiva, que es lo que delata un montaje malo. Modos de fusión en su versión útil. Proyecto: una imagen de campaña para la marca propia.',
        conceptosClave: ['fotomontaje', 'sombra', 'perspectiva', 'fusión'],
      },
    ],
  },
  {
    numero: 6,
    nombre: 'El logotipo',
    objetivo: 'Diseñar el logotipo de la marca propia, de los bocetos a los archivos finales.',
    descripcion: 'Proceso completo de diseño de marca, como se hace de verdad.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Qué hace bueno a un logotipo',
        objetivo: 'Conocer las condiciones que debe cumplir antes de dibujar nada.',
        contenido:
          'Simple, memorable, que funcione en un centímetro y en una valla, y que sobreviva en blanco y negro. Se examinan logotipos muy conocidos y se descubre cuánto se les quitó. Se ve también el camino contrario: logotipos recargados que no se reconocen de lejos.',
        conceptosClave: ['síntesis', 'memorable', 'escalable', 'versatilidad'],
      },
      {
        numeroClase: 2,
        nombre: 'Bocetos en papel',
        objetivo: 'Generar muchas ideas antes de enamorarse de la primera.',
        contenido:
          'Treinta bocetos a lápiz en veinte minutos, a propósito feos y rápidos. La regla del módulo: la primera idea es la más obvia y por eso suele ser la de todos. Se eligen tres para llevar al computador, y se explica por qué esas tres.',
        conceptosClave: ['boceto', 'cantidad antes que calidad', 'selección'],
      },
      {
        numeroClase: 3,
        nombre: 'Del papel al vector',
        objetivo: 'Construir el logotipo limpio en Figma.',
        contenido:
          'Se vectoriza el boceto elegido cuidando proporciones, grosores y espacios internos. Alineación óptica, que no siempre coincide con la matemática: a veces hay que mover un elemento para que se vea centrado. Versión con nombre y versión solo símbolo.',
        conceptosClave: ['vectorizar', 'proporción', 'alineación óptica', 'versiones'],
      },
      {
        numeroClase: 4,
        nombre: 'Las pruebas que debe pasar',
        objetivo: 'Comprobar que el logotipo aguanta el mundo real.',
        contenido:
          'Se prueba muy pequeño, en blanco y negro, sobre fondo oscuro, sobre una foto y volteado. Lo que falle se corrige. Entrega del módulo: el logotipo terminado, exportado en varios formatos y presentado sobre fondos distintos.',
        conceptosClave: ['pruebas', 'blanco y negro', 'exportar', 'entrega'],
      },
    ],
  },
  {
    numero: 7,
    nombre: 'La identidad completa',
    objetivo: 'Convertir un logotipo en un sistema que cualquiera pueda aplicar.',
    descripcion: 'Normas de uso, elementos gráficos y el manual de la marca.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Un logotipo no es una marca',
        objetivo: 'Entender qué más hace falta para que una marca se reconozca.',
        contenido:
          'Colores, tipografías, formas, íconos, fotografía y tono: se puede reconocer una marca conocida sin ver su logotipo, y se comprueba tapándolo en varios anuncios. Se inventaría qué tiene ya la marca propia y qué le falta.',
        conceptosClave: ['sistema', 'identidad', 'reconocimiento'],
      },
      {
        numeroClase: 2,
        nombre: 'Normas de uso',
        objetivo: 'Decidir cómo se puede y cómo no se puede usar el logotipo.',
        contenido:
          'Área de respeto, tamaño mínimo, versiones permitidas y los usos prohibidos —estirarlo, cambiarle el color, ponerle sombra. Se dibujan los ejemplos de lo que no se debe hacer, que son los que de verdad se consultan después.',
        conceptosClave: ['área de respeto', 'tamaño mínimo', 'usos indebidos'],
      },
      {
        numeroClase: 3,
        nombre: 'Elementos de apoyo',
        objetivo: 'Crear las piezas que acompañan al logotipo en todas partes.',
        contenido:
          'Un patrón, un conjunto de íconos propios y un estilo de fotografía definidos a partir de la paleta y la letra ya elegidas. Son los que permiten hacer veinte piezas distintas y que todas parezcan de la misma marca.',
        conceptosClave: ['patrón', 'set de íconos', 'estilo visual'],
      },
      {
        numeroClase: 4,
        nombre: 'El manual de marca',
        objetivo: 'Reunirlo todo en un documento que otro pueda seguir.',
        contenido:
          'Se arma el manual en Figma: logotipo y versiones, colores con sus códigos, tipografías, elementos de apoyo y ejemplos de uso. La prueba de fuego: se le entrega a un compañero y tiene que diseñar una pieza de tu marca sin preguntarte nada.',
        conceptosClave: ['manual de marca', 'documentar', 'consistencia'],
      },
    ],
  },
  {
    numero: 8,
    nombre: 'Redes sociales',
    objetivo: 'Llevar la marca a donde de verdad la va a ver la gente.',
    descripcion: 'Formatos, plantillas, publicaciones y perfil completo.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Cada red tiene su medida',
        objetivo: 'Conocer los formatos y diseñar para cada uno.',
        contenido:
          'Cuadrado, vertical y horizontal; foto de perfil, portada e historia. Qué se recorta y qué queda tapado por los botones de la aplicación. Se monta en Figma un tablero con todos los marcos que la marca va a necesitar.',
        conceptosClave: ['formato', 'proporción', 'zona segura'],
      },
      {
        numeroClase: 2,
        nombre: 'Que se entienda en un segundo',
        objetivo: 'Diseñar para alguien que pasa de largo.',
        contenido:
          'Una idea por pieza, texto corto y contraste alto. Se mira cada diseño durante un segundo, se tapa y se pregunta qué recuerdan los compañeros: lo que no sobrevive a esa prueba, sobra. El tamaño real importa, así que todo se revisa en el celular.',
        conceptosClave: ['mensaje único', 'contraste', 'prueba del segundo'],
      },
      {
        numeroClase: 3,
        nombre: 'Plantillas',
        objetivo: 'Preparar piezas que se puedan rehacer en dos minutos.',
        contenido:
          'Con componentes y estilos se arman plantillas reutilizables: anuncio, cita, producto y novedad. Es lo que hace sostenible publicar cada semana. Se cambia el contenido de una plantilla delante del grupo y se cronometra.',
        conceptosClave: ['plantilla', 'componente', 'productividad'],
      },
      {
        numeroClase: 4,
        nombre: 'El perfil completo',
        objetivo: 'Entregar el perfil de la marca listo para publicar.',
        contenido:
          'Foto de perfil, portada, nueve publicaciones que se vean bien juntas en la cuadrícula y tres historias. Se mira la cuadrícula completa: las piezas pueden ser buenas por separado y el conjunto verse desordenado.',
        conceptosClave: ['cuadrícula', 'conjunto', 'coherencia', 'entrega'],
      },
    ],
  },
  {
    numero: 9,
    nombre: 'Interfaz y web',
    objetivo: 'Diseñar pantallas que la gente sepa usar.',
    descripcion: 'Estructura, componentes de interfaz, prototipo y accesibilidad.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Primero la estructura',
        objetivo: 'Planear una pantalla antes de ponerle colores.',
        contenido:
          'Bocetos en gris: qué va arriba, qué es lo más importante y qué puede esperar. Rejillas y márgenes. Se diseña la página de inicio de la marca a este nivel, sin un solo color. Cuesta y es exactamente el punto: si funciona en gris, funcionará con color.',
        conceptosClave: ['estructura', 'rejilla', 'boceto gris', 'prioridad'],
      },
      {
        numeroClase: 2,
        nombre: 'Botones, campos y menús',
        objetivo: 'Diseñar las piezas con las que la gente interactúa.',
        contenido:
          'Un botón no tiene un solo aspecto: normal, encima, pulsado y desactivado. Campos de formulario con su etiqueta y su mensaje de error. Se construyen como componentes reutilizables. Por qué un botón que no parece botón no se pulsa.',
        conceptosClave: ['estados', 'botón', 'formulario', 'componente'],
      },
      {
        numeroClase: 3,
        nombre: 'Que se pueda usar',
        objetivo: 'Diseñar pensando también en quien no ve bien o usa el teléfono al sol.',
        contenido:
          'Contraste suficiente, tamaños de texto, áreas de toque grandes y no depender solo del color para dar información. Se revisa el propio diseño con un medidor de contraste y se corrige. Para quien venga del curso de páginas web, enlaza directo con lo que ya vio.',
        conceptosClave: ['accesibilidad', 'contraste', 'área de toque'],
      },
      {
        numeroClase: 4,
        nombre: 'El prototipo',
        objetivo: 'Hacer que las pantallas se puedan navegar antes de programarlas.',
        contenido:
          'Se enlazan las pantallas en Figma y se abre en el celular: parece una aplicación de verdad y no hay una línea de código. Se le da a un compañero sin instrucciones y se mira dónde se pierde. Entrega: la web o la app de la marca, navegable.',
        conceptosClave: ['prototipo', 'flujo', 'prueba de usuario'],
      },
    ],
  },
  {
    numero: 10,
    nombre: 'Lo impreso',
    objetivo: 'Diseñar para el papel, que tiene reglas propias.',
    descripcion: 'Afiches, papelería, productos y presentación realista.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'El papel no es la pantalla',
        objetivo: 'Preparar un archivo que no dé sorpresas en la imprenta.',
        contenido:
          'Medidas reales, márgenes, sangrado y resolución. Por qué un color brillante en pantalla sale apagado impreso. Se prepara un archivo correcto y se imprime en la impresora del salón para verlo en la mano: la lección entra por los dedos.',
        conceptosClave: ['sangrado', 'márgenes', 'resolución de impresión', 'CMYK'],
      },
      {
        numeroClase: 2,
        nombre: 'El afiche',
        objetivo: 'Comunicar a distancia y de un vistazo.',
        contenido:
          'Un afiche se lee a tres metros y en dos segundos. Jerarquía llevada al extremo, imagen potente y poco texto. Se cuelgan todos en la pared y se miran desde el fondo del salón: el que no se entiende desde allá, no sirve.',
        conceptosClave: ['afiche', 'distancia de lectura', 'impacto'],
      },
      {
        numeroClase: 3,
        nombre: 'Papelería y producto',
        objetivo: 'Llevar la marca a objetos físicos.',
        contenido:
          'Tarjeta de presentación, camiseta, bolsa, sticker o empaque, según le convenga a cada marca. Las limitaciones reales: una camiseta no admite degradados finos, un sticker tiene que leerse a cinco centímetros.',
        conceptosClave: ['papelería', 'producto', 'limitaciones del soporte'],
      },
      {
        numeroClase: 4,
        nombre: 'Presentar con maquetas',
        objetivo: 'Enseñar el trabajo como si ya existiera.',
        contenido:
          'Se montan los diseños sobre fotografías de objetos reales —una camiseta puesta, una tarjeta sobre una mesa, un afiche en una pared. El mismo diseño presentado en plano y sobre una maqueta: lo segundo se entiende y se recuerda mucho mejor.',
        conceptosClave: ['maqueta', 'presentación', 'contexto'],
      },
    ],
  },
  {
    numero: 11,
    nombre: 'Portafolio y cierre',
    objetivo: 'Reunir el trabajo del año en un portafolio con el que se pueda tocar una puerta.',
    descripcion: 'Selección, relato, publicación y presentación final.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Qué entra y qué se queda fuera',
        objetivo: 'Elegir lo mejor y tener el valor de descartar el resto.',
        contenido:
          'Se revisa todo lo hecho y se eligen las piezas más fuertes. Un portafolio vale lo que vale su pieza más floja, así que entra menos de lo que apetece. Lo que se conserva, se corrige con lo aprendido desde entonces.',
        conceptosClave: ['selección', 'calidad sobre cantidad', 'revisión'],
      },
      {
        numeroClase: 2,
        nombre: 'Contar el proceso',
        objetivo: 'Explicar cada trabajo, no solo enseñar el resultado.',
        contenido:
          'Cada pieza se presenta con el encargo, el problema, lo que se probó y por qué se decidió así. Los bocetos descartados del módulo 6 valen aquí: demuestran que hubo un camino. Quien mira un portafolio quiere ver cómo piensas, no solo qué dibujas.',
        conceptosClave: ['caso de estudio', 'proceso', 'argumentar'],
      },
      {
        numeroClase: 3,
        nombre: 'Publicarlo',
        objetivo: 'Dejar el portafolio donde cualquiera pueda verlo.',
        contenido:
          'Se monta en una página propia o en una plataforma de portafolios y se obtiene un enlace público. Orden de las piezas: la mejor primero y la segunda mejor al final. Datos de contacto. Se revisa en el celular, que es por donde lo van a abrir.',
        conceptosClave: ['portafolio', 'publicar', 'enlace', 'orden'],
      },
      {
        numeroClase: 4,
        nombre: 'Presentación final',
        objetivo: 'Defender el trabajo del año delante de público.',
        contenido:
          'Sesión abierta a las familias. Cada estudiante presenta su marca en cinco minutos: de dónde salió, qué decisiones tomó y qué aprendió, con el portafolio proyectado. Se entrega el enlace, que a partir de hoy es suyo y le sirve para presentarse en cualquier parte.',
        conceptosClave: ['presentar', 'defender', 'cierre'],
      },
    ],
  },
];

export default { curso, modulos };
