/**
 * Ilustracion digital: 4 modulos x 4 clases = 16 clases de 1 hora, una por
 * semana (~4 meses).
 *
 * **Por que este es corto y los demas duran once meses.** No es una version
 * recortada: es un curso pensado para averiguar si hay demanda sin apostar un
 * ano de profesor. Dieciseis clases se le venden mas facil a una familia que duda,
 * y se cubren con un ilustrador que no tiene que comprometer todo el curso
 * escolar. Si funciona, se amplia; si no, se perdieron cuatro meses y no once.
 *
 * **Por que termina en una ilustracion y no en un ejercicio suelto.**
 * El modulo 4 pone al personaje en una escena: composicion, profundidad y luz
 * unificada. Un personaje flotando en blanco se ve a medias, y lo que el
 * alumno ensena en casa es la ilustracion entera.
 *
 * **Por que gira en torno a un personaje y no a un bodegon.** Quien se apunta a
 * esto a los trece anos quiere dibujar SUS personajes. Los fundamentos —forma,
 * luz, color, composicion— se ensenan igual, pero aplicados a lo que de verdad
 * quiere hacer. Un curso que empieza por bodegones pierde a la mitad en el mes
 * uno.
 *
 * **El guino animado del final es un postre, no un plato.** Tres fotogramas
 * de un parpadeo se hacen en veinte minutos y es lo mas compartible que puede
 * llevarse un chico de catorce anos: mueve el boca a boca y abre la puerta a
 * un curso de animacion. Pero NO se vende como aprender a animar. Animar es
 * tiempo y espaciado, son meses, y pide un profesor con ojo entrenado. Un
 * curso que promete movimiento y entrega un parpadeo deja la sensacion de
 * truco, que es justo lo contrario de lo que se busca aqui.
 *
 * Por eso la ultima clase lo llama guino y lo pone despues de exportar la
 * ilustracion: si el tiempo se acaba, se cae el postre y no el proyecto.
 *
 * **El equipo es un requisito, no una recomendacion.** Hace falta un lapiz:
 * con mouse no se puede dibujar. Va dicho en la descripcion publica, como el
 * aviso de memoria en el curso de Blender, y por la misma razon: mejor filtrar
 * en la llamada que perder a una familia en la tercera clase.
 *
 * **No se ata a ninguna aplicacion, y es una decision, no una omision.**
 * Procreate solo existe en iPad. Un curso montado sobre el obliga a que el
 * profesor tenga iPad, y deja fuera a quien dibuje en Android o en computador
 * con tableta grafica. Peor aun: cuando un alumno pregunta "no encuentro este
 * boton", un profesor que esta en otra aplicacion no puede ayudarlo.
 *
 * Asi que se ensenan las TECNICAS y se nombra la funcion, no el menu. Donde
 * una funcion cambia de nombre entre aplicaciones, la clase lo advierte. Eso
 * hace el curso dable desde cualquier equipo y vendible a mas gente.
 *
 * Aun asi la descripcion NOMBRA dos aplicaciones gratuitas, ibisPaint en
 * tableta y Krita en computador. No es contradiccion: no atarse a una
 * aplicacion es una decision pedagogica, pero una familia que lee "usa la que
 * tengas" se queda sin saber que descargar y lo pregunta antes de inscribirse.
 * Dar dos nombres y decir que son gratis quita esa duda y de paso quita la de
 * "cuanto me va a costar el programa".
 *
 * **Y se dice cuantas piezas produce el curso.** Cuatro proyectos, la hoja de
 * personaje y el GIF son seis cosas que el alumno puede ensenar. Decir "una
 * ilustracion completa" era igual de cierto y vendia la mitad. El numero no se
 * infla: son seis, y se cuentan.
 */

