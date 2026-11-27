# Tarea 8 · Formulario de inscripción

**Autor:** Oliver Montes Marcos · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Formulario de inscripción a las Jornadas de Desarrollo Web 2026, validado con JavaScript, y la página `recibido.html`, que enseña lo que llega por GET. Para verlo: abrir la carpeta en VS Code, pulsar **Go Live** y probar el formulario con la consola abierta (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

El formulario recién cargado, con mi nombre en la navbar y los dos fieldset, «Tus datos» y «Tu inscripción».

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Antes de poner `novalidate`, el navegador para el envío y saca su propio globo en el primer campo que falla: con «Oliver 123» el `pattern` del nombre no se cumple y debajo aparece el `title` del campo. Al quitar el `required` con F12 y enviar el campo vacío, el formulario se envía sin quejarse: cualquiera puede cambiar el HTML de su navegador, así que el servidor tiene que validar siempre.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

En la URL viajan, detrás del `?`, los pares `name=valor` separados por `&`, con las tildes y los espacios codificados. «Repite el correo» no llega porque no tiene `name`. Una contraseña nunca iría por GET: se quedaría en la barra de direcciones, en el historial y en los registros del servidor.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

Cada error sale debajo de su campo según `validity`: los vacíos con el texto de `OBLIGATORIOS`, el correo mal escrito con `typeMismatch`, el nombre corto con `tooShort` y el teléfono o la fecha con el `title` del campo.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

El contador y el nivel se actualizan con el evento `input`, el segundo correo marca el error de `setCustomValidity` y el resumen se pinta con `FormData`.

## Reflexión

Validando con JavaScript decido yo el texto de cada error, lo enseño junto a su campo con el estilo de Bootstrap y puedo hacer comprobaciones que el HTML no tiene, como que los dos correos coincidan. Además, los errores desaparecen en cuanto se corrigen y el foco va al primero. Pero tanto la validación del navegador como la mía se hacen en el cliente: se pueden saltar quitando atributos con F12, desactivando JavaScript o mandando la petición a mano. Por eso el servidor tiene que volver a validarlo todo. Si el manejador del submit es una flecha, `this` no es el formulario sino `window`, porque las flechas no tienen `this` propio; por eso uso `e.target`.

## Fuentes

- [MDN · Validación de formularios en el lado del cliente](https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [MDN · ValidityState](https://developer.mozilla.org/es/docs/Web/API/ValidityState)
- [MDN · URLSearchParams](https://developer.mozilla.org/es/docs/Web/API/URLSearchParams)
- [MDN · FormData](https://developer.mozilla.org/es/docs/Web/API/FormData)
- [Bootstrap 5.3 · Validation](https://getbootstrap.com/docs/5.3/forms/validation/)

## Uso de IA

He usado Claude (Anthropic) para ayuda del código y el README a partir del enunciado y la plantilla. También para sacar las capturas en mi equipo: abrió mi página en mi Chrome desde un servidor local, rellenó el formulario con un script y guardó las imágenes en `capturas/`. Después las he revisado una a una.
