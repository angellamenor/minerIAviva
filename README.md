# MinerIA viva

Web del proyecto (`index.html`) y app instalable (`app/`), publicadas con GitHub Pages en https://mineriaviva.com

## Añadir los chatbots de «Probar»

Abre `app/index.html`, busca `var CHATBOTS` (al principio del `<script>`) y pega en `url` el enlace público de cada chatbot de PartyRock (Compartir › «Cualquiera en la web»). Si `url` está vacío, el chatbot aparece como «Muy pronto». Puedes cambiar nombre, papel y resumen, y añadir o quitar entradas.

## Actualizar la app

Cada vez que cambies algo dentro de `app/`, sube el número de `CACHE` en `app/sw.js` (ahora va por `mineriaviva-v2`) para que los móviles con la app instalada reciban la actualización.

## Archivos

- `index.html`: la web.
- `img/`: logo en SVG (con y sin lema, en negro y en blanco), favicon, imagen para redes (`og.png`), QR de la app y fotografía.
- `app/index.html`: la app completa (animación de arranque, Probar y Colaborar en 4 pasos).
- `app/manifest.webmanifest`, `app/sw.js`, `app/icons/`: lo necesario para instalarla y que funcione sin conexión.
- `app/index.html#web` abre la app sin proponer la instalación (útil para proyectarla).

Lo que escribe cada persona en la app se guarda solo en su navegador.

## Materiales

La sección Materiales (dentro de «¿Cómo participar?») se rellena desde la lista `MATERIALES`, al final de `index.html`. Los PDF de aula están en `materiales/`, cada uno con su portada (`-cover.jpg`). Tipos: `guia`, `aula`, `testimonio-texto`, `testimonio-audio` y `video`. Con `destacado: true` una ficha ocupa todo el ancho.