export const curso = {
  nombre: 'Ilustración digital',
  /**
   * Como se llamo antes. Sin esto, `--actualizar` buscaria "Ilustración
   * digital", no lo encontraria y crearia un curso duplicado al lado del que
   * ya existe. No es una columna: el importador la usa y la descarta.
   */
  nombresAnteriores: ['Ilustración digital en iPad'],
  descripcion:
    'Aprende a dibujar en digital: 4 módulos de 4 clases, una clase semanal de una hora. Terminas con seis piezas para tu portafolio: cuatro ilustraciones acabadas, la hoja de tu propio personaje con sus expresiones, y un GIF en el que ese personaje guiña un ojo. No se ata a ningún programa y no hay que comprar nada: se enseñan las técnicas y cada estudiante usa una aplicación gratuita —ibisPaint en tableta, Krita en computador, o la que ya use—, así que sirve igual en iPad, en tableta Android o en computador con tableta gráfica. Lo único imprescindible es un lápiz: con mouse no se puede dibujar.',
  duracionMeses: 4,
  edadSugerida: '10 a 16 años',
  orden: 8,
};

export const modulos = [
  {
    numero: 1,
    nombre: 'El lápiz y la pantalla',
    objetivo: 'Perder el miedo a la tableta y terminar el primer dibujo propio.',
    descripcion: 'La herramienta, las capas y la forma de construir un dibujo por partes.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Tu primer trazo',
        objetivo: 'Manejar la aplicación lo justo para empezar a dibujar hoy mismo.',
        contenido:
          'Cada estudiante abre su aplicación de dibujo; quien no tenga ninguna instala una gratuita antes de la clase —ibisPaint en tableta, Krita en computador— y en los primeros minutos se comprueba que a todos les funcione el lápiz. Se recorren juntos los cuatro sitios que todas comparten: lienzo, pinceles, borrador y deshacer. Se localiza el atajo de deshacer de cada uno y se practica hasta hacerlo sin pensar, porque es el que más se usa. Presión e inclinación del lápiz, que es lo que separa un trazo de una raya. Se garabatea diez minutos sin intención ninguna: hoy la mano pierde el miedo, no se busca que salga bonito.',
        conceptosClave: ['lienzo', 'pincel', 'presión', 'deshacer'],
      },
      {
        numeroClase: 2,
        nombre: 'Capas: lo que lo cambia todo',
        objetivo: 'Entender por qué dibujar en digital no es dibujar en papel.',
        contenido:
          'Capas como hojas transparentes apiladas: el boceto debajo, la línea encima, el color detrás. Crear, ordenar, esconder y bajar la opacidad, que en toda aplicación de dibujo está en el mismo panel aunque cambie de sitio. Se dibuja lo mismo en una sola capa y en cuatro, y se intenta cambiar solo el color del pelo en cada versión. La diferencia convence sola.',
        conceptosClave: ['capa', 'opacidad', 'orden', 'no destructivo'],
      },
      {
        numeroClase: 3,
        nombre: 'Primero las formas, después los detalles',
        objetivo: 'Construir un dibujo de lo grande a lo pequeño.',
        contenido:
          'Todo lo que se dibuja cabe en círculos, cuadrados y triángulos: se descomponen una taza, un gato y una persona en esas formas. El error que hoy se corrige para siempre: empezar por el ojo y descubrir que no cabe la cara. Se bloquea en una capa y se refina en otra encima.',
        conceptosClave: ['formas básicas', 'proporción', 'boceto', 'construcción'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: tu primer dibujo terminado',
        objetivo: 'Llevar un dibujo de boceto a terminado y exportarlo.',
        contenido:
          'Cada estudiante elige algo sencillo que le guste —una fruta, una mascota, un objeto suyo— y lo lleva entero: boceto, línea limpia y color plano. Se exporta como imagen y se comparte con el grupo. Primera lección de terminar: un dibujo acabado enseña más que diez empezados.',
        conceptosClave: ['entintado', 'color plano', 'exportar', 'terminar'],
      },
    ],
  },
  {
    numero: 2,
    nombre: 'Luz, color y volumen',
    objetivo: 'Que lo dibujado deje de verse plano.',
    descripcion: 'Sombras, paletas y las mezclas que dan profundidad.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'De dónde viene la luz',
        objetivo: 'Dar volumen con una sombra bien puesta.',
        contenido:
          'Se decide una sola fuente de luz y se dibuja la sombra que le corresponde: la propia y la que proyecta. Una esfera, un cubo y un cilindro iluminados desde cuatro lados distintos. La regla que más rápido mejora un dibujo: si la luz viene de todas partes, no viene de ninguna y todo se ve plano.',
        conceptosClave: ['fuente de luz', 'sombra propia', 'sombra proyectada', 'volumen'],
      },
      {
        numeroClase: 2,
        nombre: 'Colores que se llevan bien',
        objetivo: 'Elegir una paleta en vez de ir tomando colores sueltos.',
        contenido:
          'Tono, saturación y brillo con el selector en la mano. Paletas por cercanía y por contraste, y la proporción que ordena casi todo: un color manda, otro acompaña, un tercero acentúa. Se colorea el mismo dibujo con tres paletas y se compara el resultado.',
        conceptosClave: ['paleta', 'saturación', 'contraste', 'color dominante'],
      },
      {
        numeroClase: 3,
        nombre: 'Pintar sin salirse',
        objetivo: 'Colorear rápido y limpio con las ayudas del digital.',
        contenido:
          'Pintar la sombra encima del color sin salirse ni una vez. La función existe en todas las aplicaciones y en cada una se llama distinto —máscara de recorte, capa de recorte, bloquear transparencia, alfa—, así que primero se busca dónde está en la de cada uno y se anota. Modos de fusión en su versión útil: multiplicar para sombra, añadir o trama para luz, explicados por lo que hacen y no por su nombre. La diferencia en velocidad se nota en la misma clase.',
        conceptosClave: ['máscara de recorte', 'bloquear transparencia', 'multiplicar'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: algo con luz propia',
        objetivo: 'Aplicar luz y color a un dibujo completo.',
        contenido:
          'Una escena pequeña con una luz clara: una lámpara de noche, una fogata, una ventana al atardecer. Se entrega con su boceto al lado, para ver el camino. Se comentan los trabajos del grupo con una regla: primero qué funciona, después qué cambiarías.',
        conceptosClave: ['escena', 'ambiente', 'proyecto', 'crítica'],
      },
    ],
  },
  {
    numero: 3,
    nombre: 'Tu personaje',
    objetivo: 'Diseñar y terminar un personaje propio, listo para enseñar.',
    descripcion: 'Proporciones, expresión, pose y acabado final.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Cómo se arma una persona',
        objetivo: 'Dibujar un cuerpo que se sostenga, sin estudiar anatomía.',
        contenido:
          'El cuerpo en figuras simples: el truco de contar cabezas para las proporciones, y cómo cambiarlas a propósito para un estilo más infantil o más realista. Se dibujan seis muñecos de palo en poses distintas, en dos minutos cada uno. Hoy no importa que estén bonitos.',
        conceptosClave: ['proporción', 'canon', 'esqueleto', 'estilo'],
      },
      {
        numeroClase: 2,
        nombre: 'La cara y lo que dice',
        objetivo: 'Dibujar expresiones que se entiendan sin texto.',
        contenido:
          'Dónde van los ojos, la nariz y la boca, y qué pasa al moverlos. Las cuatro expresiones que más se usan —alegría, enfado, sorpresa, tristeza— y cuánto cambia una cara moviendo solo las cejas. Se dibuja la misma cara con cuatro ánimos y los compañeros adivinan cuál es cuál.',
        conceptosClave: ['rasgos', 'expresión', 'cejas', 'comunicar'],
      },
      {
        numeroClase: 3,
        nombre: 'Pose y silueta',
        objetivo: 'Que el personaje se reconozca aunque esté todo negro.',
        contenido:
          'Se rellena un dibujo de negro y se comprueba si sigue entendiéndose qué está haciendo. La línea de acción: una curva que atraviesa el cuerpo y hace que una pose parezca viva en vez de tiesa. Se corrigen las poses de la clase anterior con eso en mano.',
        conceptosClave: ['silueta', 'línea de acción', 'pose', 'lectura'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: tu personaje terminado',
        objetivo: 'Cerrar el personaje con línea, color y luz.',
        contenido:
          'Personaje completo sobre fondo liso, más una hoja con tres expresiones suyas, como las fichas de los estudios de animación. Se exporta en buena calidad y se guarda bien: es el personaje que va a protagonizar la ilustración final del curso, así que conviene dejarlo en capas y no aplanado.',
        conceptosClave: ['ficha de personaje', 'acabado', 'guardar en capas'],
      },
    ],
  },
  {
    numero: 4,
    nombre: 'Tu personaje en su mundo',
    objetivo: 'Pasar de un dibujo suelto a una ilustración completa, con escena y atmósfera.',
    descripcion: 'Composición, profundidad y el proyecto final del curso.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Dónde poner las cosas',
        objetivo: 'Colocar al personaje en el lienzo con intención.',
        contenido:
          'Un dibujo centrado y mirando al frente aburre: se prueban el mismo personaje en el centro, a un lado y cortado por el borde, y se compara. La regla de los tercios, el punto al que va el ojo primero, y dejar aire hacia donde el personaje mira. Ejercicio: cuatro encuadres del mismo dibujo y se vota cuál cuenta más.',
        conceptosClave: ['encuadre', 'regla de los tercios', 'punto focal', 'aire'],
      },
      {
        numeroClase: 2,
        nombre: 'Que se vea el fondo lejos',
        objetivo: 'Dar profundidad sin estudiar perspectiva.',
        contenido:
          'Tres trucos que funcionan sin una sola línea de fuga: lo que tapa está delante, lo lejano se ve más pequeño, y lo que está al fondo pierde contraste y se aclara. Se separa la escena en tres planos y cada uno va en su capa. Un paisaje sencillo pasa de plano a profundo en una clase.',
        conceptosClave: ['planos', 'superposición', 'perspectiva atmosférica'],
      },
      {
        numeroClase: 3,
        nombre: 'Que todo parezca del mismo sitio',
        objetivo: 'Unir personaje y fondo para que no parezcan pegados.',
        contenido:
          'El error que delata una ilustración armada por partes: el personaje recortado encima de un fondo que no tiene nada que ver. Se arregla con tres cosas, la misma luz para los dos, un color de ambiente que se pose sobre todo, y la sombra del personaje en el suelo. Se ve el antes y el después del mismo trabajo.',
        conceptosClave: ['luz coherente', 'color de ambiente', 'sombra de contacto'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto final, guiño animado y estreno',
        objetivo: 'Cerrar la ilustración, darle un primer movimiento y presentarla.',
        contenido:
          'La ilustración llega casi terminada de la clase anterior: aquí se le dan los últimos retoques y se exporta en buena calidad. Después, el regalo de despedida: el personaje parpadea. Tres dibujos de los ojos —abiertos, a medias, cerrados— sobre la misma ilustración, y se exportan como GIF. Quien tenga una aplicación con línea de tiempo lo hace ahí; quien no, exporta las tres imágenes y las junta en cualquier montador de GIF gratuito del navegador. Se cierra con la sesión abierta a las familias: cada estudiante presenta su ilustración, la enseña moviéndose y cuenta de dónde salió el personaje y qué le costó más.',
        conceptosClave: ['ilustración completa', 'fotograma', 'bucle', 'exportar', 'presentar'],
      },
    ],
  },
];

export default { curso, modulos };
