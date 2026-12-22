# Logos oficiales de las herramientas

Guarda aquí el logo de cada herramienta con el nombre exacto de su `id`, en SVG o PNG:

    unity.svg      python.svg     figma.svg      blender.svg
    roblox.svg     photopea.svg   vscode.svg     javascript.svg
    html.svg       css.svg        csharp.svg     lua.svg
    scratch.svg

La página los usa automáticamente en cuanto existen. Mientras no estén, se dibuja
un glifo propio y no se ve nada roto, así que puedes ir poniéndolos de a uno.

Los `id` salen de `frontend/src/lib/herramientas.js`.

## Dónde conseguirlos, y qué mirar antes

Cada empresa publica sus logos en su propia página de marca, con sus condiciones.
Búscalas como "<herramienta> brand assets" o "<herramienta> press kit". Antes de
usar uno, lee qué permite:

- **Blender** es el más permisivo: su logo se puede usar libremente.
- **Python** permite usar el logo para referirse a Python, con sus pautas.
- **Figma**, **Unity** y **Roblox** tienen condiciones más estrictas sobre el uso
  de su marca por terceros. Léelas: algunas distinguen entre decir "enseñamos X"
  y usar su logotipo en publicidad.
- **HTML**, **CSS** y **JavaScript** no son productos de una empresa: sus iconos
  habituales son de uso libre.

Nombrar la herramienta que de verdad se enseña es el uso legítimo de una marca
ajena. Poner su logotipo en material de venta no siempre lo es, y eso lo decide
quien lee las condiciones: tú.

## La alternativa que vende más

Una captura o un GIF de una clase tuya, o del trabajo de un alumno, es tuyo, no
necesita permiso de nadie y convence más que cualquier logo. Para eso está la
prop `imagen` de `IlustracionCurso`.
