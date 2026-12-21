/**
 * Videojuegos con Unity: 11 modulos x 4 clases = 44 clases de 1 hora, una por
 * semana (~11 meses). Mismo formato que el resto de cursos de la plataforma.
 *
 * **Por que 12 a 18 y no 8 a 10.** Unity no es Scratch ni Roblox Studio: se
 * programa en C#, con tipos, clases y un editor profesional. Un nino de 8 anos
 * puede seguir los pasos, pero no entiende lo que escribe, y a la tercera clase
 * se frustra. Si hiciera falta una version mas temprana, el camino es Roblox
 * Studio primero y este curso despues.
 *
 * **Como esta ordenado.** Cada modulo termina con algo que se puede ensenar en
 * casa, y el modulo 4 cierra un juego entero antes de la mitad del curso: un
 * estudiante que abandona en diciembre se va con un juego terminado, no con
 * medio motor aprendido.
 *
 * El texto lleva tildes y enes a proposito, a diferencia del curriculo de
 * Python, que es anterior: esto lo leen las familias en la plataforma y en el
 * PDF del plan de clases.
 */

export const curso = {
  nombre: 'Videojuegos con Unity',
  descripcion:
    'Desarrollo de videojuegos con Unity y C#: 11 módulos de 4 clases, una clase semanal de una hora. Se empieza moviendo un cubo por la pantalla y se termina con un juego propio, terminado y publicado para que lo jueguen otros.',
  duracionMeses: 11,
  edadSugerida: '12 a 18 años',
  orden: 4,
};

