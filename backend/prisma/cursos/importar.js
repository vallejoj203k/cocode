/**
 * Importa un curso completo —curso, modulos y clases— desde un fichero de
 * datos de esta carpeta.
 *
 *   node prisma/cursos/importar.js unity
 *
 * **Por que no va en el seed.** El seed siembra el curriculo base y corre en
 * cada despliegue. Un curso nuevo es contenido del negocio, no de la
 * aplicacion: si viviera en el seed, borrarlo desde la plataforma lo
 * resucitaria en el siguiente despliegue, que es justo el problema que ya nos
 * costo un rato con los datos de ejemplo.
 *
 * **Es idempotente y no pisa lo editado.** Si el curso ya existe no lo
 * duplica, y los modulos y clases que ya estan se dejan como esten: una vez
 * importado, manda la plataforma. Volver a ejecutarlo solo anade lo que falte,
 * asi que sirve tambien para completar un curso a medias.
 *
 * **Salvo con --actualizar**, que invierte esa regla a proposito:
 *
 *   node prisma/cursos/importar.js ilustracion --actualizar
 *
 * Entonces manda el fichero y se reescriben el nombre, la descripcion, la
 * duracion y los textos de modulos y clases que ya existian. Hizo falta porque
 * un curso cambia despues de importarlo —le crecen modulos, se le corrige el
 * nombre— y sin esto la unica salida era borrarlo y reimportarlo, lo que se
 * lleva por delante a los alumnos matriculados.
 *
 * Nunca borra nada: ni modulos, ni clases, ni los precios, que los pone el
 * administrador en la plataforma y el fichero no conoce.
 *
 * **Y por eso existe `nombresAnteriores`.** Si el fichero renombra el curso,
 * buscarlo por su nombre nuevo no lo encontraria y crearia un duplicado. Con
 * la lista de nombres viejos lo localiza y lo renombra.
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const argumentos = process.argv.slice(2);
const actualizar = argumentos.includes('--actualizar');
const nombreFichero = argumentos.find((a) => !a.startsWith('--'));

if (!nombreFichero) {
  console.error('\nFalta el curso que hay que importar.\n');
  console.error('  Uso:  node prisma/cursos/importar.js <curso> [--actualizar]');
  console.error('  Ej.:  node prisma/cursos/importar.js unity');
  console.error('        node prisma/cursos/importar.js unity --actualizar\n');
  process.exit(1);
}

async function main() {
  let datos;
  try {
    datos = await import(`./${nombreFichero}.js`);
  } catch {
    console.error(`\nNo encuentro el curso "${nombreFichero}" en prisma/cursos/.\n`);
    process.exit(1);
  }

  const { curso: definicion, modulos } = datos;
  if (!definicion?.nombre || !Array.isArray(modulos)) {
    console.error(`\nEl fichero ${nombreFichero}.js no exporta { curso, modulos }.\n`);
    process.exit(1);
  }

  // `nombresAnteriores` no es una columna: es solo para encontrarlo.
  const { nombresAnteriores = [], ...campos } = definicion;

  // Se busca por nombre porque es lo que ve el admin en la plataforma; si ya lo
  // creo a mano, lo completamos en vez de dejarle dos cursos iguales. Y por los
  // nombres viejos, para que un renombrado no acabe en dos cursos.
  const existente = await prisma.course.findFirst({
    where: { nombre: { in: [campos.nombre, ...nombresAnteriores] } },
  });

  let curso;
  if (!existente) {
    curso = await prisma.course.create({ data: campos });
    console.log(`Curso creado: "${curso.nombre}"`);
  } else if (actualizar) {
    curso = await prisma.course.update({ where: { id: existente.id }, data: campos });
    console.log(`Curso actualizado: "${curso.nombre}"`);
    if (existente.nombre !== curso.nombre) {
      console.log(`  renombrado: "${existente.nombre}" → "${curso.nombre}"`);
      console.log('  ojo: su dirección pública cambia, los enlaces viejos dejan de servir');
    }
  } else {
    curso = existente;
    console.log(`Curso ya existente: "${curso.nombre}"`);
  }

  let modulosNuevos = 0;
  let clasesNuevas = 0;
  let modulosAlDia = 0;
  let clasesAlDia = 0;

  for (const modulo of modulos) {
    const yaEstaba = await prisma.module.findUnique({
      where: { courseId_numero: { courseId: curso.id, numero: modulo.numero } },
    });

    const datosModulo = {
      nombre: modulo.nombre,
      objetivo: modulo.objetivo,
      descripcion: modulo.descripcion,
      orden: modulo.numero,
    };

    let registro;
    if (!yaEstaba) {
      registro = await prisma.module.create({
        data: { courseId: curso.id, numero: modulo.numero, ...datosModulo },
      });
      modulosNuevos += 1;
    } else if (actualizar) {
      registro = await prisma.module.update({ where: { id: yaEstaba.id }, data: datosModulo });
      modulosAlDia += 1;
    } else {
      registro = yaEstaba;
    }

    for (const clase of modulo.clases) {
      const claseExistente = await prisma.class.findUnique({
        where: { moduleId_numeroClase: { moduleId: registro.id, numeroClase: clase.numeroClase } },
      });
      const datosClase = {
        nombre: clase.nombre,
        objetivo: clase.objetivo,
        contenido: clase.contenido,
        conceptosClave: clase.conceptosClave ?? [],
        ...(clase.duracionMinutos ? { duracionMinutos: clase.duracionMinutos } : {}),
      };

      if (claseExistente) {
        if (!actualizar) continue;
        await prisma.class.update({ where: { id: claseExistente.id }, data: datosClase });
        clasesAlDia += 1;
        continue;
      }

      await prisma.class.create({
        data: { moduleId: registro.id, numeroClase: clase.numeroClase, ...datosClase },
      });
      clasesNuevas += 1;
    }
  }

  const [totalModulos, totalClases] = await Promise.all([
    prisma.module.count({ where: { courseId: curso.id } }),
    prisma.class.count({ where: { module: { courseId: curso.id } } }),
  ]);

  console.log(`  añadidos: ${modulosNuevos} módulos, ${clasesNuevas} clases`);
  if (actualizar) console.log(`  actualizados: ${modulosAlDia} módulos, ${clasesAlDia} clases`);
  console.log(`  el curso queda con ${totalModulos} módulos y ${totalClases} clases`);
  // El aviso sale SIEMPRE que el curso ya existia y no se pidio actualizar,
  // aunque se hayan anadido modulos. Es justo entonces cuando queda a medias:
  // modulos nuevos con el nombre y la descripcion viejos.
  if (existente && !actualizar) {
    console.log('\n  Se dejó intacto lo que ya estaba: nombre, descripción, duración y los');
    console.log('  textos de los módulos y clases que ya existían.');
    console.log('  Si el fichero cambió y quieres que mande él, repite con --actualizar.');
  }
  console.log('\nListo. Ya aparece en Currículo y en la portada pública.');
}

main()
  .catch((e) => {
    console.error('\nNo se pudo importar el curso:\n', e.message);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
