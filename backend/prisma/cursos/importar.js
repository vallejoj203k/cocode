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
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const nombreFichero = process.argv[2];

if (!nombreFichero) {
  console.error('\nFalta el curso que hay que importar.\n');
  console.error('  Uso:  node prisma/cursos/importar.js <curso>');
  console.error('  Ej.:  node prisma/cursos/importar.js unity\n');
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

  // Se busca por nombre porque es lo que ve el admin en la plataforma; si ya lo
  // creo a mano, lo completamos en vez de dejarle dos cursos iguales.
  const existente = await prisma.course.findFirst({ where: { nombre: definicion.nombre } });
  const curso = existente
    ? existente
    : await prisma.course.create({ data: definicion });

  console.log(existente ? `Curso ya existente: "${curso.nombre}"` : `Curso creado: "${curso.nombre}"`);

  let modulosNuevos = 0;
  let clasesNuevas = 0;

  for (const modulo of modulos) {
    const yaEstaba = await prisma.module.findUnique({
      where: { courseId_numero: { courseId: curso.id, numero: modulo.numero } },
    });

    const registro =
      yaEstaba ??
      (await prisma.module.create({
        data: {
          courseId: curso.id,
          numero: modulo.numero,
          nombre: modulo.nombre,
          objetivo: modulo.objetivo,
          descripcion: modulo.descripcion,
          orden: modulo.numero,
        },
      }));
    if (!yaEstaba) modulosNuevos += 1;

    for (const clase of modulo.clases) {
      const claseExistente = await prisma.class.findUnique({
        where: { moduleId_numeroClase: { moduleId: registro.id, numeroClase: clase.numeroClase } },
      });
      if (claseExistente) continue;

      await prisma.class.create({
        data: {
          moduleId: registro.id,
          numeroClase: clase.numeroClase,
          nombre: clase.nombre,
          objetivo: clase.objetivo,
          contenido: clase.contenido,
          conceptosClave: clase.conceptosClave ?? [],
          ...(clase.duracionMinutos ? { duracionMinutos: clase.duracionMinutos } : {}),
        },
      });
      clasesNuevas += 1;
    }
  }

  const [totalModulos, totalClases] = await Promise.all([
    prisma.module.count({ where: { courseId: curso.id } }),
    prisma.class.count({ where: { module: { courseId: curso.id } } }),
  ]);

  console.log(`  añadidos: ${modulosNuevos} módulos, ${clasesNuevas} clases`);
  console.log(`  el curso queda con ${totalModulos} módulos y ${totalClases} clases`);
  console.log('\nListo. Ya aparece en Currículo y en la portada pública.');
}

main()
  .catch((e) => {
    console.error('\nNo se pudo importar el curso:\n', e.message);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
