# Tarea 10 · Cafetería con patrones

**Autor:** Oliver Montes Marcos · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 10.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema10`.
> 2. Casi todo viene hecho. Tu trabajo está donde pone `TODO`: en `index.html` y en los cuatro archivos de `js/`.
> 3. Ábrela siempre con Live Server: con doble clic (`file://`) el navegador no carga los módulos.
> 4. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 5. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

«Cafetería con carta, pedido y registro de avisos, hecha con módulos ES y los patrones Factoría, Decorador, Singleton y Observador. Se prueba abriendo index.html con Live Server

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Al escribir crearBebida("cafe") en la consola sale Uncaught ReferenceError: crearBebida is not defined. La función existe en bebidas.js, pero el código se carga como módulo (type="module"), y todo lo que declara un módulo es privado de ese módulo: no se convierte en global ni se cuelga de window. Solo lo puede usar otro módulo que lo importe, como hace app.js con import { crearBebida, anadirExtra } from "./bebidas.js". La consola no importa nada, así que no la encuentra.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

Mi bebida es la «Especial Oliver». Oliver tiene 6 letras, así que cuesta 1 + 0,60 = 1,60 €. Mi extra es el caramelo, que suma 0,30 €, y la «Especial Oliver con caramelo» sale a 1,90 €.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Al quitar una bebida con la ×, el pedido llama a notificar() y avisa a sus cuatro observadores:

pintarPedido vuelve a pintar la lista y el total.
pintarContador cambia el número de bebidas.
anotar añade una línea nueva al registro.
firmar actualiza «Te atiende Oliver · N bebidas».

## Uso de IA

He utilizado Claude para ayuda de los ejercicios y un poco del Readme.
