# A2 Key practice tests (unofficial)

Simulador de práctica del formato del examen A2 Key en ordenador. Contenido original; no es material de Cambridge.

## Archivos
- `index.html` — página de inicio con la lista de tests.
- `test.html` — el motor (navegación, reloj, corrección). No hay que tocarlo.
- `pics.js` — biblioteca de dibujos para las preguntas con imágenes.
- `tests/list.js` — lista de tests que aparecen en la página de inicio.
- `tests/test1.js` — contenido del test 1.
- `audio/<id>/` — opcional: `listening-part2.mp3`, `listening-part3.mp3`, `listening-part5.mp3` (con la repetición incluida). Si no existen, lee la voz del navegador.

## Añadir un test
1. Copiar `tests/test1.js` como `tests/test2.js`.
2. Dentro, cambiar `test1` por `test2` y el título.
3. Cambiar el contenido.
4. En `tests/list.js`, quitar `soon:true` de la línea de `test2` (o añadir una línea nueva).

## Publicar
Subir todo a un repositorio de GitHub y activar GitHub Pages (Settings → Pages → rama `main`, carpeta raíz).
