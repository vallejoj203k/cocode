# El ejercicio de capas, paso a paso en ibisPaint

Para que lo ensayes antes de la clase. Unos 15 minutos.

> **De dónde salen estos pasos.** Del manual oficial de ibisPaint
> (ibispaint.com/lecture). Los nombres de los botones van en inglés tal como
> los da el manual, porque tu app puede estar en español o en inglés y así los
> reconoces igual.
>
> **Lo que no pude verificar** va marcado. El manual avisa de que sus capturas
> son de la versión de iPhone, así que en PC la colocación puede cambiar
> aunque los botones se llamen igual.

---

## 0 · Lo primero que debes activar en PC

El manual lo llama **Floating Layer Window**, y dice que **solo existe en
tabletas y PC**:

> Abre la ventana de capas y toca el botón de ventana flotante, o arrastra la
> barra de mover.

Eso deja el panel de capas **siempre visible** mientras dibujas, en vez de
tener que abrirlo y cerrarlo cada vez.

**Actívalo antes de la clase.** Vas a compartir pantalla, y que el panel de
capas esté a la vista todo el rato hace que ella entienda lo que pasa sin que
se lo expliques.

Lo mueves arrastrando la barra y lo cambias de tamaño por su esquina inferior
derecha.

---

## 1 · Un dibujo nuevo

Se crea desde **My Gallery**, que el manual describe como el índice de tus
propias obras:

> Cuando estás creando una obra, usas My Gallery.

*No pude confirmar el nombre exacto del botón de "nuevo lienzo" en la versión
de PC. Está en My Gallery; búscalo ahí, es el único que crea algo.*

---

## 2 · Abre la ventana de capas

El botón se llama **[Layer Window]** y es el que abre el panel.

Dos cosas que el manual aclara y conviene saber:

- **El fondo del lienzo es blanco, pero las capas que creas son
  transparentes.** Por eso se pueden apilar.
- La ventana se cierra con el botón **[↓]**.

---

## 3 · Las cuatro capas

**Para añadir**: el botón **[Add Layer]** — *"añade una capa en blanco"*.

Necesitas cuatro, en este orden de abajo hacia arriba:

```
   BOCETO     ← arriba
   LÍNEA
   PELO       ← en su propia capa: de esto depende el truco
   PIEL       ← abajo
```

**Para reordenar**: arrastra el **[Reorder Handle]** de la capa hacia arriba o
hacia abajo. Es el asa de la fila, no la fila entera.

**Para renombrar**: abre el **[Menu]** de la ventana de capas y elige
**[Rename Layer]**. Vale la pena: con cuatro capas sin nombre te pierdes.

**Para esconder**: el botón **[Layer Display/Hide]** de esa fila.

---

## ⚠️ El error que te va a pasar

El manual lo advierte literalmente:

> *Los principiantes a menudo olvidan volver a cambiar la capa actual, así que
> ten cuidado.*

Tocas una capa para que sea la **Current Layer**. Si dibujas creyendo que
estás en otra, el trazo aparece donde no querías.

**Dilo en voz alta cada vez que cambies**: *"ahora estoy en la capa del
pelo"*. A ella le va a pasar lo mismo, y oírtelo decir se lo enseña.

---

## 4 · El boceto y la opacidad

Dibuja en la capa **BOCETO** un óvalo y dos líneas para ubicar ojos y boca.
Flojito, treinta segundos.

Después, con esa capa seleccionada, busca el deslizador **[Opacity]** en la
ventana de capas y bájalo. El manual usa de ejemplo pasar de 100% a 40%.

> *Si el boceto tiene trazos oscuros, cuesta ver las líneas que vas a calcar
> encima. Bajar la opacidad las aclara.*

**Para la clase, para un segundo aquí.** Es lo que más sorprende a quien nunca
lo ha visto.

---

## 5 · La línea y los colores

Capa **LÍNEA**: repasa el boceto con trazo firme.

Capa **PIEL**: pincel grande, color de piel, pinta la cara.

Capa **PELO**: otro color, el pelo.

Esconde el boceto con **[Layer Display/Hide]**. Ya tienes un dibujo terminado.

---

## 6 · EL TRUCO

El manual lo explica así:

> Abre la ventana de capas, selecciona la capa, y toca **[Alpha Lock]** para
> activarlo.
>
> *Con el alpha lock desactivado el color se sale del dibujo. Si lo activas,
> el color se queda dentro.*

Lo que hace, en sus palabras: *"permite editar solo el área opaca de la capa"*.

Así que: capa **PELO** → **[Alpha Lock]** → pincel grande → brochada sin
cuidado. Solo se pinta el pelo.

### Dos avisos del manual

**[Alpha Lock] no funciona en carpetas de capas ni en capas vectoriales.** Si
por accidente creaste una capa vectorial, el botón no hará nada. Usa siempre
**[Add Layer]**, que crea una capa normal — las vectoriales se crean con otro
botón distinto.

*Esto es exactamente la clase de sorpresa que querías evitar.*

**Hay una alternativa**: el botón **[Clipping]**. El manual dice que logra lo
mismo, pero necesita una capa extra. Si el alpha lock te falla, ahí lo tienes.

---

## 7 · Guardar

El manual cubre bien cómo publicar en su galería en línea, pero **no pude
verificar el paso exacto para exportar la imagen al computador en la versión
de PC**. Búscalo antes de la clase 1.4, que es donde el curso exporta por
primera vez. Hoy no lo necesitas.

Lo que sí está documentado: en el **[Menu]** hay **[Save Layer as Transparent
PNG]**, que guarda *una capa* como PNG transparente.

---

## Lo que tienes que saber decir

No los botones. Esto:

1. **Las capas son hojas transparentes apiladas.**
2. **El orden importa**: el color va debajo de la línea.
3. **La opacidad** convierte el boceto en calco y luego se esconde.
4. **Lo que está en su propia capa se cambia sin tocar lo demás.**

Si algo no está donde dice aquí, no pierdas la clase buscándolo: enséñale el
concepto escondiendo y mostrando la capa del pelo con **[Layer
Display/Hide]**. Demuestra lo mismo y no puede fallar.

---

**Fuentes:** manual oficial de ibisPaint —
[Sobre las capas](https://ibispaint.com/lecture/index.jsp?no=06) ·
[Alpha Lock](https://ibispaint.com/lecture/index.jsp?no=31) ·
[Detalle de la ventana de capas](https://ibispaint.com/lecture/index.jsp?no=156)