export const modulos = [
  {
    numero: 1,
    nombre: 'Conocemos Unity',
    objetivo: 'Moverse con soltura por el editor y montar una escena jugable antes de escribir una sola línea de código.',
    descripcion: 'Primer contacto con el motor: proyecto, escena, objetos y cámara.',
    clases: [
      {
        numeroClase: 1,
        nombre: '¿Qué hay dentro de un videojuego?',
        objetivo: 'Separar lo que se ve de lo que lo hace funcionar.',
        contenido:
          'Jugamos un juego sencillo y lo desarmamos en voz alta: escenario, personajes, reglas, interfaz, sonido. Se introduce la idea de motor de videojuegos y por qué casi nadie los programa desde cero. Instalamos Unity Hub y creamos el primer proyecto en 2D.',
        conceptosClave: ['motor', 'escena', 'proyecto', 'Unity Hub'],
      },
      {
        numeroClase: 2,
        nombre: 'El editor por dentro',
        objetivo: 'Reconocer cada panel del editor y saber para qué sirve.',
        contenido:
          'Recorrido por Jerarquía, Escena, Juego, Inspector y Proyecto. Movemos la cámara, entramos y salimos del modo de juego, y aprendemos la regla que más disgustos ahorra: lo que se cambia con el juego andando no se guarda. Ejercicio: colocar tres objetos y encontrarlos en cada panel.',
        conceptosClave: ['Jerarquía', 'Inspector', 'modo juego', 'guardar'],
      },
      {
        numeroClase: 3,
        nombre: 'GameObjects y componentes',
        objetivo: 'Entender que todo objeto es una caja vacía a la que se le añaden piezas.',
        contenido:
          'Creamos objetos vacíos y les vamos añadiendo componentes: Sprite Renderer, Collider, Rigidbody. La comparación que funciona: armar un muñeco por partes. Estudiamos el Transform —posición, rotación y escala— que es el único componente que nunca falta. Reto: construir una casa con figuras básicas.',
        conceptosClave: ['GameObject', 'componente', 'Transform', 'Sprite Renderer'],
      },
      {
        numeroClase: 4,
        nombre: 'Montamos nuestro primer escenario',
        objetivo: 'Armar una escena con aspecto de videojuego sin programar nada.',
        contenido:
          'Importamos un paquete de sprites gratuito desde la Asset Store, organizamos el orden de las capas y encuadramos la cámara. Se guarda la escena con un nombre que se entienda dentro de un mes. Proyecto: un nivel de plataformas montado pieza a pieza.',
        conceptosClave: ['sprite', 'capas', 'cámara', 'Asset Store'],
      },
    ],
  },
  {
    numero: 2,
    nombre: 'C#: las primeras órdenes',
    objetivo: 'Escribir scripts que muevan objetos y respondan al teclado.',
    descripcion: 'Variables, Start, Update y la entrada del jugador.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Nuestro primer script',
        objetivo: 'Crear un script, engancharlo a un objeto y verlo ejecutarse.',
        contenido:
          'Creamos un script de C#, lo abrimos en el editor de código y escribimos un Debug.Log. Se explica la diferencia que lo gobierna todo: Start corre una vez, Update corre en cada cuadro. Provocamos un error a propósito —falta un punto y coma— y aprendemos a leer la consola en lugar de asustarse.',
        conceptosClave: ['script', 'MonoBehaviour', 'Start', 'Update', 'Debug.Log'],
      },
      {
        numeroClase: 2,
        nombre: 'Variables que se ven en el Inspector',
        objetivo: 'Guardar datos y poder ajustarlos sin volver a tocar el código.',
        contenido:
          'Los tipos que se usan de verdad: float, int, bool y string. Variables públicas y [SerializeField], y por qué aparecen en el Inspector. Ejercicio: una variable velocidad que se cambia desde el editor con el juego andando y se nota al instante.',
        conceptosClave: ['variable', 'float', 'SerializeField', 'Inspector'],
      },
      {
        numeroClase: 3,
        nombre: 'Mover un objeto',
        objetivo: 'Cambiar la posición de un objeto cuadro a cuadro.',
        contenido:
          'transform.Translate y la trampa en la que cae todo el mundo: sin multiplicar por Time.deltaTime, el juego va más rápido en una computadora potente. Lo probamos sin deltaTime para ver el problema y con deltaTime para entender la solución.',
        conceptosClave: ['transform', 'Translate', 'Time.deltaTime', 'cuadro'],
      },
      {
        numeroClase: 4,
        nombre: 'El jugador toma el control',
        objetivo: 'Leer el teclado y mover al personaje con él.',
        contenido:
          'Input.GetAxis para moverse en horizontal y vertical, Input.GetKeyDown para acciones puntuales. Se discute por qué GetAxis se siente más suave que leer teclas sueltas. Reto: una nave que se mueve en las cuatro direcciones y no puede salirse de la pantalla.',
        conceptosClave: ['Input', 'GetAxis', 'tecla', 'límites'],
      },
    ],
  },
  {
    numero: 3,
    nombre: 'Física y colisiones',
    objetivo: 'Dejar que el motor haga la física y detectar cuándo dos cosas se tocan.',
    descripcion: 'Rigidbody, colliders, disparadores y el primer salto.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Rigidbody: la gravedad gratis',
        objetivo: 'Entender quién manda sobre la posición cuando hay física de por medio.',
        contenido:
          'Añadimos Rigidbody2D y vemos el objeto caer sin escribir una línea. Masa, gravedad y rozamiento. La distinción importante: mover con transform o mover con fuerzas, y por qué mezclar las dos cosas produce movimientos raros que nadie sabe explicar después.',
        conceptosClave: ['Rigidbody', 'gravedad', 'masa', 'fuerza'],
      },
      {
        numeroClase: 2,
        nombre: 'Colliders: ponerle cuerpo a las cosas',
        objetivo: 'Hacer que los objetos se choquen de verdad.',
        contenido:
          'Box, Circle y Polygon Collider, y cómo ajustar la forma al dibujo. Probamos qué pasa sin collider (se atraviesan) y con uno mal ajustado (se chocan con el aire). Ejercicio: hacer que un personaje se apoye en el suelo y no lo traspase.',
        conceptosClave: ['Collider', 'choque', 'forma', 'suelo'],
      },
      {
        numeroClase: 3,
        nombre: 'Detectar el choque desde el código',
        objetivo: 'Hacer que ocurra algo cuando dos objetos se tocan.',
        contenido:
          'OnCollisionEnter2D y OnTriggerEnter2D, y cuándo conviene cada uno: el muro frena, la moneda no. La casilla isTrigger y las etiquetas (Tag) para saber con quién chocamos. Ejercicio: una moneda que desaparece al recogerla con Destroy.',
        conceptosClave: ['OnCollision', 'Trigger', 'Tag', 'Destroy'],
      },
      {
        numeroClase: 4,
        nombre: 'El salto',
        objetivo: 'Programar un salto que se sienta bien, no solo uno que funcione.',
        contenido:
          'AddForce hacia arriba y el problema inmediato: el personaje salta infinitas veces en el aire. Detectamos el suelo para permitir un solo salto. Después ajustamos fuerza y gravedad hasta que el salto resulte agradable: primera conversación del curso sobre que funcionar y sentirse bien no son lo mismo.',
        conceptosClave: ['AddForce', 'detección de suelo', 'game feel'],
      },
    ],
  },
  {
    numero: 4,
    nombre: 'Nuestro primer juego terminado',
    objetivo: 'Llevar un juego pequeño de principio a fin, con victoria, derrota y reinicio.',
    descripcion: 'Un recolector en 2D completo: reglas, objetos en serie, puntuación y final.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Las reglas del juego',
        objetivo: 'Decidir qué se gana, qué se pierde y en cuánto tiempo, antes de programar.',
        contenido:
          'Diseñamos en papel sin tocar Unity: objetivo del jugador, obstáculos, condición de victoria y de derrota. Se escribe en una hoja que se queda pegada al monitor todo el módulo. Es el contrato del proyecto: lo que no está ahí, no se programa.',
        conceptosClave: ['diseño', 'reglas', 'alcance', 'victoria y derrota'],
      },
      {
        numeroClase: 2,
        nombre: 'Prefabs: fabricar en serie',
        objetivo: 'Crear muchos objetos iguales sin copiarlos a mano uno por uno.',
        contenido:
          'Convertimos un objeto en prefab, lo editamos una sola vez y vemos cambiar todas sus copias. Después lo creamos desde código con Instantiate, en posiciones aleatorias con Random.Range. Ejercicio: monedas que aparecen repartidas por el nivel al empezar.',
        conceptosClave: ['prefab', 'Instantiate', 'Random.Range'],
      },
      {
        numeroClase: 3,
        nombre: 'Contar puntos',
        objetivo: 'Llevar la cuenta de lo que hace el jugador en un solo sitio.',
        contenido:
          'Creamos un script gestor que guarda la puntuación, y aprendemos a llamarlo desde otros objetos. Sumar al recoger, restar al chocar. Lo imprimimos por consola antes de dibujarlo en pantalla: primero que funcione, después que se vea.',
        conceptosClave: ['gestor', 'puntuación', 'referencia entre scripts'],
      },
      {
        numeroClase: 4,
        nombre: 'Victoria, derrota y volver a empezar',
        objetivo: 'Cerrar el círculo: que el juego termine y se pueda jugar otra vez.',
        contenido:
          'Programamos la condición de fin, congelamos el juego con Time.timeScale y recargamos la escena con SceneManager. Entrega del módulo: el primer juego terminado del curso, jugable de principio a fin y con final. Se juega el de los compañeros.',
        conceptosClave: ['SceneManager', 'Time.timeScale', 'reinicio'],
      },
    ],
  },
  {
    numero: 5,
    nombre: 'La interfaz',
    objetivo: 'Mostrarle al jugador lo que necesita saber, sin taparle el juego.',
    descripcion: 'Canvas, textos, barras, botones y menús.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'El Canvas',
        objetivo: 'Entender que la interfaz vive en un mundo aparte del juego.',
        contenido:
          'Creamos un Canvas y descubrimos que no se mide en metros sino en píxeles. Anclajes y escalado: por qué un marcador bien puesto sigue en su sitio en una pantalla de otro tamaño. Ejercicio: colocar cuatro elementos en las cuatro esquinas y cambiar la resolución.',
        conceptosClave: ['Canvas', 'anclaje', 'resolución'],
      },
      {
        numeroClase: 2,
        nombre: 'Marcador, vidas y barra de energía',
        objetivo: 'Conectar los datos del juego con lo que se ve en pantalla.',
        contenido:
          'Dibujamos la puntuación que ya contábamos por consola, con TextMeshPro. Vidas con iconos que desaparecen. Una barra de energía con Image en modo Filled, que se vacía según una variable. La idea de fondo: la interfaz no guarda datos, solo los muestra.',
        conceptosClave: ['TextMeshPro', 'Image', 'barra', 'actualizar UI'],
      },
      {
        numeroClase: 3,
        nombre: 'Botones y menú principal',
        objetivo: 'Dejar que el jugador decida cuándo empieza.',
        contenido:
          'Creamos una escena de menú con botones de jugar y salir, y conectamos cada botón a una función desde el Inspector. Se añade el cambio de escena. Detalle que se nota: un botón sin respuesta visual al pulsarlo parece roto aunque funcione.',
        conceptosClave: ['Button', 'OnClick', 'cambio de escena'],
      },
      {
        numeroClase: 4,
        nombre: 'Pausa y pantallas de fin',
        objetivo: 'Cubrir los momentos en que el juego no se está jugando.',
        contenido:
          'Pausa con Time.timeScale y un panel que aparece encima. Pantallas de victoria y de derrota, con la puntuación final y un botón de reintentar. Entrega: el juego del módulo 4, ahora con menú, pausa y final presentables.',
        conceptosClave: ['pausa', 'panel', 'SetActive'],
      },
    ],
  },
  {
    numero: 6,
    nombre: 'Enemigos',
    objetivo: 'Darle comportamiento a lo que el jugador no controla.',
    descripcion: 'Movimiento automático, persecución, daño y dificultad creciente.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Enemigos que patrullan',
        objetivo: 'Hacer que un objeto se mueva solo siguiendo un recorrido.',
        contenido:
          'Un enemigo que va de un punto a otro y se da la vuelta al llegar. Dos maneras de hacerlo: por distancia y por detección de pared. Se añade el giro del sprite para que mire a donde camina.',
        conceptosClave: ['patrulla', 'puntos de ruta', 'voltear sprite'],
      },
      {
        numeroClase: 2,
        nombre: 'Enemigos que persiguen',
        objetivo: 'Que el enemigo reaccione a dónde está el jugador.',
        contenido:
          'Calculamos la dirección hacia el jugador y nos movemos hacia él. Un radio de detección para que no persiga desde el otro lado del mapa. Vector2.Distance y normalización explicadas con flechas en el tablero, no con fórmulas.',
        conceptosClave: ['Vector2', 'distancia', 'dirección', 'radio de detección'],
      },
      {
        numeroClase: 3,
        nombre: 'Vida, daño y muerte',
        objetivo: 'Montar un sistema de salud que sirva para el jugador y para los enemigos.',
        contenido:
          'Un script de vida reutilizable, con un método RecibirDanio. Invulnerabilidad breve tras el golpe —sin ella, tocar un enemigo mata al instante— y parpadeo para avisar. Muerte, animación y desaparición.',
        conceptosClave: ['salud', 'daño', 'invulnerabilidad', 'reutilizar código'],
      },
      {
        numeroClase: 4,
        nombre: 'Oleadas y dificultad',
        objetivo: 'Que el juego se ponga más difícil conforme se avanza.',
        contenido:
          'Un generador que lanza enemigos cada cierto tiempo con Coroutines, y que acorta el intervalo poco a poco. Conversación sobre curva de dificultad: demasiado fácil aburre, demasiado difícil se abandona. Se prueba con un compañero y se ajusta.',
        conceptosClave: ['Coroutine', 'generador', 'curva de dificultad'],
      },
    ],
  },
  {
    numero: 7,
    nombre: 'Que se sienta bien',
    objetivo: 'Convertir algo que funciona en algo que da gusto jugar.',
    descripcion: 'Sonido, animación, partículas y cámara.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Sonido y música',
        objetivo: 'Darle voz al juego.',
        contenido:
          'AudioSource y AudioClip: música de fondo en bucle y efectos puntuales al saltar, recoger y recibir daño. Dónde buscar sonidos libres de derechos. Una regla práctica: un efecto repetido sin variación cansa a los dos minutos.',
        conceptosClave: ['AudioSource', 'AudioClip', 'efecto', 'música'],
      },
      {
        numeroClase: 2,
        nombre: 'Animación de sprites',
        objetivo: 'Que el personaje se mueva, no que se deslice.',
        contenido:
          'Cortamos una hoja de sprites, creamos clips de animación y los conectamos en el Animator. Parámetros y transiciones: quieto, corriendo, saltando. Se enlaza con la velocidad real del personaje para que la animación acompañe al movimiento.',
        conceptosClave: ['Animator', 'clip', 'transición', 'parámetro'],
      },
      {
        numeroClase: 3,
        nombre: 'Partículas y efectos',
        objetivo: 'Subrayar lo que pasa para que el jugador lo note.',
        contenido:
          'Sistema de partículas para polvo al correr, chispas al recoger y explosión al morir. Se aprende a lanzarlas desde código en el momento justo. La idea detrás: una acción importante sin efecto visual se siente floja aunque funcione bien.',
        conceptosClave: ['partículas', 'efecto visual', 'retroalimentación'],
      },
      {
        numeroClase: 4,
        nombre: 'La cámara que acompaña',
        objetivo: 'Que la cámara siga al jugador sin marear.',
        contenido:
          'Seguimiento suave con Lerp y un margen antes de empezar a moverse. Límites para que no se vea fuera del nivel. Opcional: Cinemachine. Comparamos una cámara pegada al personaje con una suave y se vota cuál se juega mejor.',
        conceptosClave: ['seguimiento', 'Lerp', 'límites de cámara'],
      },
    ],
  },
  {
    numero: 8,
    nombre: 'Niveles y memoria',
    objetivo: 'Varios niveles encadenados y un juego que recuerde lo que pasó.',
    descripcion: 'Escenas, datos que sobreviven al cambio de nivel y guardado.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Más de un nivel',
        objetivo: 'Encadenar escenas y diseñar una progresión.',
        contenido:
          'Creamos tres niveles que van de menos a más, con una meta que lleva al siguiente. Build Settings y el orden de las escenas. Se discute qué enseña cada nivel al jugador: el primero no se diseña igual que el tercero.',
        conceptosClave: ['escenas', 'Build Settings', 'progresión'],
      },
      {
        numeroClase: 2,
        nombre: 'Que no se pierda el progreso entre escenas',
        objetivo: 'Conservar datos cuando cambia el nivel.',
        contenido:
          'Al cambiar de escena se borra todo: lo comprobamos perdiendo la puntuación. Lo arreglamos con DontDestroyOnLoad y un gestor único, y vemos el problema clásico de que se duplique al volver atrás.',
        conceptosClave: ['DontDestroyOnLoad', 'singleton', 'estado del juego'],
      },
      {
        numeroClase: 3,
        nombre: 'Guardar la partida',
        objetivo: 'Que el juego recuerde entre una sesión y la siguiente.',
        contenido:
          'PlayerPrefs para la puntuación máxima y el último nivel alcanzado. Guardar, leer y borrar. Mención a JSON para guardados más grandes, y por qué PlayerPrefs no sirve para todo.',
        conceptosClave: ['PlayerPrefs', 'guardar', 'récord'],
      },
      {
        numeroClase: 4,
        nombre: 'Dificultad y balance',
        objetivo: 'Ajustar los números hasta que el juego sea justo.',
        contenido:
          'Sacamos a variables ajustables la velocidad, la vida y el daño, y probamos combinaciones. Se juega el juego de un compañero y se anota dónde se atascó. El balance se mide mirando a alguien jugar, no calculándolo.',
        conceptosClave: ['balance', 'ajuste', 'prueba con usuarios'],
      },
    ],
  },
  {
    numero: 9,
    nombre: 'Damos el salto al 3D',
    objetivo: 'Llevar todo lo aprendido a las tres dimensiones.',
    descripcion: 'El eje Z, escenarios, personaje en 3D, luces y materiales.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'El eje Z',
        objetivo: 'Reubicarse en un espacio con profundidad.',
        contenido:
          'Creamos un proyecto 3D y comparamos: los mismos componentes, con una dimensión más. Mover la cámara en el espacio, rotar en tres ejes y por qué las rotaciones en 3D confunden al principio. Ejercicio: recorrer una escena vacía sin perderse.',
        conceptosClave: ['eje Z', 'rotación', 'cámara 3D', 'perspectiva'],
      },
      {
        numeroClase: 2,
        nombre: 'Escenario 3D',
        objetivo: 'Construir un espacio por el que se pueda caminar.',
        contenido:
          'Terreno o bloques, colliders en 3D y escala: un personaje de dos metros en una puerta de uno y medio se nota enseguida. Importamos modelos gratuitos y los colocamos. Proyecto: un pequeño escenario explorable.',
        conceptosClave: ['terreno', 'escala', 'modelo 3D', 'collider 3D'],
      },
      {
        numeroClase: 3,
        nombre: 'Personaje en tercera persona',
        objetivo: 'Controlar un personaje en un mundo 3D.',
        contenido:
          'Character Controller, movimiento relativo a la cámara y salto con gravedad propia. El giro del personaje hacia donde camina. Se compara con el control 2D del módulo 2 para ver qué se conserva y qué cambia.',
        conceptosClave: ['Character Controller', 'movimiento relativo', 'cámara orbital'],
      },
      {
        numeroClase: 4,
        nombre: 'Luces y materiales',
        objetivo: 'Que la escena 3D se vea como algo y no como plástico gris.',
        contenido:
          'Tipos de luz, sombras y el coste que tienen. Materiales: color, metalicidad y rugosidad. Un mismo escenario iluminado de día y de noche para ver cuánto cambia la sensación sin tocar la geometría.',
        conceptosClave: ['luz', 'sombra', 'material', 'ambiente'],
      },
    ],
  },
  {
    numero: 10,
    nombre: 'Pulir y publicar',
    objetivo: 'Dejar el juego listo para que lo juegue alguien que no estuvo cuando se hizo.',
    descripcion: 'Errores, rendimiento, pruebas con otros y exportación.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Cazar errores',
        objetivo: 'Encontrar la causa de un fallo en vez de adivinarla.',
        contenido:
          'Los errores más comunes de Unity y qué significan de verdad, empezando por el NullReferenceException. Debug.Log colocado con criterio, puntos de interrupción y leer la consola de arriba abajo. Reto: cinco proyectos rotos para arreglar.',
        conceptosClave: ['NullReference', 'depurar', 'consola', 'punto de interrupción'],
      },
      {
        numeroClase: 2,
        nombre: 'Que no se trabe',
        objetivo: 'Encontrar qué está haciendo lento el juego.',
        contenido:
          'El Profiler y la cuenta de cuadros por segundo. Las causas habituales en proyectos de principiante: crear y destruir objetos sin parar, buscar objetos en cada Update, demasiadas luces. Se mide antes y después de arreglar.',
        conceptosClave: ['Profiler', 'FPS', 'optimización'],
      },
      {
        numeroClase: 3,
        nombre: 'Probarlo con otros',
        objetivo: 'Descubrir lo que solo se ve cuando juega alguien de fuera.',
        contenido:
          'Cada estudiante juega el proyecto de otro sin explicaciones, mientras el autor mira callado y toma notas. Es la clase más incómoda y la más útil: casi siempre aparece que no se entiende cómo se empieza. Se corrige lo que salió.',
        conceptosClave: ['prueba de juego', 'observar', 'iterar'],
      },
      {
        numeroClase: 4,
        nombre: 'Exportar y publicar',
        objetivo: 'Convertir el proyecto en un juego que otro pueda abrir.',
        contenido:
          'Build Settings, iconos, nombre y versión. Exportamos para PC y para navegador con WebGL, y publicamos en itch.io. Cada estudiante se va con un enlace que puede mandar por WhatsApp a su familia.',
        conceptosClave: ['build', 'WebGL', 'publicar', 'itch.io'],
      },
    ],
  },
  {
    numero: 11,
    nombre: 'Proyecto final',
    objetivo: 'Diseñar, construir y presentar un videojuego propio de principio a fin.',
    descripcion: 'Un proyecto decidido por el estudiante, con entrega y presentación pública.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'La idea y el alcance',
        objetivo: 'Elegir un juego que de verdad quepa en cuatro clases.',
        contenido:
          'Cada estudiante propone su juego y lo escribe en una ficha: género, mecánica principal, objetivo del jugador y qué NO va a tener. El trabajo del profesor es recortar: la causa número uno de proyectos finales sin terminar es un alcance imposible.',
        conceptosClave: ['alcance', 'mecánica principal', 'planificación'],
      },
      {
        numeroClase: 2,
        nombre: 'Construimos el núcleo',
        objetivo: 'Tener algo jugable cuanto antes, aunque esté feo.',
        contenido:
          'Se programa primero la mecánica principal con cubos y cuadrados, sin arte ni sonido. Al final de la clase tiene que poder jugarse, aunque no se vea bien. Si el núcleo no es divertido con cubos, no lo será con gráficos bonitos.',
        conceptosClave: ['prototipo', 'núcleo jugable', 'primero funcionar'],
      },
      {
        numeroClase: 3,
        nombre: 'Contenido y pulido',
        objetivo: 'Vestir el juego y rematar los detalles.',
        contenido:
          'Arte, sonido, interfaz, menús y niveles sobre el núcleo que ya funciona. Lista de pendientes ordenada por lo que más se nota. Se reserva la última media hora para exportar y comprobar que el build abre: un juego que no exporta no se puede presentar.',
        conceptosClave: ['pulido', 'prioridades', 'build de prueba'],
      },
      {
        numeroClase: 4,
        nombre: 'Feria de videojuegos',
        objetivo: 'Presentar el juego terminado y verlo en manos de otros.',
        contenido:
          'Sesión abierta a las familias. Cada estudiante presenta su juego en dos minutos —qué quiso hacer, qué le costó, qué aprendió— y después todos juegan los de todos. Se entrega el enlace publicado y se cierra el curso.',
        conceptosClave: ['presentar', 'portafolio', 'cierre'],
      },
    ],
  },
];

export default { curso, modulos };
