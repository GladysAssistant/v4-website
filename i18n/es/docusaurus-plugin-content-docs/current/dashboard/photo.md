---
id: photo
title: "Widget de foto"
description: "Muestra una foto o una presentación en el panel de Gladys Assistant, desde cualquier dirección web, incluidas fotos de tu NAS local, incluso a distancia con Gladys Plus."
sidebar_label: Foto
---

El widget «Foto» muestra una foto, o una presentación de varias, en tu panel.

Las imágenes las descarga tu Gladys, no tu navegador. Una foto alojada en un NAS de tu red local se muestra por tanto incluso cuando abres tu panel desde fuera, a través de Gladys Plus.

Con varias fotos, el widget muestra flechas anterior / siguiente y un punto por foto para ir a una de ellas, y cambia de foto solo.

## Requisitos

Cada foto necesita una dirección web (URL) que tu Gladys pueda alcanzar, en `http://` o `https://`, por ejemplo `https://my-nas.local/photos/vacation.jpg`. La dirección debe apuntar directamente a un archivo de imagen.

## Configuración

Ve al panel y haz clic en «Editar». Luego añade un widget «Foto» (consulta [el panel](/es/docs/dashboard/intro) para el funcionamiento general de la edición). El editor ofrece:

| Opción | Qué hace |
| --- | --- |
| «Nombre del widget (opcional)» | Un título mostrado arriba del widget («Ej.: Vacaciones de verano 2025»). Vacío: sin título. |
| «Fotos» | La lista de fotos. Para cada una, la dirección de la imagen y una leyenda opcional («Leyenda (opcional)»), con una vista previa y un botón de papelera para quitarla. «Agregar una foto» añade una línea. |
| «Visualización de la imagen» | «Rellenar (recortar)»: la foto llena el widget y se recorta si hace falta. «Ajustar (imagen completa)»: se muestra la foto entera. |
| «Presentación (segundos)» | El tiempo antes de la foto siguiente, de 0 a 3600 segundos. 10 por defecto. 0 desactiva la presentación. Recomendado: de 10 a 30 segundos. |
| «Mostrar leyendas» | Muestra la leyenda sobre la foto. Activado por defecto. |

Haz clic en «Guardar» cuando termines.

## Límites

- Sin ninguna foto, el widget muestra «No hay fotos configuradas.». Si no se puede cargar una imagen: «No se pudo cargar esta imagen.».
- La dirección debe ser `http://` o `https://` y responder directamente con una imagen (JPEG, PNG, GIF, WebP, AVIF o BMP). Una redirección a otra dirección no se sigue, y una página que no sea una imagen se rechaza.
- Las direcciones de la propia máquina de Gladys (`localhost`, `127.0.0.1`) y las direcciones de enlace local se rechazan. Las direcciones de tu red local (`192.168.x.x`...) están permitidas.
- La imagen de origen puede pesar hasta 25 MB y debe responder en menos de 15 segundos. Gladys la redimensiona a 800 x 400 píxeles como máximo antes de enviarla al panel: el widget sirve para mostrar, no para ver fotos a plena resolución.
- La presentación solo arranca a partir de dos fotos.
