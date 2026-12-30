# La imagen de horarios para mandar a las familias

`horarios.html` genera la imagen de disponibilidad que se manda por WhatsApp.

## Cambiar los horarios

Al final del fichero hay una sola tabla que editar:

```js
const FILAS = [
  ['7:00 AM',  [1,1,1,1,1,1]],   // Lunes, Martes, Miércoles, Jueves, Viernes, Domingo
  ['8:00 AM',  [1,1,1,0,1,1]],   // 1 = libre, 0 = ocupado
  ...
];
```

Un `0` pinta la casilla gris; un `1`, azul con su palomita. Si una fila queda
toda a cero se dibuja más delgada, como la del mediodía.

## Volver a generar la imagen

Se abre el HTML en el navegador y se hace una captura de la tarjeta, o con
Playwright:

```js
await page.goto('file:///ruta/a/docs/horarios/horarios.html');
await page.locator('.hoja').screenshot({ path: 'horarios.png' });
```

Con `deviceScaleFactor: 2` sale a 2000 px de ancho, que es lo que conviene
para que se lea bien en un teléfono.

## Por qué está hecho así

**La marca de agua es `frontend/public/background.svg`**, el mismo dibujo del
sitio, con los mismos ajustes que `Fondo.jsx`: opacidad `.07` y saturación
`.55`. Así el calendario y la web se ven de la misma casa en vez de inventar
un fondo distinto para cada cosa. Por encima de `.10` el texto deja de leerse
cómodo.

**Las horas se escriben una sola vez, en la columna de la izquierda.**
Repetirlas en las 84 casillas llenaba la imagen de texto y hacía más lento
encontrar un hueco, que es lo único que viene a hacer quien la recibe.

**Dice la zona horaria.** Colombia y Ecuador coinciden en GMT−5, pero quien
reciba esto desde México o Argentina necesita saber de dónde son las horas.
