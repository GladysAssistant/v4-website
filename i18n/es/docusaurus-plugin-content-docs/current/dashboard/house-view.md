---
id: house-view
title: "Widget Vista de la casa"
description: "Muestra una ilustración de tu casa en el dashboard de Gladys Assistant, con los valores en vivo de tus dispositivos colocados justo donde corresponden."
sidebar_label: Vista de la casa
---

El widget «Vista de la casa» muestra una ilustración de tu casa con valores en vivo colocados encima: la producción solar en el tejado, la temperatura del salón, el estado de la puerta del garaje.

![El widget Vista de la casa en la parte superior del dashboard](../../../../../static/img/articles/gladys-assistant-5/02-horizon-closeup-en.webp)

Cada pin muestra un icono (derivado del tipo de función), una etiqueta opcional y el valor actual. Los valores se actualizan en vivo, sin recargar la página. Disponible desde Gladys 5.0.

## Requisitos previos

Debes tener al menos un dispositivo conectado a Gladys, para colocar sus valores sobre la imagen.

## Configuración

Ve al dashboard, entra en el modo de edición y añade el widget «Vista de la casa». El funcionamiento general de la edición (secciones, columnas, selector de widgets) se describe en [la página del dashboard](/es/docs/dashboard/intro).

El widget tiene estas opciones:

- **Nombre del widget (opcional)**: un título mostrado encima de la imagen. Déjalo vacío para no tener título.
- **Elegir una ilustración**: elige una de las ilustraciones incluidas con Gladys (tres casas y un apartamento).
- **O suba su propia imagen**: usa tu propia imagen en su lugar. Los formatos son PNG, JPEG y WebP. Si la subida falla, prueba con una imagen más pequeña.
- **Valores en vivo sobre la imagen**: una vez elegida la imagen, se muestra en el editor:
  - Haz clic en la imagen para colocar un pin.
  - Arrastra un pin para moverlo, o selecciónalo y usa las teclas de flecha (con Mayús para pasos más finos).
  - Para cada pin, elige la **Función del dispositivo** que mostrará y, si quieres, una **Etiqueta** (por ejemplo «Solar»).
  - El botón de papelera de un pin lo elimina.

Haz clic en «Guardar» para aplicar.

## Límites

- Un widget admite como máximo 50 pines. Pasado ese número, el editor te pide quitar uno antes de colocar uno nuevo.
- El widget solo se muestra una vez elegida una ilustración o una imagen. Hasta entonces muestra «Elija una ilustración en la configuración del widget.»
