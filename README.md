# Logic Plus — Plataforma de cursos

Plataforma web para gestionar una escuela de programación para niños. **Cada curso enseña un
lenguaje distinto** y tiene su propio currículo, sus propios grupos y su propio avance.

El primero fue Python desde cero para niños de 8 a 10 años —11 meses, una clase de una hora por
semana, en **11 módulos de 4 clases** (44 clases)—, pero nada en la plataforma está atado a ese
curso ni a ese lenguaje: los cursos se crean desde la interfaz, sin tocar código.

Centraliza el currículo, la gestión de usuarios por rol, el seguimiento del avance y la
asistencia de cada estudiante, el buzón de sugerencias y el control financiero del negocio.

---

## Stack

| Capa           | Tecnología                                    |
| -------------- | --------------------------------------------- |
| Frontend       | React 18 + Vite + Tailwind CSS + React Router  |
| Backend        | Node.js + Express 4                           |
| Base de datos  | PostgreSQL + Prisma ORM                       |
| Autenticación  | JWT + middleware de autorización por rol      |
| Despliegue     | Railway (backend, frontend y Postgres)        |

Monorepo con workspaces de npm: `backend/` y `frontend/`.

---

## Puesta en marcha local

Requisitos: Node.js 20+ y una base PostgreSQL accesible.

```bash
# 1. Dependencias (instala backend y frontend)
npm install

# 2. Configuración
cp .env.example backend/.env       # ajusta DATABASE_URL y JWT_SECRET

# 3. Base de datos: crea las tablas y siembra el currículo
npm run db:migrate
npm run db:seed

# 4. Levantar backend (:4000) y frontend (:5173) a la vez
npm run dev
```

Abre <http://localhost:5173>. El proxy de Vite envía `/api` al backend, así que no hay que
configurar CORS en desarrollo.

### Cuentas que crea el seed

| Rol                   | Correo                        | Contraseña  |
| --------------------- | ----------------------------- | ----------- |
| Administrador         | `admin@pythonkids.com`        | `Admin123*` |
| Tutor                 | `ana.tutora@pythonkids.com`   | `Demo1234*` |
| Tutor                 | `carlos.tutor@pythonkids.com` | `Demo1234*` |
| Estudiante / acudiente| `familia.gomez@correo.com`    | `Demo1234*` |

> Esas cuentas solo existen con **`SEED_DEMO=true`**, que es lo que trae `.env.example` para
> desarrollo. Sin esa variable el seed crea únicamente el currículo y la cuenta de administrador:
> **inventar datos es lo raro, así que hay que pedirlo**. En producción no la pongas, y cambia la
> contraseña del admin al primer ingreso.

---

## Roles y permisos

| Acción                                 | Admin | Tutor             | Vendedor         | Estudiante/Acudiente |
| -------------------------------------- | :---: | :---------------: | :--------------: | :------------------: |
| Ver currículo                          |  ✅   | ✅ (solo lectura) | ✅ (solo lectura) | ✅ (solo lectura)    |
| Crear y editar cursos                  |  ✅   | ❌                | ❌               | ❌                   |
| Editar módulos y clases                |  ✅   | ❌                | ❌               | ❌                   |
| Gestionar usuarios                     |  ✅   | ❌                | ❌               | ❌                   |
| Gestionar estudiantes y grupos         |  ✅   | ❌                | ❌               | ❌                   |
| Ver estudiantes                        | todos | solo sus grupos   | todos            | solo sus hijos       |
| Registrar avance de clases             |  ✅   | ✅ (sus grupos)   | ❌               | ❌                   |
| Tomar asistencia y dejar observaciones |  ✅   | ✅ (sus grupos)   | ❌               | ❌                   |
| Ver su propio avance y asistencia      |  ✅   | ✅                | —                | ✅                   |
| Enviar sugerencias                     |  ✅   | ✅                | ❌               | ✅                   |
| Responder sugerencias                  |  ✅   | ❌                | ❌               | ❌                   |
| Atender interesados                    |  ✅   | ❌                | ✅               | ❌                   |
| Crear la cuenta de una familia         |  ✅   | ❌                | ✅ (desde el interesado) | ❌            |
| Registrar pagos                        |  ✅   | ❌                | ✅               | ❌                   |
| Balance, gastos y cartera              |  ✅   | ❌                | ❌               | ❌                   |

El control se aplica en el backend (middleware `authorize` + filtros por rol en cada
consulta), no solo en la interfaz: entrar por URL directa a una sección ajena devuelve 403.

### La clase online

Las clases se dictan por videollamada, y la plataforma guarda el enlace para que nadie tenga
que reenviarlo cada semana:

- El admin pone el **enlace de la clase virtual** al crear o editar el grupo (una sala fija de
  Meet o Zoom, la misma todas las semanas).
- El estudiante ve un botón grande **"🎥 Entrar a mi clase"** en su panel, junto al avance de
  ese curso. Si aún no hay enlace, se le explica en vez de dejar un hueco.
- El tutor tiene el mismo botón en su panel y en el detalle del grupo.

El enlace se valida como URL en el formulario y también en el servidor.

### De visitante a estudiante

La raíz `/` es **pública**: presenta los cursos y recoge un teléfono al que llamar. No pide crear
una cuenta, porque una cuenta sin pago confirmado no le sirve a nadie.

Es una página de venta con su propio aire —tipografía Manrope, paleta `logic`, entradas animadas y
una mascota que hace acrobacias según se baja— separada a propósito del resto: la portada convence
una vez, la plataforma se usa cada semana. Los estilos de una no deben arrastrar a la otra.

Tres cosas que **no** son decorativas:

- **Los cursos salen de la base de datos**, no del diseño. Las tarjetas y el desplegable se llenan
  con `/api/public/courses`, y el botón *Quiero información* de cada tarjeta baja al formulario con
  ese curso ya elegido. Crear un curso desde la plataforma lo publica en la portada.
- **`prefers-reduced-motion` se respeta.** Quien pide en su sistema que no le muevan la pantalla no
  recibe bloques volando ni un monigote dando volteretas: hay personas a las que eso les marea. Todo
  queda quieto **y visible** — una animación que no arranca nunca debe esconder el texto.
- **El número de WhatsApp es configuración** (`WHATSAPP_NUMERO`, solo dígitos con indicativo). Sin
  esa variable no se dibuja ningún botón de WhatsApp: es mejor no ofrecer un canal que llevar a un
  número que no existe.

```
Visitante deja sus datos en /   →   Lead (NUEVO)
  · o lo apunta el equipo       →   Lead (NUEVO)
Vendedor llama                  →   Lead (CONTACTADO)
Confirma el pago                →   crea User + Student + acceso al curso, Lead (INSCRITO)
Familia entra por /soy-estudiante y ya ve su curso
```

**Los interesados entran por dos puertas.** La del formulario público, y **+ Añadir interesado**
en la propia página, para los contactos que no salen de la web: el conocido al que se va a
llamar, el papá que preguntó por WhatsApp, el recomendado. Sin esa segunda puerta esas llamadas
se gestionan en una nota del móvil, que es donde se pierde el seguimiento.

El alta a mano se parece a la del formulario con dos diferencias deliberadas:

- **El curso es opcional.** Quien entra por la web llegó buscando un curso concreto; a un
  conocido se le apunta antes de saber cuál le encaja.
- **Avisa de los duplicados.** Antes de crear compara el teléfono **por sus dígitos**, así que
  `300 123 4567` y `3001234567` son el mismo número y responde `409` nombrando a quien ya está
  en la lista. Llamar dos veces a la misma persona para venderle lo mismo es peor que no
  llamarla.

Solo lo ven y lo usan Admin y Vendedor; una cuenta de familia recibe `403`.

