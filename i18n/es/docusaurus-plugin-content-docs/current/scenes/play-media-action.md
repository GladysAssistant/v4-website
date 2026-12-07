---
id: play-media-action
title: Reproducir música en un altavoz
description: "Usa la acción Reproducir música en un altavoz en una escena de Gladys Assistant para iniciar una canción, un álbum, una lista o una radio del catálogo."
sidebar_label: Reproducir música
---

Esta acción inicia una canción, un álbum, una lista de reproducción o una radio en un reproductor de música. Eliges el contenido con la misma búsqueda que en el widget de música del panel. Está disponible desde Gladys 5.3.

La encuentras en el selector de acciones, en la categoría «Mensajes y notificaciones», con el nombre «Reproducir música en un altavoz».

![Una escena que enciende la cafetera, dice buenos días en el altavoz y después inicia una lista de reproducción](../../../../../static/img/articles/gladys-assistant-5-3/04-scene-play-media-es.webp)

## Qué necesitas

Un reproductor de música proporcionado por una **integración externa** que exponga un catálogo (que permita explorar o buscar su música), por ejemplo la integración [Sonos](/es/docs/integrations/external/sonos/) de la comunidad, cuyo catálogo lista tus favoritos y listas de reproducción de Sonos, o una integración de Spotify. Consulta el [widget Reproductor de música](/es/docs/dashboard/music).

La integración [Google Cast](/es/docs/integrations/external/google-cast/) de la comunidad no tiene catálogo: no se puede usar con esta acción. Para reproducir una URL (una radio web, un sonido...) en un dispositivo Cast, usa su acción «Transmitir un medio», consulta las [acciones proporcionadas por integraciones](/es/docs/scenes/integration-actions).

La integración AirPlay incluida en Gladys tampoco tiene catálogo. Las integraciones Sonos y Google Cast incluidas en Gladys están obsoletas: consulta las [integraciones obsoletas](/es/docs/integrations/deprecated-integrations). Para hacer hablar a un altavoz, usa [Hablar en un altavoz](/es/docs/scenes/play-notification-action).

## Campos

- **Reproductor** (obligatorio): el reproductor de música.
- **Contenido a reproducir** (obligatorio): una vez elegido el reproductor, explora o busca en su catálogo y elige un contenido: una canción, un álbum, una lista de reproducción o una radio. El contenido seleccionado se muestra con su tipo, y el botón «Cambiar» permite elegir otro. Si el reproductor no tiene catálogo, el editor indica «Este reproductor no ofrece catálogo: elija otro reproductor.»
- **Modo**: solo se muestra cuando el reproductor gestiona una cola.
  - «Reproducir ahora (sustituye la reproducción actual)» (por defecto).
  - «Reproducir a continuación»: justo después de la canción actual.
  - «Añadir al final de la cola».

Cambiar de reproductor borra el contenido seleccionado: un contenido solo tiene sentido en el proveedor de su reproductor.

## Variables producidas

La acción no produce ninguna variable.

## Ejemplo: una lista de reproducción por la mañana

1. Activador: cada día laborable a las 7:00.
2. Añade una acción «Encender los interruptores» sobre la cafetera.
3. Añade una acción «Hablar en un altavoz»: «Buenos días». Consulta [Hablar en un altavoz](/es/docs/scenes/play-notification-action).
4. Añade una acción «Reproducir música en un altavoz» sobre el reproductor de la cocina, con tu lista de la mañana, en modo «Reproducir ahora».

## Límites

- El contenido se guarda con el identificador que da la integración. Si la integración está detenida o rechaza la solicitud, la acción falla y la escena se detiene.
- Si migras un altavoz a otra integración, las escenas conservan el contenido del proveedor anterior: solo funciona si la nueva integración usa el mismo proveedor de música.
