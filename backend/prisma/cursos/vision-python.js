/**
 * Visión por computador para "Python desde 0", módulo 10.
 *
 * **Esto es un fichero PARCIAL, y es a propósito.** "Python desde 0" no vive
 * en el repositorio: se creó a mano en la plataforma. Reescribir el curso
 * entero aquí para poder tocar un módulo significaria pisar diez módulos que
 * alguien escribió, y perder lo que no supiera copiar bien.
 *
 * Como el importador busca el curso por nombre y recorre los módulos por su
 * número, un fichero que solo declara el módulo 10 actualiza ese y deja los
 * otros diez intactos:
 *
 *   node prisma/cursos/importar.js vision-python --actualizar
 *
 * Sin `--actualizar` no haría nada, porque el módulo 10 ya existe.
 *
 * **Por qué el módulo 10 y no uno nuevo.** Ese módulo ya era "Librerías y
 * módulos", y OpenCV es exactamente eso: una librería. Así la visión por
 * computador no se añade encima del temario, sino que convierte una clase
 * abstracta —qué es una librería y cómo se importa— en una donde se ve el
 * resultado en pantalla. Y queda justo antes del proyecto final, que es donde
 * el alumno puede usarla.
 *
 * **La cámara es opcional, y eso manda en el diseño.** Un portátil del colegio
 * puede tener la cámara bloqueada, y hay familias donde el computador es
 * compartido. Todo el módulo funciona sobre fotos que el alumno ya tiene; la
 * cámara en vivo es el extra de la última clase, no el requisito.
 *
 * **Y la instalación puede fallar.** `pip install` necesita permisos que un
 * equipo del colegio a veces no da. Por eso la primera clase lleva la salida
 * de emergencia incorporada: el mismo código corre en el navegador sin
 * instalar nada.
 */

export const curso = {
  nombre: 'Python desde 0',
};

export const modulos = [
  {
    numero: 10,
    nombre: 'Librerías: enséñale a ver a tu programa',
    objetivo:
      'Usar una librería ajena para que el programa abra imágenes, las entienda como números y encuentre cosas dentro de ellas.',
    descripcion:
      'Qué es una librería y cómo se instala, con la excusa más vistosa que hay: visión por computador.',
    clases: [
      {
        numeroClase: 1,
        nombre: 'Código que no escribiste tú',
        objetivo: 'Instalar una librería y conseguir que Python abra una foto.',
        contenido:
          'Una librería es código que alguien ya resolvió para que tú no tengas que hacerlo: nadie escribe desde cero el leer un archivo JPG. Se instala OpenCV con pip, se importa, y en cinco líneas el programa abre una foto del propio alumno y la muestra en una ventana. Se explica la diferencia entre la librería estándar —que ya viene— y las que hay que instalar. Si pip falla por permisos del equipo, se pasa al mismo código en un cuaderno del navegador, sin instalar nada: la clase no se cae por un portátil con candado.',
        conceptosClave: ['librería', 'pip', 'import', 'dependencia'],
      },
      {
        numeroClase: 2,
        nombre: 'Una imagen son números',
        objetivo: 'Entender que una foto es una lista de listas, y manipularla como tal.',
        contenido:
          'Se imprime el tamaño de la imagen y aparece algo conocido: filas, columnas y tres valores por píxel. Es la lista de listas del módulo 4, pero gigante. Se lee el color de un píxel concreto, se cambia a mano, se recorta un trozo con los mismos cortes de lista que ya conocen, y se reduce el tamaño. El momento de la clase: pintar un cuadrado de color sobre la foto escribiendo un bucle anidado, que es el módulo 3 aplicado a algo que se ve.',
        conceptosClave: ['píxel', 'matriz', 'canales de color', 'recorte'],
      },
      {
        numeroClase: 3,
        nombre: 'Que el programa encuentre algo',
        objetivo: 'Detectar caras en una foto y entender que no es magia.',
        contenido:
          'Pasar a grises, difuminar y sacar los bordes: tres transformaciones que preparan la imagen y que se ven una al lado de otra. Después, detectar caras con un clasificador ya entrenado que viene con la librería, y dibujar un rectángulo sobre cada una. Se prueba con fotos de grupo y se buscan sus fallos a propósito —de perfil, con poca luz, de espaldas—, porque entender dónde falla es lo que separa usar la herramienta de creer en ella. No es "la computadora piensa": es un modelo que alguien entrenó con miles de fotos, y se dice así.',
        conceptosClave: ['escala de grises', 'desenfoque', 'bordes', 'clasificador entrenado'],
      },
      {
        numeroClase: 4,
        nombre: 'Proyecto: un programa que ve',
        objetivo: 'Construir algo propio que reaccione a lo que hay en una imagen.',
        contenido:
          'Cada estudiante elige: ponerle gafas o sombrero a las caras que detecte, contar cuántas personas hay en cada foto de una carpeta, o censurar las caras difuminándolas. Se trabaja sobre fotos suyas. Quien tenga cámara y la pueda usar lo hace en vivo, con la imagen de la cámara en lugar del archivo — son dos líneas distintas y el resto del programa es el mismo, que es justo la lección. Se presenta al grupo y se guarda para el proyecto final.',
        conceptosClave: ['proyecto', 'cámara', 'reutilizar código', 'presentar'],
      },
    ],
  },
];

export default { curso, modulos };