El paso de conversión crea **la cuenta, la ficha del niño y su acceso al curso en una sola
operación** dentro de una transacción. Es a propósito: los estados a medias (cuenta sin niño,
niño sin cuenta) eran la causa más común de "asigné el curso y la familia no ve nada".

Un interesado se guarda en la tabla `leads`, no en `users`: quien nunca se matricule no ensucia
la lista de cuentas ni puede iniciar sesión.

**El formulario está abierto a internet**, así que tiene tres frenos: validación en el servidor,
un límite de 10 envíos por hora desde la misma IP, y un campo trampa invisible que solo rellenan
los bots — a esos se les responde `201` igual que a una persona, porque decirles que fueron
rechazados solo les enseña a ajustar el siguiente intento.

Lo público **no filtra el currículo**: `/api/public/courses` devuelve nombre, descripción, edad y
cuántos módulos tiene cada curso, nunca sus clases ni su contenido.

El rol **Vendedor** se crea desde *Usuarios → + Nuevo usuario*. Ve Interesados, Estudiantes,
Currículo y Pagos; el balance, los gastos, la cartera y la gestión de usuarios le responden `403`
aunque llame a la API directamente.

### Dos entradas

La plataforma tiene dos pantallas de acceso a la misma cuenta y contraseña:

Desde la portada pública, el botón **Entrar** lleva a `/soy-estudiante`: quien llega ahí es una
familia. El equipo entra por el enlace del pie de página.

| Ruta              | Para quién                | Cómo es                                              |
| ----------------- | ------------------------- | ---------------------------------------------------- |
| `/login`          | administradores, tutores y vendedores | Formulario compacto, el de siempre         |
| `/soy-estudiante` | estudiantes               | Texto grande, lenguaje sencillo y botón de ver la contraseña, porque la usa el niño (8-10 años) por su cuenta |

Cada pantalla enlaza a la otra, así que nadie queda atrapado en la puerta equivocada.

El reparto **no es cosmético**: el login envía el campo `portal` y el backend rechaza con 403
a quien no corresponda, de modo que un tutor no llega a entrar por la puerta de los niños y
no hace falta expulsarlo después de haber iniciado sesión. La app también recuerda por qué
puerta se entró: al cerrar sesión o al caducar el token, el niño vuelve a `/soy-estudiante` y
no a la pantalla del equipo.

---

## Marca e iconos

