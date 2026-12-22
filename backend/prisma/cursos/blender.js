/**
 * Animacion 3D con Blender: 11 modulos x 4 clases = 44 clases de 1 hora, una
 * por semana (~11 meses). Mismo formato que el resto de cursos.
 *
 * **Por que 13 a 17.** Blender es la herramienta mas profunda del catalogo,
 * mas que Unity: muchos atajos, pensamiento espacial y paciencia para rehacer
 * un modelo tres veces. Debajo de 13 se abandona en el modulo 2. Por arriba no
 * hay techo, pero a los 18 ya conviene material profesional.
 *
 * **El primer render va en el modulo 3, no al final.** Una imagen terminada que
 * la familia ve en el televisor hace mas por la matricula del mes siguiente que
 * cualquier explicacion. El modulo 4 cierra una escena completa y publicada.
 *
 * **El modulo 10 es el puente con Unity.** Es la razon comercial de este curso:
 * quien termino Videojuegos con Unity necesita modelos y animaciones propios, y
 * aqui acaba metiendo su personaje andando dentro de su propio juego.
 *
 * **Aviso de hardware, dicho en la descripcion a proposito.** Blender pide
 * tanto o mas que Unity al renderizar. Es mejor filtrar en la llamada que
 * perder a una familia en el tercer mes.
 */

export const curso = {
  nombre: 'Animación 3D con Blender',
  descripcion:
    'Modelado y animación 3D con Blender, el mismo programa gratuito que usan los estudios profesionales: 11 módulos de 4 clases, una clase semanal de una hora. Al tercer mes el estudiante ya tiene su primera imagen renderizada, y termina con un cortometraje propio y su personaje animado dentro de un videojuego. Necesita un computador con buena capacidad: 8 GB de memoria como mínimo y tarjeta gráfica dedicada si es posible.',
  duracionMeses: 11,
  edadSugerida: '13 a 17 años',
  orden: 6,
};

