---
id: user-presence
title: "Widget Presencia de usuarios"
description: "Muestra en el dashboard de Gladys Assistant quién está en casa y quién ha salido, y define la presencia de cada usuario desde las escenas con cualquier fuente."
sidebar_label: Presencia del usuario
---

El widget «Presencia de usuarios» muestra qué usuarios están en casa y cuáles no.

![Presencia de los usuarios en el panel](../../../../../static/img/docs/en/scenes/user-presence/dashboard-box.png)

Para cada usuario, el widget muestra el avatar, el nombre y una insignia:

- **En casa** (verde): el usuario está en casa.
- **Salió (hace 2 horas)** (rojo): el usuario salió, y cuándo.
- **Nunca visto en casa** (rojo): Gladys nunca ha visto a este usuario en casa.

Las insignias se actualizan en vivo cuando cambia una presencia.

## Configuración

Ve al dashboard, entra en el modo de edición y añade el widget «Presencia de usuarios». El funcionamiento general de la edición se describe en [la página del dashboard](/es/docs/dashboard/intro).

El widget tiene una sola opción: los **usuarios** que se mostrarán. Elige uno o varios usuarios en la lista. Sin selección, el widget muestra «No hay usuarios seleccionados. Puede editar este widget para seleccionar los usuarios que se mostrarán.»

Haz clic en «Guardar» para aplicar.

## Definir la presencia de un usuario

Gladys no detecta la presencia por sí sola: la presencia de un usuario se define mediante escenas. Puedes hacerlo de dos maneras:

- Manualmente, lanzando la escena cuando sales o llegas a casa (útil, pero quizá algo limitante; ¡es mejor automatizarlo!).
- O bien automatizar la detección de presencia: puede ser un botón en la entrada, una detección de movimiento si vives solo, una app Tasker que envíe un mensaje MQTT cuando te conectas al Wi-Fi de casa o un localizador Nut. ¡Tú eliges!

Tenemos tutoriales sobre la [detección por Bluetooth](/es/docs/integrations/bluetooth/) y el [escaneo de red](/es/docs/integrations/lan-manager/).

### Definir al usuario como «presente en casa» en una escena

El objetivo de esta acción es decirle a Gladys: «Se ha detectado al usuario en casa».

Con esta información, Gladys podrá:

- Activar un evento de «vuelta a casa» si el usuario estaba marcado antes como ausente.
- No hacer nada si el usuario ya estaba en casa.

Para configurarlo, añade a una escena la acción «Usuario visto en casa» y elige después el **Usuario** y la **Casa**:

![Usuario visto en casa](../../../../../static/img/docs/en/scenes/user-presence/user-seen-at-home.png)

### Definir al usuario como «fuera de casa» en una escena

El objetivo de esta acción es informar a Gladys: «El usuario no está en esta casa».

Con esta información, Gladys podrá:

- Activar un evento de «salida de casa» si el usuario estaba marcado antes como presente en casa.
- No hacer nada si el usuario no estaba marcado como presente o si ya estaba marcado como ausente de **esta** casa.

Para configurarlo, añade a una escena la acción «Usuario fuera de casa» y elige después el **Usuario** y la **Casa**:

![El usuario ha salido de casa](../../../../../static/img/docs/en/scenes/user-presence/user-left-home.png)

La acción «Comprobar presencia del usuario» lo hace por ti: marca a un usuario como «fuera de casa» cuando ninguno de los dispositivos seleccionados se ha visto en casa durante los últimos minutos que elijas.