**No se usan emojis en la interfaz.** Se dibujan con [lucide-react](https://lucide.dev), de trazo
y heredando el color del texto, y todos pasan por `frontend/src/components/Icono.jsx`.

Ese fichero los nombra por lo que significan (`estudiantes`, `bloqueado`, `interesados`), no por
cómo se dibujan (`Baby`, `Lock`, `ContactRound`). Así cambiar el icono de un concepto se hace en
un sitio, y los componentes lo reciben como texto:

```jsx
<Tarjeta titulo="Interesados nuevos" valor={5} icono="pendiente" />
<Icono nombre="telefono" size={16} />
```

Un nombre que no exista **no dibuja nada**: un hueco se nota y se corrige, un icono equivocado
pasa desapercibido.

### Dónde va el logo

> Ahora mismo `logo.svg` es un **marcador de posición**: el diseño de marca se usa como fondo
> (`background.svg`), y a tamaño de pestaña no se lee. Cuando tengas un logo pensado para
> tamaños pequeños, sustitúyelo.

Todo sale de un único fichero, **`frontend/public/logo.svg`**. Sustitúyelo por el tuyo con el
mismo nombre y no hay que tocar código: se actualizan a la vez la barra lateral, la cabecera
móvil, las dos pantallas de acceso, la portada pública y el icono de la pestaña del navegador.

En escritorio se dibuja más grande, donde sobra sitio y una marca pequeña se pierde. El salto lo
da la clase `.logo-img` de `index.css` a partir de 1024 px de ancho:

| Dónde                  | Móvil | Escritorio |
| ---------------------- | ----- | ---------- |
| Cabecera móvil         | 28 px | —          |
| Barra lateral          | —     | 52 px      |
| Portada pública        | 38 px | 56 px      |
| Entrada del equipo     | 64 px | 88 px      |
| Entrada de estudiantes | 88 px | 120 px     |
| Pestaña del navegador  | 16–32 px          ||

Los dos tamaños viajan como variables CSS desde el componente `Logo` y no como clases de
Tailwind, porque Tailwind las genera leyendo el código y aquí los números son parámetros.

**Cómo debe ser el fichero:**

- **SVG**, cuadrado, con `viewBox="0 0 64 64"`. Al ser vectorial sirve para los 16 px de la
  pestaña y para los 88 px de la entrada de los niños sin verse borroso.
- **Sin fondo blanco**: se muestra sobre fondos claros y sobre el degradado de la entrada de
  estudiantes. Si tu marca necesita fondo, píntalo dentro del propio SVG (como hace el
  marcador de posición actual, con un `rect` redondeado).
- Que **se lea a 16 px**. Un logo con texto pequeño o mucho detalle se convierte en una mancha
  en la pestaña del navegador. Si tu logo tiene versión completa y versión reducida, usa aquí la
  reducida.

### El fondo

Aparte del logo hay una **marca de agua**, en `frontend/public/background.svg`. Se dibuja detrás
del contenido en la portada pública y en las dos pantallas de acceso. Sustituye ese fichero por el
tuyo, con el mismo nombre, y listo.

No se pinta como fondo del contenedor sino en una capa aparte
(`frontend/src/components/Fondo.jsx`), y eso importa:

- La transparencia afecta **solo a la imagen**. Puesta en el contenedor arrastraría también al
  texto y a los formularios.
- Lleva `pointer-events: none`, así que **nunca puede robar un clic** por muy grande que sea.
- Lleva `aria-hidden`, así que los lectores de pantalla la ignoran: es decoración, no información.

Dos ajustes, ambos al principio de `Fondo.jsx`:

| Constante    | Por defecto | Qué hace                                                          |
| ------------ | ----------- | ----------------------------------------------------------------- |
| `OPACIDAD`   | `0.07`      | Cuánto se ve. Por debajo de `0.10` el texto encima se lee cómodo.  |
| `SATURACION` | `0.55`      | Rebaja el color. Un logo a plena saturación cansa la vista de fondo. |

Y un parámetro por pantalla: `<Fondo variante="repetido" />` lo pone en mosaico, útil si tu dibujo
es un motivo pequeño. Sin él se coloca **una sola vez y completo** (`background-size: contain`),
que funciona igual con un dibujo vertical que con uno horizontal.

> **Cuidado con el peso.** La portada es pública y muchas familias la abrirán con datos móviles,
> así que el fondo se descarga antes de que puedan dejarte su teléfono. Los ficheros que salen de
> vectorizar una imagen traen coordenadas con 8 decimales y pesan de más: redondearlas a un
> decimal no cambia nada a simple vista y aquí quitó el 41 % (1,2 MB → 736 KB). Si subes un dibujo
> nuevo, mira cuánto ocupa.

La marca de agua **no se usa dentro de la plataforma** (paneles, tablas, currículo): ahí la
pantalla ya está llena de datos y cualquier cosa detrás resta legibilidad. Si la quieres también
ahí, se añade en el componente `Layout`.

### La imagen que sale al compartir

`frontend/public/og.png`, de **1200×630 px**. Es lo que se ve cuando alguien pega el enlace en un
grupo de WhatsApp, que es el principal canal por el que se reparte. Su diseño está en
`frontend/og/plantilla.html`: para rehacerla, se abre esa página con la ventana a 1200×630 y se
captura. Las medidas no son negociables — otra proporción sale recortada por donde no toca.

Dos detalles de `index.html` que parecen menores y no lo son:

- **La URL de la imagen es absoluta**, no `/og.png`. WhatsApp y Facebook no resuelven rutas
  relativas, y con la relativa la mayoría no muestra nada.
- **Se declaran `og:image:width` y `og:image:height`**, para que el enlace no aparezca primero
  sin imagen mientras la descargan.

### Los títulos de las páginas

El título de la pestaña del navegador cambia con cada página: `Cursos · Logic Plus`,
`Interesados · Logic Plus`, y en el detalle de un curso su propio nombre
(`Python para niños · Logic Plus`). Importa porque quien administra la escuela suele tener varias
pestañas abiertas a la vez, y con una sola aplicación de página el título no cambia solo.

Lo pone `EncabezadoPagina` a través de `hooks/useTitulo.js`. Como **toda página pasa por ese
componente**, no hay que acordarse de nada al añadir una nueva. Si el título visible no funciona
fuera de la pantalla — "Hola, Ana" no dice nada en una pestaña — se pasa `tituloPestana`.

El nombre y el lema viven en `frontend/src/lib/marca.js`.

El nombre "Logic Plus" es **texto**, no parte de la imagen: vive en
`frontend/src/components/Logo.jsx`. Si tu logo ya incluye el nombre, pon `conNombre={false}`
donde se use.

---

## Modelo de datos

```
Course ─┬─< Module ─< Class
        └─< Group

User ─┬─< Group (tutor)
      ├─< Student (cuenta de acceso de la familia)
      ├─< Lead (vendedor que lo atiende / cuenta creada a partir de él)
      └─< Suggestion / Payment / Expense (autor o registrador)

Lead ──> Course (curso que pidió)

Student ─┬─< StudentGroup >─ Group
         ├─< Attendance >─ GroupProgress >─ Class >─ Module
         └─< Payment
```

### Los pagos habilitan el contenido

Un pago dice **qué compra** y al registrarlo habilita ese contenido de una vez:

| Tipo de pago     | Qué habilita                        |
| ---------------- | ----------------------------------- |
| Mensualidad      | Nada nuevo: renueva lo que ya tiene |
| Curso completo   | Todas las clases del curso          |
| Módulo suelto    | Las clases de ese módulo            |
| Clase suelta     | Solo esa clase                      |

Las clases no compradas aparecen **con candado** en lugar de esconderse, para que la familia
vea qué puede adquirir; su contenido ni siquiera se envía al navegador, porque es justo lo que
se está vendiendo.

**Atrasarse no bloquea nada.** Pasados los días de gracia (`DIAS_GRACIA_PAGO`, 10 por defecto)
el estudiante ve un aviso de pago pendiente y el admin lo ve marcado en cartera, pero conserva
el acceso: dejar a un niño sin material por un pago registrado con retraso hace más daño que
el atraso mismo.

### El currículo son dos páginas: catálogo y plan de clases

Con un solo curso daba igual, pero con varios volcar todos los módulos en una página obligaba a
desplazarse cientos de líneas para llegar al que interesa. Así que **Currículo** se partió en dos:

| Página                | Ruta                   | Qué muestra                                                     |
| --------------------- | ---------------------- | --------------------------------------------------------------- |
| Catálogo              | `/curriculo`           | Una tarjeta por curso: nombre, descripción, cuántos módulos y clases tiene, cuántos grupos, duración y edad. El admin crea, edita y elimina cursos desde aquí. |
| Plan de clases        | `/curriculo/:courseId` | Los módulos de **ese** curso con sus clases desplegables. El admin crea módulos y clases, y edita el curso, sin salir de la página. |

Cada curso tiene URL propia, así que se puede guardar en favoritos o compartir con un tutor. Pedir
por URL un curso al que no se tiene acceso muestra "Curso no encontrado" con un enlace de vuelta al
catálogo: la API responde `404`, igual que para un curso inexistente, para no delatar que existe.

### El plan de un curso en PDF

Cuando una familia pregunta por un curso hay que poder mandarle el temario. El botón **PDF** está
en los dos sitios: en cada tarjeta del catálogo (para no tener que entrar al curso) y en la
cabecera del curso abierto.

**Qué lleva y qué no lleva**, que es lo que de verdad importa:

| Lleva                                                        | No lleva                          |
| ------------------------------------------------------------ | --------------------------------- |
| Portada con la marca, el nombre del curso y su descripción    | El **contenido de las clases**    |
| Módulos, clases, duración y edad sugerida en cajas de resumen | Los conceptos clave               |
| Cada módulo con su objetivo y el listado de clases por título | Los enlaces a recursos            |

El documento se entrega **antes de cobrar**, y el contenido de las clases es justo lo que se
vende: un temario convence, el plan de clase entero se regala. La suite `e2e-pdf.mjs` comprueba
esto en el PDF ya generado —extrae su texto y busca el contenido de las 44 clases— para que un
cambio futuro en el generador no lo filtre sin que nadie se entere.

Detalles de implementación:

- Se genera **en el navegador** con [jsPDF](https://github.com/parallax/jsPDF); no hay endpoint
  ni cola en el servidor porque no hace falta: los datos ya están cargados en la página.
- La librería se carga con `import()` **al pulsar el botón**: son ~390 kB que no tiene por qué
  descargar quien solo entra a consultar el currículo. Vite la deja en su propio chunk.
- Desde el catálogo la tarjeta solo conoce los contadores, así que al pulsar pide los módulos
  de ese curso; desde la ficha se reutilizan los que ya están en pantalla.
- Un curso todavía sin módulos deja el botón desactivado: no hay nada que imprimir.
- El fichero se llama `Logic-Plus-<Nombre-del-curso>.pdf`, sin acentos, porque es lo que la
  familia verá en su carpeta de descargas dentro de tres semanas.

El código vive en `frontend/src/lib/pdfCurso.js` (la maquetación) y
`frontend/src/components/curriculo/BotonPdf.jsx` (el botón, compartido por las dos páginas).

### Importar un curso entero de una vez

El formato de la casa son **11 módulos × 4 clases = 44 clases** de una hora, una por semana
(~11 meses). Teclear eso en la plataforma son horas, así que los cursos se importan:

No es una obligación: `ilustracion.js` son **4 módulos y 16 clases**. Un curso corto se vende
mejor a quien duda, se cubre con un profesor que no tiene que comprometer el año escolar, y sirve
para medir si hay demanda antes de apostar once meses.

```bash
npm run curso unity          # en local
npm run curso web
npm run curso blender
npm run curso diseno
npm run curso ilustracion
```

En producción, desde la **Console** del servicio en Railway:

```bash
npm run curso -w backend -- unity
```

Cada curso es un fichero en `backend/prisma/cursos/` que exporta `{ curso, modulos }`, con la
misma forma que `prisma/curriculum.js`. Para añadir otro, se copia uno y se cambia el contenido.

| Fichero      | Curso                     | Edad       |
| ------------ | ------------------------- | ---------- |
| `unity.js`   | Videojuegos con Unity     | 12 a 18    |
| `web.js`     | Páginas web desde cero    | 12 a 16    |
| `blender.js` | Animación 3D con Blender  | 13 a 17    |
| `diseno.js`  | Diseño digital con Figma  | 13 a 17    |
| `ilustracion.js` | Ilustración digital | 10 a 16    | **4 módulos, no 11**; apps gratuitas |

Dos decisiones del importador:

- **No vive en el seed.** El seed corre en cada despliegue y siembra el currículo base; un curso
  nuevo es contenido del negocio. Si estuviera en el seed, borrarlo desde la plataforma lo
  resucitaría en el siguiente despliegue — el mismo problema que dieron los datos de ejemplo.
- **No pisa lo editado.** Es idempotente: si el curso ya existe no lo duplica, y los módulos y
  clases que ya están se dejan como estén. Una vez importado, manda la plataforma. Volver a
  ejecutarlo solo añade lo que falte, así que sirve para completar un curso a medias.

- **Salvo con `--actualizar`**, que invierte esa regla a propósito:

  ```bash
  npm run curso -w backend -- ilustracion --actualizar
  ```

  Entonces manda el fichero: se reescriben el nombre, la descripción, la duración y los textos
  de los módulos y clases que ya existían. Hizo falta porque un curso cambia después de
  importarlo —le crecen módulos, se le corrige el nombre— y sin esto la única salida era
  borrarlo y reimportarlo. **Y eso no funciona en cuanto hay alumnos**: un curso con grupos no se
  puede borrar, la clave foránea lo impide.

  Nunca borra nada: ni módulos, ni clases, ni los precios, que los pone el administrador y el
  fichero no conoce. Sin la bandera, el importador avisa de que existe en vez de callar.

- **Un fichero puede describir solo PARTE de un curso.** `vision-python.js` declara únicamente el
  módulo 10 de "Python desde 0", y con `--actualizar` cambia ese y deja los otros diez como están:

  ```bash
  npm run curso -w backend -- vision-python --actualizar
  ```

  Hace falta porque hay cursos que se escribieron a mano en la plataforma y no están aquí.
  Reescribir el curso entero en un fichero para poder tocar un módulo significaría pisar diez
  módulos que alguien escribió, y perder lo que no se supiera copiar bien. Hay prueba de que los
  otros módulos y sus 40 clases quedan intactos.

- **`nombresAnteriores`** en el fichero del curso lista sus nombres viejos. Sin eso, renombrar un
  curso en el fichero crearía un duplicado en lugar de renombrar el que ya está. Ojo: renombrar
  cambia su dirección pública, así que los enlaces que ya hayas repartido dejan de servir.

### Cada curso tiene su propia página pública

`/cursos/:slug` — por ejemplo `/cursos/videojuegos-con-unity`. Es el enlace que se manda por
WhatsApp cuando alguien pregunta por un curso concreto, así que **se ve sin sesión**: va
registrada fuera de la guardia de `/`, que mandaría a un visitante al login.

El `slug` se calcula del nombre en vez de guardarse en la base: con pocos cursos no compensa una
columna y una migración, y renombrar un curso arregla también su dirección. El precio es que
cambiar el nombre rompe los enlaces ya compartidos; si algún día se reparten en volumen, toca
guardarlo.

**Dónde está la línea de lo que se publica.** La página muestra los módulos con su objetivo y
cuántas clases tiene cada uno — lo mismo que el PDF del plan. **No** muestra los títulos de las
clases ni su contenido: esto es una página abierta a internet y la lee cualquiera, incluida la
competencia. El plan clase a clase se entrega cuando alguien deja sus datos, y la propia página
lo ofrece como motivo para rellenar el formulario.

El formulario de interesados vive en `components/portada/FormularioInteres.jsx`, compartido con
la portada. Desde la página de un curso llega con **ese curso ya fijado**: quien entró por ahí ya
dijo cuál le interesa, y volver a preguntárselo es un campo más entre él y la llamada.

**Las imágenes son dibujos propios, no logos.** `IlustracionCurso` dibuja el oficio —un mando,
una ventana de navegador, un cubo— y no el logotipo de Unity, Blender o Figma, que son marcas de
otros con sus propias normas de uso. Lo mismo vale para las capturas y los GIF del programa: una
captura del editor contiene su interfaz, y una sacada de internet es de quien la grabó. Cuando
haya capturas grabadas en clase, se pasan por la prop `imagen` y sustituyen al dibujo sin tocar
la página.

El temario se renderiza **sin animación de entrada**, al revés que el resto de la página: es el
argumento de venta y no debe depender de que el navegador dispare un observador.

### Salir en Google

El frontend es **una sola página**: el servidor manda siempre el mismo `index.html` y el navegador
decide después qué pintar. Sin trabajo en el servidor, eso significa que todas las direcciones del
sitio llegan con el mismo título y la misma descripción. Google acaba ejecutando el JavaScript y
viendo el contenido, pero el rastreador de WhatsApp no: compartir el enlace de un curso mostraba
la vista previa genérica de la portada.

`backend/src/lib/seo.js` reescribe la cabecera **antes de enviar el HTML**, según la ruta pedida.
No es renderizar la página en el servidor — el contenido lo sigue pintando el navegador — es lo
justo para que quien solo lee la cabecera entienda de qué va cada dirección:

| Ruta | Qué recibe |
| ---- | ---------- |
| `/` | Título y descripción de la marca, datos estructurados `EducationalOrganization` |
| `/cursos/:slug` | Título y descripción **de ese curso**, `og:url` propio y datos estructurados `Course` |
| `/login`, `/curriculo`, `/finanzas`… | `noindex`: son la herramienta de trabajo, no pintan nada sin sesión |
| Un curso que ya no existe | `noindex`, para que no se quede en el índice |

Además se sirven **`/robots.txt`** y **`/sitemap.xml`**, este último generado de la base: lista la
portada y los cursos activos, así que crear o archivar un curso actualiza lo que ve Google sin
tocar nada.

### Cuánto dura una clase

Por defecto **60 minutos**, y ahora se puede cambiar clase por clase desde *Currículo → Editar
clase → Minutos*. La API lo aceptaba desde siempre y la ficha lo mostraba, pero no había dónde
escribirlo, así que todas las clases quedaban en los 60 del esquema.

No todas duran lo mismo: la última de un curso —proyecto final y familias conectadas— se alarga
siempre.

### El precio de cada curso

Los precios generales viven en variables de entorno (`VALOR_CURSO_COMPLETO`, `VALOR_MENSUALIDAD`…),
pero **cada curso puede tener el suyo**, editable desde *Currículo → Editar curso*. En blanco se
usa el general.

Hizo falta cuando los cursos dejaron de durar todos lo mismo: uno de 3 módulos no puede costar lo
que uno de 11, y un precio único obligaría a elegir cuál de los dos está mal.

Desde la página pública se puede comprar el **curso completo**, **un módulo** o **una clase
suelta**. Un módulo y una clase no se cobran sin decir cuál: aparecen desplegables para elegirlo,
y el servidor rechaza con un 400 un cobro sin `moduleId`/`classId`. Cobrar sin saber qué conceder
es peor que no cobrar.

Para que esa elección sea posible, `GET /public/courses/:slug` devuelve el id de cada módulo y,
en `unidades`, el id y el número de cada clase — **nunca su nombre ni su contenido**, que es lo
que se vende.

La mensualidad **no se ofrece ahí**. En un curso corto salía más barato pagar mes a mes que el
curso completo, o sea que quien más se comprometía pagaba más. Antes de volver a ofrecerla hay
que poner mensualidad propia por curso.

### El video de la portada

`frontend/public/video/promo.mp4` con su miniatura al lado. Se muestra en una sección propia
entre la cabecera y los cursos.

**No se reproduce solo**, y lleva `preload="none"`: hasta que alguien pulsa, el navegador no
descarga ni un byte del video, solo la miniatura (40 KB). Una familia que entra desde el móvil con
datos no paga por un video que a lo mejor no va a ver. Hay prueba de que no se pide antes del clic.

Tampoco se reproduce en bucle silencioso: el video lleva voz, y en silencio no dice nada.

**Si lo cambias**, recomprímelo antes. El original venía a 29 MB:

```bash
ffmpeg -i original.mp4 -vf scale=720:1280 -c:v libx264 -crf 23 -preset slow \
  -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k promo.mp4
ffmpeg -ss 2 -i promo.mp4 -vframes 1 -vf scale=540:960 -q:v 5 promo-poster.jpg
```

CRF 23 deja 3,3 MB sin que los subtítulos quemados pierdan nitidez, que es lo único que no se
podía estropear porque son el gancho. A CRF 30 baja a 1,9 MB pero el texto empieza a ensuciarse.

### Borrar un interesado

`DELETE /leads/:id`, **solo ADMIN**, y el botón vive dentro de la ficha, no en la fila. Es para
limpiar pruebas: a quien no siguió adelante se le marca como *descartado* y se queda ahí, que es
información útil.

**Borrar a alguien nunca borra su dinero.** Sus cobros sobreviven con el vínculo vacío
(`onDelete: SetNull`), así que el pago sigue en Finanzas. Lo contrario descuadraría la
contabilidad sin que nadie se entere.

Por eso, si tiene pagos aprobados, la primera llamada responde **409** nombrando el importe y hay
que repetirla con `?confirmar=true`. Un interesado que ya tiene cuenta de familia no se borra por
aquí: se borra la cuenta desde *Usuarios*.

### El comprobante por correo

Cuando Wompi confirma un pago, quien pagó recibe un comprobante: concepto, tipo, valor, fecha y
referencia. Se manda por SMTP con el correo de la escuela.

**Es un comprobante, no una factura electrónica.** El texto no dice "factura" en ningún sitio, y
hay una prueba que falla si algún día lo dice: la factura electrónica en Colombia tiene requisitos
propios y la emite la DIAN a través de un proveedor autorizado.

**Un fallo del correo nunca tumba el pago.** `enviarComprobante` no lanza jamás: si el servidor de
correo está caído, el pago ya quedó registrado y el acceso concedido, y en el registro aparece el
motivo. Una molestia (no llega el comprobante) no puede convertirse en un problema (pagué y no
tengo nada). `backend/pruebas/correo.test.mjs` apunta a un puerto cerrado y comprueba justo eso.

**No se manda dos veces.** El cobro guarda `comprobanteEnviadoEn`, porque Wompi puede reenviar un
evento y a nadie le gusta recibir la misma factura tres veces.

Variables, todas en el servidor:

| | |
|---|---|
| `SMTP_HOST` | p. ej. `smtp.gmail.com` |
| `SMTP_PUERTO` | 587 por defecto; 465 usa SSL directo |
| `SMTP_USUARIO` | el correo desde el que se manda |
| `SMTP_CLAVE` | **secreto.** En Gmail y casi todos, una *clave de aplicación*, no la del correo |
| `SMTP_DESDE` | lo que ve quien recibe, p. ej. `Logic Plus <hola@…>` |

Sin configurar no se manda nada y no se rompe nada: el pago se registra igual.

### Precios en dólares

`TASA_USD` (cuántos pesos vale un dólar) hace que al lado de cada precio aparezca su equivalente
aproximado en dólares. **Se cobra siempre en pesos**: Wompi no maneja otra moneda. El botón dice
"COP" y la página avisa de que el banco de quien paga hace la conversión a su propia tasa.

Es una tasa fija, no una consulta en vivo, y es deliberado: el número es orientativo por
definición —el cargo real lo convierte el banco del comprador, con su tasa y su comisión—, así que
afinarlo al centavo no compra nada y metería una dependencia externa que puede caerse justo en la
pantalla donde alguien decide pagar. Conviene repasarla cada pocos meses.

Sin `TASA_USD` no se muestra ningún equivalente. Mejor no decir nada que inventarse una tasa.

La página de cada curso pide **sus** precios (`/pagos/precios?courseId=…`), no los generales.
Mostrar un precio que cambia al llegar a la pasarela sería peor que no mostrarlo: es cobrar lo que
no se anunció. Hay prueba de que lo que se cobra coincide con lo que se muestra.

**Variable que conviene fijar: `SITIO_URL`** (por ejemplo `https://www.logicplusacademy.com`). Sin
ella la dirección se deduce de la petición, lo que sirve en desarrollo pero en producción hace que
el dominio con `www` y el de sin `www` se declaren canónicos cada uno de sí mismo, y Google vea dos
sitios distintos con el mismo contenido.

Un detalle que parece paranoia y no lo es: los textos que van dentro de un atributo HTML se
**escapan**. Un curso con comillas en el nombre cerraría el atributo antes de tiempo y rompería la
cabecera entera.

Lo que el código no puede hacer por sí solo: dar de alta el sitio en **Google Search Console** y
enviar allí el sitemap. Eso es una acción manual, y sin ella Google tarda mucho más en enterarse de
que el sitio existe.

### Quién ve qué currículo

El currículo no es público para cualquier usuario con sesión: un estudiante solo ve los cursos
a los que tiene acceso.

- **`StudentCourse`** guarda los cursos que el admin le habilita a cada niño (los que pagó).
- El acceso efectivo es esa lista **unida** a los cursos de los grupos donde está inscrito, para
  que nunca ocurra el caso absurdo de estar en un grupo y no poder abrir su propio currículo.
- El permiso vive en el **niño**, no en la cuenta: si una familia tiene a un hijo en Python y a
  otro en Scratch, cada uno ve el suyo.
- Los cursos sin acceso **no aparecen**, y pedirlos por API responde `404` en vez de `403`, para
  no delatar que existen.
- **Admin y tutores ven el catálogo completo**: son el equipo y necesitan preparar las clases.

Al crear una cuenta con rol Estudiante, el formulario pide en el mismo paso el nombre del niño y
al menos un curso; sin curso no deja guardar. Después se añaden o quitan desde **Usuarios →
Editar** (cursos de cada hijo) o desde **Estudiantes → Editar**.

#### El niño y la cuenta son dos registros, y hay que unirlos

Los cursos se guardan en el **niño** (`Student`), pero se ven entrando con la **cuenta** (`User`).
Si los dos existen pero no están enlazados, todo parece correcto desde Estudiantes y la familia no
ve nada al entrar. Para que no pase desapercibido:

- La pantalla de **Inicio** del admin abre con un bloque **"Cosas por revisar"** que cuenta los
  niños sin cuenta, las cuentas sin niño y los niños sin curso, con un botón a la pantalla donde
  se arregla cada uno. Si no hay nada pendiente, el bloque no aparece.
- En **Estudiantes**, un niño sin cuenta sale marcado en ámbar como **"Sin cuenta · vincular"**;
  el botón abre su ficha para elegir la cuenta sin salir de la lista. El formulario avisa
  mientras no se elija una.
- En **Usuarios**, una cuenta sin niño sale marcada como **"Sin estudiante"**.
- Al editar una cuenta sin niño se ofrece **vincular un niño ya registrado** (opción por defecto
  si hay alguno suelto, porque conserva sus cursos, grupos y asistencia) o crear uno nuevo.

Crear el usuario desde **Usuarios → + Nuevo usuario** con rol Estudiante evita el problema de
raíz: pide el nombre del niño y su curso en el mismo paso, y los deja enlazados.

#### Habilitar un curso y asignar un grupo son dos cosas distintas

- **Habilitar el curso** le da al niño el material: aparece en su Currículo y puede leer el plan
  de clases completo.
- **Asignar un grupo** le pone horario, tutor, enlace de videollamada y avance.

Lo normal es habilitar el curso primero y meter al niño en un grupo cuando haya cupo, así que el
panel de Inicio muestra los cursos habilitados aunque todavía no tengan grupo, con una nota de que
falta asignarlo y un enlace al plan de clases. La ficha del niño (**Estudiantes → ver detalle**)
separa las dos cosas en dos tarjetas: "Cursos habilitados" y "Grupos".

### Varios cursos en paralelo

`Course` es el programa completo (Python, Scratch, robótica…). Cada curso tiene su propio
currículo y cada grupo cursa exactamente uno, de modo que los cursos no se mezclan:

- El número de módulo es único **por curso**: cada curso tiene su propio "Módulo 1".
- El avance de un grupo se mide contra las clases de **su** curso. Agregar un curso nuevo no
  altera el porcentaje de los grupos que ya existen.
- En el detalle de un grupo solo aparece el currículo de su curso, y el backend rechaza
  registrar avance o asistencia de una clase que pertenezca a otro.
- Una familia puede tener a su hijo en varios cursos a la vez: el panel muestra un bloque de
  avance por curso.
- Un curso con grupos no se puede eliminar; se archiva (`activo = false`) para conservar el
  historial.

### Por qué `Student` está separado de `User`

El documento de contexto dejaba una decisión abierta: como los estudiantes tienen 8-10 años,
quien realmente usa la cuenta es el padre o acudiente. En vez de crear un rol extra, el
modelo separa dos cosas:

- **`User` con rol `ESTUDIANTE`** es la cuenta de acceso de la familia.
- **`Student`** es el niño que toma el curso: asistencia, grupo y pagos apuntan aquí.

Un `Student` puede tener o no cuenta vinculada (`userId`), y **una misma cuenta puede tener
varios hijos** — así una familia con dos hermanos en el curso entra una sola vez y ve el
avance de ambos. Si más adelante se quiere un rol `ACUDIENTE` explícito, basta con agregarlo
al enum sin tocar el resto del modelo.

Otras decisiones:

- Las bajas de usuarios y estudiantes son **lógicas** (`activo = false`): se conserva el
  historial de asistencia y pagos.
- La relación módulo → clase **no fuerza** las 4 clases por módulo, para poder flexibilizarla.
- `Payment` no tiene restricción de unicidad por periodo: un mes puede cubrirse con varios
  abonos, y el estado de cartera suma los pagos del periodo.
- Los montos usan `Decimal(12,2)` y se serializan como número en las respuestas JSON.

---

## API REST

Todas las rutas cuelgan de `/api` y, salvo el login, requieren la cabecera
`Authorization: Bearer <token>`.

### Autenticación
| Método | Ruta                        | Quién  | Descripción                          |
| ------ | --------------------------- | ------ | ------------------------------------ |
| POST   | `/auth/login`               | todos  | Devuelve el token y el usuario. Acepta `portal: "equipo" \| "estudiantes"` |
| GET    | `/auth/me`                  | sesión | Usuario, sus estudiantes o sus grupos|
| POST   | `/auth/change-password`     | sesión | Cambia la propia contraseña          |

### Currículo
| Método | Ruta                                  | Quién  |
| ------ | ------------------------------------- | ------ |
| GET    | `/curriculum/courses`                 | sesión (el estudiante solo ve los suyos) |
| POST   | `/curriculum/courses`                 | admin  |
| PATCH  | `/curriculum/courses/:id`             | admin  |
| DELETE | `/curriculum/courses/:id`             | admin  |
| GET    | `/curriculum/modules?courseId=`       | sesión |
| GET    | `/curriculum/modules/:id`             | sesión |
| POST   | `/curriculum/modules`                 | admin  |
| PATCH  | `/curriculum/modules/:id`             | admin  |
| DELETE | `/curriculum/modules/:id`             | admin  |
| GET    | `/curriculum/classes/:id`             | sesión |
| POST   | `/curriculum/modules/:moduleId/classes` | admin |
| PATCH  | `/curriculum/classes/:id`             | admin  |
| DELETE | `/curriculum/classes/:id`             | admin  |

`GET /curriculum/modules` sin `courseId` devuelve el currículo de todos los cursos.

Borrar un módulo o clase con historial de clases dictadas responde `409`; hay que repetir
la petición con `?force=true` para confirmar. Un curso con grupos asociados nunca se borra:
la API responde `409` y sugiere archivarlo.

### Usuarios y estudiantes
| Método | Ruta                | Quién  | Notas                                     |
| ------ | ------------------- | ------ | ----------------------------------------- |
| GET    | `/users`            | admin  | Filtros: `rol`, `search`, `activo`, `page`|
| POST   | `/users`            | admin  | Rol `ESTUDIANTE` exige `estudiante` con `courseIds` |
| PATCH  | `/users/:id`        | admin  |                                           |
| DELETE | `/users/:id`        | admin  | Baja lógica                               |
| GET    | `/students`         | sesión | Alcance según rol                         |
| GET    | `/students/:id`     | sesión | Incluye resumen de asistencia y sus cursos |
| POST   | `/students`         | admin  |                                           |
| PATCH  | `/students/:id`     | admin  | `courseIds` reemplaza sus accesos          |
| DELETE | `/students/:id`     | admin  | Baja lógica + retiro de grupos            |

### Grupos, avance y asistencia
| Método | Ruta                                            | Quién             |
| ------ | ----------------------------------------------- | ----------------- |
| GET    | `/groups`                                       | sesión (alcance)  |
| GET    | `/groups/:id`                                   | sesión (alcance)  |
| POST / PATCH / DELETE | `/groups[/:id]`                  | admin             |
| POST   | `/groups/:id/students`                          | admin             |
| DELETE | `/groups/:id/students/:studentId`               | admin             |
| GET    | `/groups/:id/progress`                          | sesión (alcance)  |
| PUT    | `/groups/:id/progress/:classId`                 | admin o su tutor  |
| GET    | `/groups/:id/progress/:classId/attendance`      | sesión (alcance)  |
| PUT    | `/groups/:id/progress/:classId/attendance`      | admin o su tutor  |

Guardar asistencia marca la clase como dictada automáticamente.

### Sugerencias
| Método | Ruta                | Quién  | Notas                                  |
| ------ | ------------------- | ------ | -------------------------------------- |
| POST   | `/suggestions`      | sesión |                                        |
| GET    | `/suggestions`      | sesión | Admin ve todas; el resto solo las suyas|
| PATCH  | `/suggestions/:id`  | admin  | Estado y respuesta                     |
| DELETE | `/suggestions/:id`  | admin  |                                        |

### Módulo financiero (solo admin)
| Método | Ruta                                        | Descripción                            |
| ------ | ------------------------------------------- | -------------------------------------- |
| GET / POST / PATCH / DELETE | `/finance/payments[/:id]`  | Ingresos                     |
| GET / POST / PATCH / DELETE | `/finance/expenses[/:id]`  | Gastos                       |
| GET    | `/finance/summary?desde&hasta`              | Balance mensual y gastos por categoría |
| GET    | `/finance/cartera?periodo=YYYY-MM`          | Quién está al día y quién debe         |
| GET    | `/finance/export?tipo=payments\|expenses\|cartera` | Exportación CSV                 |

### Interesados
| Método | Ruta                   | Quién              | Notas                                        |
| ------ | ---------------------- | ------------------ | -------------------------------------------- |
| GET    | `/public/courses`      | **sin auth**       | Catálogo con `slug`, para la portada          |
| GET    | `/public/courses/:slug`| **sin auth**       | Un curso con sus módulos. Sin títulos ni contenido de clases |
| POST   | `/public/leads`        | **sin auth**       | El formulario de la portada. Limitado a 10/hora por IP |
| GET    | `/leads`               | admin, vendedor    | Filtra por `estado` y `search`; trae el recuento por estado |
| POST   | `/leads`               | admin, vendedor    | Alta a mano. Solo nombre y teléfono obligatorios; `409` si el teléfono ya está |
| PATCH  | `/leads/:id`           | admin, vendedor    | Estado y notas de la gestión                 |
| POST   | `/leads/:id/convertir` | admin, vendedor    | Crea cuenta + niño + acceso al curso en una transacción |

### Otros
| Método | Ruta         | Descripción                                    |
| ------ | ------------ | ---------------------------------------------- |
| GET    | `/dashboard` | Resumen adaptado al rol de quien lo consulta   |
| GET    | `/health`    | Liveness: 200 mientras el proceso este vivo (sin auth) |
| GET    | `/health/ready` | Readiness: 503 si la base no responde (sin auth)   |

---

## Despliegue en Railway

El backend sirve el build del frontend cuando existe `frontend/dist`, así que el proyecto se
despliega con **un solo servicio web + el plugin de PostgreSQL**. Es la opción recomendada:
una sola URL, sin CORS y sin variables cruzadas entre servicios.

> No crees un servicio aparte para el frontend. Los dos leerían el mismo `railway.json` de la
> raíz y ambos acabarían ejecutando el backend.

### 1. Base de datos

En el proyecto, **+ New → Database → PostgreSQL**. Sin esto el servicio no arranca:
`DATABASE_URL` es obligatoria y el backend falla al iniciar.

> **Si borras y vuelves a crear la base**, el backend queda apuntando al servicio anterior y
> `DATABASE_URL` se resuelve como cadena vacía. El arranque lo detecta y lo explica en el log;
> la solución está en [Si borraste y recreaste la base de datos](#si-borraste-y-recreaste-la-base-de-datos).

### 2. Servicio web

**+ New → GitHub Repo** y elige este repositorio.

- **Root Directory**: déjalo vacío (la raíz del repo). Es un monorepo con workspaces de npm;
  si apuntas a `backend/` el build no encuentra el `package.json` raíz y falla.
- Build y start salen de `railway.json`, no hay que escribirlos a mano:
  - build: `npm run build` — compila el frontend (`prisma generate` corre en el postinstall)
  - start: `npm start` — aplica migraciones, siembra si toca y levanta el servidor
  - healthcheck: `/health`

### 3. Variables del servicio

| Variable              | Valor                                        |
| --------------------- | -------------------------------------------- |
| `DATABASE_URL`        | `${{Postgres.DATABASE_URL}}` (referencia)     |
| `JWT_SECRET`          | una clave larga: `openssl rand -base64 48`    |
| `NODE_ENV`            | `production`                                  |
| `CORS_ORIGINS`        | `*`                                           |
| `SITIO_URL`           | la dirección pública, ej. `https://www.tudominio.com` |
| `TASA_USD` | No | Pesos por dólar, para mostrar el equivalente. Sin ella no se muestra ninguno |
| `WHATSAPP_NUMERO`     | solo dígitos con indicativo, ej. `573001234567` |
| `VALOR_MENSUALIDAD`   | el valor de la mensualidad, ej. `120000`      |
| `SEED_ON_START`       | `true` **solo para el primer despliegue**     |
| `SEED_DEMO`           | **no la pongas** (los datos de ejemplo son opcionales) |
| `SEED_ADMIN_EMAIL`    | tu correo de administrador                    |
| `SEED_ADMIN_PASSWORD` | una contraseña que cambiarás al entrar        |

`PORT` lo inyecta Railway solo; no la definas.

`JWT_SECRET` es obligatoria en producción: si falta, el servidor se niega a arrancar en vez de
firmar tokens con una clave por defecto.

### 4. Desplegar

Aplica los cambios. Mira los **Deploy Logs** (no los Build Logs: el build puede pasar y el
arranque fallar igual). En el primer arranque deben mostrar:

```
Applying migration `20260814193606_init`
Applying migration `20260814210000_add_courses`
[bootstrap] SEED_ON_START=true, sembrando la base de datos...
  curso "Python para ninos": 11 modulos, 44 clases
  admin: tu-correo@ejemplo.com
[api] escuchando en http://localhost:8080 (production)
```

> **Rutas vigiladas (watch paths).** Un solo servicio sirve el backend *y* el build del frontend,
> así que un cambio en `frontend/` tiene que desplegar igual que uno en `backend/`. `railway.json`
> lo declara con `watchPatterns: ["**"]`. Si en **Settings → Build → Watch Paths** hay algo escrito
> a mano, **bórralo**: la interfaz gana sobre el fichero, y un filtro más estrecho hace que Railway
> marque el despliegue como *"Skipped — no changes to watched files"* y la versión publicada se
> quede atrás sin avisar.

### 5. Después del primer arranque

1. Genera el dominio público (**Settings → Networking → Generate Domain**).
2. Entra con las credenciales de `SEED_ADMIN_*` y cámbialas en **Mi cuenta**.
3. Pon `SEED_ON_START=false`. El seed es idempotente y no rompe nada si se repite, pero
   sembrar en cada despliegue es trabajo inútil.

Los despliegues siguientes aplican solas las migraciones nuevas al arrancar.

### Borrar los datos de ejemplo

El seed crea tutores, familias, pagos y gastos de muestra para que la plataforma no se vea vacía
al abrirla por primera vez. En cuanto se empieza a usar de verdad estorban: mezclan familias que
no existen con las reales y descuadran el balance.

**Desde la plataforma** (lo normal): el admin entra y, si quedan datos de ejemplo, el bloque
*Cosas por revisar* de **Inicio** los cuenta y ofrece **Borrarlos**. La confirmación dice
exactamente cuántos registros se van y qué se conserva. El aviso desaparece solo cuando ya no
queda ninguno, así que no hay que acordarse de nada.

**Desde la línea de comandos**, en desarrollo:

```bash
npm run db:limpiar                                # simula: lista qué borraría
npm run limpiar -w backend -- --confirmar         # borra los datos de ejemplo
npm run limpiar -w backend -- --todo --confirmar  # borra TODO lo operativo
```

Y en un despliegue sin consola, con variables: `LIMPIAR_AL_ARRANCAR=demo` (o `todo`) más
`LIMPIAR_CONFIRMAR=true`. Sin la segunda solo escribe en el log lo que borraría. Quita ambas
después de usarlas.

> **Si vuelven después de un despliegue**, es que `SEED_DEMO=true` sigue puesto en las variables
> del servicio: cada arranque con `SEED_ON_START=true` los recrea. Quita `SEED_DEMO` (o ponla en
> `false`) y vuelve a borrarlos. Lo normal es quitar también `SEED_ON_START` tras el primer
> arranque correcto.

**Qué se conserva siempre**, sea cual sea la vía:

- El **currículo** completo: cursos, módulos y clases.
- Las cuentas de **administrador**.
- **Todo lo que hayas creado tú**: familias, estudiantes, grupos, pagos y gastos reales.

**El seed no pisa lo que edites.** Un módulo o una clase que ya existan se dejan como están, así
que renombrar un módulo desde la plataforma no se revierte en el siguiente despliegue. El seed
solo añade lo que falta.

Lo de ejemplo se reconoce por los nombres y correos que escribe `seed.js`, incluidos los gastos
—que no cuelgan de ningún estudiante y hay que buscar por su descripción, o se quedarían en el
balance para siempre—. Los cursos que hayas creado tú se eliminan desde Cursos → Eliminar.

### Si borraste y recreaste la base de datos

El log muestra un error de Prisma que parece del esquema:

```
error: Error validating datasource `db`: You must provide a nonempty URL.
The environment variable `DATABASE_URL` resolved to an empty string.
  -->  prisma/schema.prisma:10
```

El esquema no tiene nada malo. Al borrar la base, el backend conservó la **referencia** al
servicio que ya no existe, y Railway la resuelve como cadena vacía en lugar de avisar. Es la
misma razón por la que no aparece la flecha entre los dos servicios en el lienzo: sin
referencia válida no hay flecha que dibujar.

1. Servicio del **backend** → pestaña **Variables**.
2. Borra la `DATABASE_URL` que tenga.
3. **Add Variable Reference** → servicio Postgres actual → `DATABASE_URL`. Tiene que ser una
   referencia, no un texto pegado a mano: al recrear la base, el nombre del servicio suele
   cambiar (`Postgres`, `Postgres-a1b2`…) y una referencia vieja apunta a la nada.
4. Redespliega. **Si la flecha no aparece, la referencia no quedó bien**; es la forma más rápida
   de comprobarlo sin leer logs.

El arranque comprueba `DATABASE_URL` antes de lanzar Prisma (`prisma/preflight.js`) y, si falta
o llega vacía, imprime estos mismos pasos en lugar del error de esquema.

**La base nueva está vacía**, así que también hay que volver a sembrarla: `SEED_ON_START=true`
con `SEED_ADMIN_EMAIL` y `SEED_ADMIN_PASSWORD`. No pongas `SEED_DEMO`: sin ella el seed crea solo
el currículo y tu cuenta. Las cuentas, los niños y los pagos de la base anterior **no se
recuperan**.

### Una cuenta de estudiante que "no ve nada"

Si al entrar una familia solo ve *"Todavía no hay estudiantes vinculados a tu cuenta"*, la
cuenta existe pero no tiene ningún niño asociado — los datos del curso cuelgan del niño, no de
la cuenta. Pasa con cuentas creadas antes de que el alta exigiera los datos del estudiante, o
si se cambió el rol de un usuario a Estudiante.

En **Usuarios** esas cuentas salen marcadas con **"Sin estudiante"**; al pulsar *Editar* se
puede crear el niño y asignarle sus cursos sin salir del formulario.

### El despliegue sale como "Skipped"

```
Skipped
No changes to watched files
```

Railway no llegó a construir nada: decidió que el commit no tocaba ningún fichero de los que
vigila. Pasa cuando las **Watch Paths** del servicio apuntan solo a una carpeta (`backend/**`,
por ejemplo) y el commit era solo de interfaz. Aquí eso siempre está mal, porque el mismo
servicio publica el backend y el build del frontend.

El síntoma engaña: la plataforma sigue **Online** y funcionando, pero con la versión anterior. No
hay ningún error que mirar porque no hubo despliegue.

1. Servicio del backend → **Settings → Build → Watch Paths**.
2. **Deja el campo vacío.** Lo que se escribe ahí gana sobre `railway.json`.
3. Vuelve a desplegar el último commit (**Deployments → ⋯ → Redeploy**): el que se saltó no se
   recupera solo.

Para comprobar qué versión está publicada de verdad, abre `/api`: devuelve el commit desplegado.

### Si no puedes entrar: "Email o contraseña incorrectos"

Ese mensaje significa que la base responde y la tabla de usuarios existe, pero la cuenta no
está o la clave no coincide. Casi siempre es una de estas dos:

- **El seed no llegó a correr.** Solo se ejecuta con `SEED_ON_START=true` en el arranque;
  definir `SEED_ADMIN_EMAIL` y `SEED_ADMIN_PASSWORD` por su cuenta no crea ninguna cuenta.
  Mira los Deploy Logs: si dice `SEED_ON_START no esta activo`, ponla en `true` y vuelve a
  desplegar. Al arrancar debe aparecer `admin CREADO: tu-correo@ejemplo.com`.
- **La cuenta ya existía con otra contraseña.** El seed nunca pisa la contraseña de un
  administrador existente, para no revertir en cada despliegue un cambio hecho desde la
  plataforma. Si el log dice `admin YA EXISTIA`, añade `RESET_ADMIN_PASSWORD=true`, despliega,
  entra, y **quita esa variable**.

Cuida también los espacios: al pegar valores en el panel es fácil arrastrar un espacio final.
El seed los recorta y lo avisa en el log, pero el formulario de login no.

### Saber qué versión está desplegada

`GET /api` y `GET /health` devuelven el commit que está corriendo:

```json
{ "despliegue": { "commit": "a687fa9", "rama": "main" } }
```

Si ese commit no coincide con el último de `main`, el despliegue no llegó a correr. Revisa en
Railway:

1. **Deployments**: ¿hay un despliegue para ese commit? Si el último es anterior, el
   auto-deploy no se disparó.
2. **Settings → Source**: ¿qué rama observa el servicio? Si no es `main`, los merges a `main`
   no lo despiertan.
3. Si el auto-deploy está apagado, usa **Deploy** para lanzarlo a mano.

Con el commit correcto pero la interfaz vieja, es caché del navegador: recarga forzada
(Ctrl+Shift+R).

### Si el healthcheck falla

`Healthcheck failure` / `1/1 replicas never became healthy` significa que el proceso no llegó
a escuchar: el build salió bien pero el arranque no. Revisa los **Deploy Logs**, donde el
servidor dice qué le falta. Causas habituales:

| En los logs                                      | Qué pasa                                                    |
| ------------------------------------------------ | ----------------------------------------------------------- |
| `faltan variables de entorno obligatorias`       | Falta `DATABASE_URL` o `JWT_SECRET` (ver la tabla de arriba) |
| `Can't reach database server`                    | No hay plugin de PostgreSQL, o `DATABASE_URL` no es la referencia `${{Postgres.DATABASE_URL}}` |
| Nada, el log está vacío                          | El servicio no tiene el repositorio bien enlazado            |

El healthcheck apunta a `/health`, que responde sin tocar la base a propósito: así una base
lenta en el primer arranque no tumba un despliegue por lo demás correcto.

### Alternativa: dos servicios

Si prefieres separar frontend y backend, el frontend necesita build `npm run build -w frontend`
sirviendo `frontend/dist`, la variable `VITE_API_URL` con la URL pública del backend, y
`CORS_ORIGINS` en el backend con el dominio del frontend.

---

## Scripts

| Comando               | Qué hace                                             |
| --------------------- | ---------------------------------------------------- |
| `npm run dev`         | Backend y frontend en paralelo                       |
| `npm run build`       | Compila el frontend                                  |
| `npm start`           | Aplica migraciones y arranca el backend en producción|
| `npm run db:migrate`  | Crea y aplica una migración (desarrollo)             |
| `npm run db:push`     | Sincroniza el esquema sin migración (prototipado)    |
| `npm run db:seed`     | Siembra currículo, admin y datos de ejemplo          |
| `npm run db:limpiar`  | Simula el borrado de los datos de ejemplo            |
| `npm run curso unity` | Importa un curso completo desde `backend/prisma/cursos/` (`unity`, `web`, `blender`, `diseno`, `ilustracion`) |
| `SEED_ON_START=true`  | Variable que hace que el arranque siembre la base    |
| `npm run db:generate` | Regenera el cliente de Prisma                        |

---

## Estructura

```
backend/
  prisma/
    schema.prisma      modelo de datos
    curriculum.js      los 11 módulos y sus 44 clases del curso de Python
    cursos/            cursos importables (unity, web, blender, diseno, ilustracion)
    seed.js            siembra idempotente
  src/
    app.js, server.js  arranque de Express
    config/            variables de entorno validadas
    middleware/        auth, validación (zod) y errores
    routes/            un archivo por área funcional
    services/          cálculos de balance, cartera y avance por curso
frontend/
  src/
    api/               cliente HTTP y manejo del token
    context/           sesión (AuthContext)
    components/        layout, rutas protegidas y UI compartida
    lib/               marca y generación del PDF del curso
    pages/             una vista por sección, diferenciada por rol
```
