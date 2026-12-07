---
id: music
title: "Widget de reproductor de música"
description: "Controla un altavoz desde el panel de Gladys Assistant: carátula, título, progreso, reproducción, aleatorio, repetir, volumen, cola y búsqueda."
sidebar_label: Música
---

El widget «Música» es el reproductor de un altavoz o de un dispositivo de música: ves lo que suena y lo controlas, sin salir del panel.

![El widget de música: la carátula, el título, el progreso y los controles](../../../../../static/img/articles/gladys-assistant-5-3/01-music-player-es.webp)

Desde Gladys 5.3, muestra:

- la carátula, el título, el artista y el álbum de la pista actual;
- una barra de progreso que puedes arrastrar para avanzar o retroceder. Una radio en directo muestra una insignia «En directo» en su lugar;
- reproducir / pausa, anterior y siguiente;
- aleatorio y repetir (desactivado, todo o una pista);
- el volumen y un botón de silencio;
- la cola y una búsqueda, en un panel que se abre sobre el panel de control (desde la parte inferior de la pantalla en un teléfono).

Un control solo se muestra si el reproductor lo ofrece: un reproductor que solo tiene reproducir, pausa y volumen muestra únicamente esos.

## Requisitos

Necesitas un dispositivo de la categoría música, creado por una integración. Los reproductores de música los publica la comunidad: por ejemplo [Sonos](/es/docs/integrations/external/sonos/), [Google Cast](/es/docs/integrations/external/google-cast/), Spotify, Jellyfin, Plex, Volumio, MPD, Lyrion o Yamaha MusicCast. Consulta las [integraciones de la comunidad](/es/docs/integrations/community-integrations).

Las integraciones Sonos y Google Cast incluidas en Gladys están obsoletas: instala su sustituta de la comunidad y migra tus altavoces, consulta las [integraciones obsoletas](/es/docs/integrations/deprecated-integrations).

En el editor del widget solo se ofrecen los reproductores a los que se puede ordenar reproducir. Un dispositivo que solo reproduce notificaciones no aparece: es el caso de la integración incluida [AirPlay](/es/docs/integrations/airplay), que solo reproduce anuncios (la acción «[Hablar en un altavoz](/es/docs/scenes/play-notification-action)» de las escenas).

## Configuración

Ve al panel y haz clic en «Editar». Luego añade un widget «Música» (consulta [el panel](/es/docs/dashboard/intro) para el funcionamiento general de la edición).

El widget tiene una única opción: «Seleccionar dispositivo a controlar». Elige el reproductor y haz clic en «Guardar».

## Usar el reproductor

Dos botones, al final de la fila del volumen, abren un panel que nunca cambia el tamaño de la tarjeta:

- «Cola»: las pistas siguientes, con la actual resaltada. Toca una pista para ir a ella.

![La cola del reproductor](../../../../../static/img/articles/gladys-assistant-5-3/02-music-queue-es.webp)

- «Buscar» (o «Explorar»): escribe un artista, un álbum, una lista o una radio en «Canciones, artistas, listas…», toca un resultado para reproducirlo, o el botón «+» para añadirlo a la cola. Un álbum o una lista se puede abrir, o reproducir entero.

![Buscar en el catálogo del reproductor](../../../../../static/img/articles/gladys-assistant-5-3/03-music-search-es.webp)

Estos paneles solo aparecen si la integración del reproductor los admite. Si la integración está detenida, el widget muestra «La integración no está disponible. Se muestra el último estado conocido.».

## Límites

- Si el reproductor rechaza una orden, el widget muestra «El reproductor no pudo ejecutar la orden.». Si no responde a tiempo: «El reproductor no respondió.».
- El reproductor solo indica su posición cuando ocurre algo (pausa, desplazamiento, pista nueva): entre dos avisos, el panel calcula la barra de progreso.
- No se guarda historial de los estados de un reproductor, así que un dispositivo de música no se puede mostrar en un gráfico.

Para iniciar una lista desde una escena, consulta la acción «Reproducir música en un altavoz» en [las escenas](/es/docs/scenes/play-media-action).
