# Tarea 9 · Laboratorio de eventos

**Autor:** Oliver Montes Marcos · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Una página con seis cards, una por ejercicio: formas de enganchar un evento, teclado, captura y burbujeo, delegación, expresiones regulares y cookies. Todo el código está en `js/app.js`. Para probarla: abrir la carpeta en VS Code, pulsar **Go Live** y abrir la consola (F12), porque con doble clic (`file://`) no se guardan las cookies.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Mi nombre en la navbar y en la pestaña, las seis cards vacías y, en el ejercicio 6, «No hay preferencias guardadas.» porque todavía no hay cookies.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Con `.onclick` sale una sola línea porque la propiedad solo guarda una función: la segunda asignación sustituye a la primera. `addEventListener` añade manejadores a una lista, así que se ejecutan los dos. «Solo una vez» lleva `{ once: true }` y el segundo clic ya no escribe nada.
Al pulsar Mayús + A, `e.key` es «A» (el carácter que sale) y `e.code` es «KeyA» (la tecla física, igual con o sin Mayús). En la casilla del código postal, `preventDefault()` cancela la letra antes de que se escriba.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

El evento primero baja (captura: exterior → medio → interior) y luego sube (burbujeo: interior → medio). En «medio» se llama a `stopPropagation()` y por eso «exterior» no recibe el burbujeo. `e.target` siempre es «interior» (donde se hizo clic) y `e.currentTarget` cambia: es la caja cuyo manejador se está ejecutando.
En la lista, las ideas nuevas se tachan y se borran sin tener ningún manejador propio: el clic sube hasta `#ideas` y allí `closest("li")` dice cuál se ha pulsado.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

«512345678» falla porque un teléfono no puede empezar por 5, y «1234ABC» porque la A es una vocal. `^` y `$` obligan a que la expresión cubra el texto entero; sin ellos, «x612345678x» pasaría como teléfono. Sin la `g`, `replace()` solo oculta el primer teléfono y `match()` devuelve solo la primera coincidencia.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

La página entera: después de guardar con el tema oscuro y recargar, la página lee las cookies y aplica el tema; después volví a probar los otros cinco ejercicios para que se vea todo funcionando. En `document.cookie` están `nombre` (codificado con `encodeURIComponent`) y `tema`. Cada cookie lleva `max-age` (30 días en segundos), `path=/` (válida en todo el sitio) y `SameSite=Lax` (no se envía en peticiones de otras webs). Para borrarlas se escriben vacías con `max-age=0` y el mismo `path`.

## Reflexión

Gracias al burbujeo, un clic en un `<li>` sube hasta la lista, y por eso basta con un solo manejador en `#ideas` para todas las ideas, incluidas las que se crean después sin ningún `addEventListener`. Con la delegación hay menos manejadores, el código es más corto y no hay que acordarse de engancharle uno a cada elemento nuevo.

Comprobar un formato con una expresión regular en el navegador sirve para avisar al usuario al momento, pero no es seguro: se puede desactivar JavaScript, cambiar el código desde F12 o mandar los datos directamente al servidor. Por eso el servidor tiene que volver a comprobarlo todo.

En una cookie guardaría cosas que no importa que se vean, como el tema, el idioma o el nombre para saludar. Nunca guardaría contraseñas, datos bancarios ni datos personales, porque se pueden leer desde JavaScript y viajan en cada petición al servidor.

## Fuentes

- [MDN · EventTarget.addEventListener()](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener)
- [MDN · Introducción a los eventos (burbujeo y captura)](https://developer.mozilla.org/es/docs/Learn/JavaScript/Building_blocks/Events)
- [MDN · KeyboardEvent.key y KeyboardEvent.code](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key)
- [MDN · Expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN · Document.cookie](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)
- [regex101](https://regex101.com/)

## Uso de IA

He usado Claude (Claude Code, en VS Code) para resolver los TODO de `js/app.js`, redactar las explicaciones de las capturas y la reflexión del README, y tomar las capturas con un navegador automático en mi equipo. Después he revisado el código y lo he probado con Live Server y la consola abierta.