export const modulos = [
  {
    numero: 1,
    nombre: 'Conocemos Blender',
    objetivo: 'Moverse con soltura en un espacio de tres dimensiones y componer una escena con figuras básicas.',
    descripcion: 'Primer contacto con el programa: navegación, objetos y transformaciones.',
    clases: [
      {
        numeroClase: 1,
        nombre: '¿Cómo se hace una película animada?',
        objetivo: 'Entender las etapas por las que pasa todo trabajo en 3D.',
        contenido:
          'Vemos un corto de animación y lo desarmamos: modelado, materiales, esqueleto, animación, luces y render. Cada etapa es un módulo de este curso, así que la clase sirve también de mapa. Instalamos Blender y lo abrimos por primera vez.',
        conceptosClave: ['modelado', 'render', 'proceso', 'Blender'],
      },
      {
        numeroClase: 2,
        nombre: 'Moverse en el espacio 3D',
        objetivo: 'Girar, acercar y desplazar la vista sin perderse.',
        contenido:
          'Los tres ejes y los tres botones del ratón. Vistas desde arriba, de frente y de lado, y el atajo que las cambia. Esta clase es puro músculo: se repite un recorrido por una escena de ejemplo hasta que la navegación deja de pensarse. Se recomienda ratón con rueda, no trackpad.',
        conceptosClave: ['ejes X Y Z', 'orbitar', 'vista', 'perspectiva'],
      },
      {
        numeroClase: 3,
        nombre: 'Mover, rotar y escalar',
        objetivo: 'Colocar objetos exactamente donde se quiere.',
        contenido:
          'Las tres transformaciones con sus atajos G, R y S, y cómo limitarlas a un eje escribiendo X, Y o Z. El punto de origen de un objeto y por qué a veces gira "mal". Ejercicio cronometrado: reproducir una composición de cubos que muestra el profesor.',
        conceptosClave: ['transformar', 'atajo', 'eje', 'origen'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: un muñeco de nieve',
        objetivo: 'Construir algo reconocible solo con figuras básicas.',
        contenido:
          'Esferas, cilindros y conos colocados con criterio: cuerpo, brazos, nariz y sombrero. Duplicar y reflejar para que los brazos queden simétricos. Primera lección de composición: unas proporciones bien elegidas valen más que mil detalles.',
        conceptosClave: ['primitivas', 'duplicar', 'proporción', 'composición'],
      },
    ],
  },
  {
    numero: 2,
    nombre: 'Modelar de verdad',
    objetivo: 'Dejar las figuras prefabricadas y esculpir formas propias.',
    descripcion: 'Modo edición, herramientas de modelado y los primeros modificadores.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'El modo edición',
        objetivo: 'Abrir un objeto y manipular sus piezas por dentro.',
        contenido:
          'Vértices, aristas y caras: los tres modos de selección. Mover un vértice y ver deformarse el cubo. La idea que lo ordena todo: un modelo 3D es una red de puntos unidos, nada más. Ejercicio: convertir un cubo en una silla moviendo vértices.',
        conceptosClave: ['modo edición', 'vértice', 'arista', 'cara'],
      },
      {
        numeroClase: 2,
        nombre: 'Extruir, insertar y biselar',
        objetivo: 'Hacer crecer una forma a partir de otra.',
        contenido:
          'Extruir para sacar volumen, insertar caras para subdividir una zona y biselar para suavizar los bordes. El bisel explicado con un objeto real: en el mundo no hay ninguna esquina perfectamente afilada, y por eso los modelos sin biselar parecen falsos.',
        conceptosClave: ['extruir', 'insertar', 'bisel', 'volumen'],
      },
      {
        numeroClase: 3,
        nombre: 'Modificadores: espejo y subdivisión',
        objetivo: 'Dejar que el programa haga la mitad del trabajo.',
        contenido:
          'El modificador espejo: modelas medio personaje y la otra mitad se hace sola. Subdivisión de superficie para pasar de anguloso a suave con un clic. Se entiende que un modificador no toca el modelo original, solo lo muestra distinto, y que se puede quitar.',
        conceptosClave: ['modificador', 'espejo', 'subdivisión', 'no destructivo'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: un objeto tuyo',
        objetivo: 'Modelar desde cero un objeto elegido por el estudiante.',
        contenido:
          'Cada uno elige: una taza, un audífono, una consola, una espada. Se busca una foto de referencia y se trabaja mirándola, que es como se modela de verdad. Entrega del módulo: el modelo terminado, visto desde cuatro ángulos.',
        conceptosClave: ['referencia', 'proyecto', 'modelado propio'],
      },
    ],
  },
  {
    numero: 3,
    nombre: 'Materiales, luz y el primer render',
    objetivo: 'Pasar del gris de trabajo a una imagen terminada.',
    descripcion: 'Color, iluminación, cámara y la primera imagen que se puede enseñar.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Dar color: materiales',
        objetivo: 'Decidir de qué está hecha cada superficie.',
        contenido:
          'Color base, metalicidad y rugosidad, que son los tres mandos que de verdad se usan. Comparamos el mismo objeto como plástico, como metal y como madera sin cambiar la forma. Transparencia para vidrios. El mismo modelo, cuatro materiales, cuatro objetos distintos.',
        conceptosClave: ['material', 'rugosidad', 'metalicidad', 'superficie'],
      },
      {
        numeroClase: 2,
        nombre: 'Luces',
        objetivo: 'Entender que la luz decide cómo se ve todo lo demás.',
        contenido:
          'Tipos de luz, intensidad, color y tamaño —una luz grande da sombras suaves, una pequeña las da duras. Montamos el esquema clásico de tres puntos: principal, relleno y contraluz. El mismo objeto iluminado de tres maneras distintas, y se vota cuál gusta más.',
        conceptosClave: ['luz', 'sombra', 'tres puntos', 'intensidad'],
      },
      {
        numeroClase: 3,
        nombre: 'Cámara y encuadre',
        objetivo: 'Elegir desde dónde se mira la escena.',
        contenido:
          'Colocar la cámara, distancia focal y qué cambia entre un gran angular y un teleobjetivo. Nociones de encuadre prestadas de la fotografía: la regla de los tercios y dejar aire. Un objeto bien modelado mal encuadrado parece peor que uno regular bien fotografiado.',
        conceptosClave: ['cámara', 'focal', 'encuadre', 'composición'],
      },
      {
        numeroClase: 4,
        nombre: 'Tu primer render',
        objetivo: 'Producir una imagen final y guardarla.',
        contenido:
          'Diferencia entre la vista previa y el render de verdad. Resolución, calidad y ruido, y por qué un render tarda. Lanzamos el render, guardamos el PNG y cada estudiante lo manda a su familia desde la clase. Primera imagen terminada del curso.',
        conceptosClave: ['render', 'resolución', 'ruido', 'exportar imagen'],
      },
    ],
  },
  {
    numero: 4,
    nombre: 'Una escena completa',
    objetivo: 'Llevar una imagen de la idea al resultado publicado.',
    descripcion: 'Texturas, ambiente y una pieza terminada de la que presumir.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Diseñar la escena',
        objetivo: 'Decidir qué se va a hacer antes de modelar nada.',
        contenido:
          'Boceto en papel: qué objetos, dónde va la cámara, de dónde viene la luz y qué se quiere contar. Se buscan referencias reales. Como en los otros cursos de la casa, la hoja se queda pegada al monitor todo el módulo: lo que no está ahí, no se modela.',
        conceptosClave: ['boceto', 'referencia', 'alcance', 'idea'],
      },
      {
        numeroClase: 2,
        nombre: 'Texturas',
        objetivo: 'Pegarle una imagen a un modelo.',
        contenido:
          'Qué es una textura y por qué hace falta desplegar el modelo para ponérsela, explicado con una caja de cartón que se abre en plano. Desplegado automático para empezar, y marcar costuras a mano en un caso sencillo. Texturas gratuitas de madera, metal y tela.',
        conceptosClave: ['textura', 'desplegado UV', 'costura'],
      },
      {
        numeroClase: 3,
        nombre: 'Fondo y ambiente',
        objetivo: 'Meter la escena en un entorno creíble.',
        contenido:
          'Iluminación por imagen de entorno: una sola foto panorámica ilumina y refleja a la vez, y cambia la escena entera en un segundo. Suelo, niebla y profundidad de campo para dar sensación de espacio. Se prueban cuatro ambientes distintos sobre la misma escena.',
        conceptosClave: ['HDRI', 'entorno', 'profundidad de campo'],
      },
      {
        numeroClase: 4,
        nombre: 'Render final y publicación',
        objetivo: 'Terminar la pieza y ponerla donde la vean.',
        contenido:
          'Render a buena resolución, ajuste final de brillo y contraste, y guardado. Se publica en una galería compartida del grupo y se comentan los trabajos entre todos, con una regla: primero qué funciona, después qué cambiarías. Entrega del módulo.',
        conceptosClave: ['render final', 'ajuste', 'publicar', 'crítica'],
      },
    ],
  },
  {
    numero: 5,
    nombre: 'Que se mueva',
    objetivo: 'Dar los primeros pasos en animación y entender por qué un movimiento se siente bien.',
    descripcion: 'Fotogramas clave, tiempos y los principios de la animación.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Fotogramas clave',
        objetivo: 'Entender que animar es marcar posiciones y dejar que el programa rellene.',
        contenido:
          'La línea de tiempo, insertar una clave al principio y otra al final, y ver el objeto moverse solo. Qué es un fotograma y cuántos hay por segundo. Ejercicio: un cubo que cruza la pantalla, que es el "hola mundo" de la animación.',
        conceptosClave: ['fotograma clave', 'línea de tiempo', 'interpolación', 'fps'],
      },
      {
        numeroClase: 2,
        nombre: 'Los tiempos lo son todo',
        objetivo: 'Controlar cómo acelera y frena el movimiento.',
        contenido:
          'El editor de curvas sin asustarse: una curva recta es un movimiento de robot, una curva suave es un movimiento vivo. Entradas y salidas suaves. Se compara el mismo recorrido con las dos curvas y la diferencia es inmediata.',
        conceptosClave: ['curva', 'aceleración', 'suavizado', 'ritmo'],
      },
      {
        numeroClase: 3,
        nombre: 'Los principios de la animación',
        objetivo: 'Conocer las reglas que usan los animadores desde hace noventa años.',
        contenido:
          'Los que más se notan en poco tiempo: anticipación, estirar y encoger, exageración y continuación. Se ven ejemplos de películas y se identifican. Aquí se entiende que animar no es mover cosas, es actuar con ellas.',
        conceptosClave: ['anticipación', 'estirar y encoger', 'exageración'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: la pelota que rebota',
        objetivo: 'Hacer el ejercicio con el que empiezan todos los animadores del mundo.',
        contenido:
          'Una pelota que cae, se aplasta al tocar el suelo, se estira al subir y pierde altura en cada rebote. Parece simple y tiene dentro casi todo el módulo. Se exporta como video y se comparan los de todos: ninguno sale igual.',
        conceptosClave: ['rebote', 'peso', 'exportar video', 'ciclo'],
      },
    ],
  },
  {
    numero: 6,
    nombre: 'Tu personaje',
    objetivo: 'Modelar un personaje propio, listo para animar después.',
    descripcion: 'Del boceto al modelo, con proporciones y una malla ordenada.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Del boceto al bloque',
        objetivo: 'Empezar un personaje por las formas grandes.',
        contenido:
          'Se dibuja el personaje de frente y de lado, se meten los dibujos como referencia en Blender y se bloquean las masas con figuras simples. Error clásico que se evita hoy: empezar por la cara. Primero la silueta, que es lo que se reconoce a distancia.',
        conceptosClave: ['referencia', 'bloqueo', 'silueta', 'proporción'],
      },
      {
        numeroClase: 2,
        nombre: 'Una malla que se pueda animar',
        objetivo: 'Entender por qué no vale cualquier modelo si luego se va a mover.',
        contenido:
          'Topología explicada con el codo: si la malla no tiene bucles en las articulaciones, al doblarse se rompe. Lo comprobamos doblando un brazo mal hecho. Cuadriláteros mejor que triángulos. Se reordena la malla del personaje en las zonas que van a flexionar.',
        conceptosClave: ['topología', 'bucle de aristas', 'articulación'],
      },
      {
        numeroClase: 3,
        nombre: 'Cara, manos y detalles',
        objetivo: 'Rematar el personaje sin complicarlo de más.',
        contenido:
          'Ojos, boca y nariz en versión sencilla, y manos de cuatro dedos como hacen muchas producciones animadas: menos trabajo y se lee mejor. Ropa y accesorios como objetos aparte. Lo que importa es la expresividad, no el realismo.',
        conceptosClave: ['cara', 'manos', 'estilo', 'simplificar'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: tu personaje terminado',
        objetivo: 'Cerrar el personaje con materiales y un retrato final.',
        contenido:
          'Materiales y colores, pose estática y render de presentación, como la ficha de un personaje de videojuego. Se guarda bien, porque es el personaje que se va a animar durante los tres módulos siguientes.',
        conceptosClave: ['personaje', 'materiales', 'ficha', 'render'],
      },
    ],
  },
  {
    numero: 7,
    nombre: 'Esqueleto y controles',
    objetivo: 'Ponerle huesos al personaje para poder moverlo.',
    descripcion: 'Armadura, pesos, cinemática inversa y controles para animar.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Huesos',
        objetivo: 'Construir el esqueleto dentro del personaje.',
        contenido:
          'Qué es una armadura, cómo se colocan los huesos y por qué se emparentan en cadena: la mano cuelga del antebrazo, que cuelga del brazo. Se arma un esqueleto completo: columna, brazos, piernas y cabeza. Nombrar los huesos con orden, que después se agradece.',
        conceptosClave: ['armadura', 'hueso', 'jerarquía', 'nombrar'],
      },
      {
        numeroClase: 2,
        nombre: 'Unir la piel al esqueleto',
        objetivo: 'Hacer que la malla acompañe al hueso que la mueve.',
        contenido:
          'Emparentado automático con pesos, y después corrección a mano con pintura de pesos donde el hombro o la cadera se deforman mal. Se dobla una articulación y se arregla lo que se rompe. Clase de paciencia: aquí se separa el que termina del que abandona.',
        conceptosClave: ['pesos', 'deformación', 'pintar pesos'],
      },
      {
        numeroClase: 3,
        nombre: 'Cinemática inversa',
        objetivo: 'Mover un pie y que la pierna entera lo siga.',
        contenido:
          'La diferencia explicada con el brazo propio: mover el hombro y que la mano vaya donde caiga, o poner la mano en la mesa y que el brazo se acomode. Se monta cinemática inversa en las piernas, que es donde más se nota al caminar.',
        conceptosClave: ['cinemática inversa', 'objetivo', 'cadena'],
      },
      {
        numeroClase: 4,
        nombre: 'Controles para animar',
        objetivo: 'Dejar el personaje cómodo de manejar.',
        contenido:
          'Formas visibles que hacen de mandos, capas para ocultar lo que no se toca, y límites para que un codo no gire al revés. Un personaje bien preparado se anima el triple de rápido. Entrega: el personaje del módulo 6, listo para moverse.',
        conceptosClave: ['controlador', 'capas', 'límites', 'rig'],
      },
    ],
  },
  {
    numero: 8,
    nombre: 'Animar el personaje',
    objetivo: 'Pasar de mover objetos a hacer actuar a alguien.',
    descripcion: 'Poses, ciclo de caminar y expresión.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Poses clave',
        objetivo: 'Contar una acción con dos o tres posturas.',
        contenido:
          'Se anima por poses, no cuadro a cuadro: la postura de salida, la extrema y la de llegada. Se comprueba cada pose en silueta negra — si no se entiende la acción en negro, no se entiende. Ejercicio: un salto en tres poses.',
        conceptosClave: ['pose', 'extremos', 'silueta', 'acción'],
      },
      {
        numeroClase: 2,
        nombre: 'El ciclo de caminar',
        objetivo: 'Conseguir que el personaje camine y se repita sin saltos.',
        contenido:
          'Las cuatro poses del paso: contacto, paso bajo, paso alto y empuje. Se anima medio ciclo y se refleja para el otro lado. El balanceo de brazos y de caderas. Es el ejercicio más difícil del curso y el que más orgullo da cuando sale.',
        conceptosClave: ['ciclo', 'caminar', 'contacto', 'repetición'],
      },
      {
        numeroClase: 3,
        nombre: 'Actuación',
        objetivo: 'Darle intención al personaje, no solo movimiento.',
        contenido:
          'Gestos, mirada y tiempos de espera. Una pausa bien puesta dice más que un movimiento. Se anima la misma acción —coger un objeto— con tres intenciones distintas: con miedo, con prisa y con desgana. Los compañeros adivinan cuál es cuál.',
        conceptosClave: ['intención', 'gesto', 'pausa', 'interpretación'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: una escena actuada',
        objetivo: 'Juntar movimiento y actuación en algo con sentido.',
        contenido:
          'Cada estudiante anima una escena corta de su personaje haciendo algo con una intención clara. Se exporta en video. Se ven todas juntas y se comenta qué se entendió de cada una sin que el autor explique nada antes.',
        conceptosClave: ['escena', 'animación de personaje', 'crítica'],
      },
    ],
  },
  {
    numero: 9,
    nombre: 'Un cortometraje',
    objetivo: 'Contar una historia pequeña con varias tomas, montaje y sonido.',
    descripcion: 'Lenguaje de cámara, edición de video y audio.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'La cámara cuenta',
        objetivo: 'Elegir el plano según lo que se quiere que sienta quien mira.',
        contenido:
          'Plano general, medio y primer plano; cámara alta y baja y lo que transmite cada una. Movimientos de cámara animados con fotogramas clave. Se ve una escena de película sin sonido y se identifica qué plano usa en cada momento y por qué.',
        conceptosClave: ['plano', 'ángulo', 'movimiento de cámara'],
      },
      {
        numeroClase: 2,
        nombre: 'Varias tomas',
        objetivo: 'Organizar una escena en trozos y unirlos.',
        contenido:
          'Guion gráfico en papel, varias cámaras en la misma escena y render por tomas. El editor de video que Blender ya trae dentro: cortar, ordenar y encadenar. Por qué conviene renderizar por partes y no de una sola vez.',
        conceptosClave: ['guion gráfico', 'toma', 'montaje', 'corte'],
      },
      {
        numeroClase: 3,
        nombre: 'Sonido',
        objetivo: 'Terminar de construir la escena con lo que se oye.',
        contenido:
          'Música, ambiente y efectos sincronizados con la imagen. Dónde buscar audio libre de derechos. Se ve la misma animación con y sin sonido: es la demostración más rápida de que la mitad de una película entra por los oídos.',
        conceptosClave: ['audio', 'sincronizar', 'ambiente', 'efecto'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: veinte segundos',
        objetivo: 'Entregar un cortometraje terminado con imagen y sonido.',
        contenido:
          'Una historia mínima con principio y final, tres o cuatro tomas y sonido. Veinte segundos es corto a propósito: obliga a contar solo lo esencial, y cabe en el tiempo de render de una semana. Se exporta en formato de video y se sube.',
        conceptosClave: ['cortometraje', 'exportar video', 'historia'],
      },
    ],
  },
  {
    numero: 10,
    nombre: 'Del render al videojuego',
    objetivo: 'Preparar modelos y animaciones para que funcionen dentro de un juego.',
    descripcion: 'Optimización, exportación y el puente con Unity.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'No es lo mismo un render que un juego',
        objetivo: 'Entender por qué un modelo de película no sirve en un videojuego.',
        contenido:
          'Un render dispone de minutos por imagen; un juego, de milisegundos. De ahí salen los límites de polígonos y de texturas. Comparamos el conteo de un personaje de cine con el de uno de videojuego. Dónde se puede ahorrar sin que se note.',
        conceptosClave: ['tiempo real', 'polígonos', 'presupuesto', 'optimizar'],
      },
      {
        numeroClase: 2,
        nombre: 'Bajar el modelo de peso',
        objetivo: 'Reducir un personaje sin arruinarlo.',
        contenido:
          'Quitar lo que no se ve, aplicar modificadores y reducir la malla con criterio. Pasar el detalle fino a textura en lugar de a geometría. Se mide el conteo antes y después y se compara la silueta: si la silueta aguanta, el recorte está bien hecho.',
        conceptosClave: ['reducir malla', 'mapa de normales', 'silueta'],
      },
      {
        numeroClase: 3,
        nombre: 'Exportar',
        objetivo: 'Sacar el personaje de Blender con su esqueleto y su animación.',
        contenido:
          'Formatos FBX y glTF y cuándo usar cada uno. Qué viaja y qué se queda: la malla y los huesos sí, los materiales a medias. Escala y orientación, que es el problema número uno —el personaje aparece tumbado o del tamaño de una hormiga— y cómo evitarlo.',
        conceptosClave: ['FBX', 'glTF', 'escala', 'exportar'],
      },
      {
        numeroClase: 4,
        nombre: 'Tu personaje dentro de un juego',
        objetivo: 'Ver el personaje propio caminando en un motor de videojuegos.',
        contenido:
          'Importamos el personaje y su ciclo de caminar en Unity y lo movemos con el teclado por un escenario sencillo. Para quien venga del curso de Unity es su propio juego; para el resto, una escena preparada. Cierre del arco: lo que modelaste, lo juegas.',
        conceptosClave: ['importar', 'Unity', 'animación en motor'],
      },
    ],
  },
  {
    numero: 11,
    nombre: 'Proyecto final',
    objetivo: 'Diseñar, producir y estrenar una pieza propia de principio a fin.',
    descripcion: 'Un proyecto elegido por el estudiante, con estreno ante las familias.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'La idea y el alcance',
        objetivo: 'Elegir algo que quepa de verdad en cuatro clases.',
        contenido:
          'Cada estudiante elige formato —una imagen cuidada, una animación corta o un personaje para juego— y lo escribe en una ficha con lo que tendrá y lo que no. El profesor recorta sin piedad: el proyecto final que no se termina es siempre el que se planteó demasiado grande.',
        conceptosClave: ['alcance', 'planificación', 'ficha'],
      },
      {
        numeroClase: 2,
        nombre: 'Producción',
        objetivo: 'Construir el grueso del trabajo.',
        contenido:
          'Modelado y escena completos, con materiales provisionales. Al final de la clase tiene que estar todo colocado aunque se vea sin terminar. Se hace un render de prueba a baja calidad, para detectar hoy los problemas que arruinarían el último día.',
        conceptosClave: ['producción', 'render de prueba', 'provisional'],
      },
      {
        numeroClase: 3,
        nombre: 'Luz, animación y pulido',
        objetivo: 'Rematar lo que distingue un trabajo terminado de uno a medias.',
        contenido:
          'Iluminación definitiva, animación final y repaso de detalles por orden de lo que más se nota. Se reserva la última media hora para lanzar el render definitivo, que puede tardar horas: dejarlo para el día de la entrega es garantía de no entregar.',
        conceptosClave: ['iluminación final', 'prioridades', 'tiempo de render'],
      },
      {
        numeroClase: 4,
        nombre: 'Estreno',
        objetivo: 'Presentar el trabajo terminado ante un público real.',
        contenido:
          'Sesión abierta a las familias, proyectada. Cada estudiante presenta su pieza en dos minutos: qué quiso hacer, qué le costó y qué aprendió. Se entregan los archivos y los videos finales, que son ya un portafolio con el que se puede tocar una puerta.',
        conceptosClave: ['presentar', 'portafolio', 'cierre'],
      },
    ],
  },
];

export default { curso, modulos };
