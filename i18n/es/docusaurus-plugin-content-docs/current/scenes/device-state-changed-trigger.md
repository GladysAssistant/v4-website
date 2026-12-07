---
id: device-state-changed-trigger
title: Activar una escena cuando cambia el estado de un dispositivo
description: "Activa una escena de Gladys Assistant cuando cambia el estado de un dispositivo, como una bajada de temperatura o una luz que se enciende, con condiciones personalizadas."
sidebar_label: Cambio de estado de un dispositivo
---

Imagina que quieres crear una escena que realice una acción concreta cuando la temperatura de una habitación determinada baje de 20 °C.

Para ello necesitas un desencadenante "Cambio de estado de un dispositivo".

Haz clic en "Nuevo desencadenante" y selecciona "Cambio de estado de un dispositivo":

![Activar una escena cuando cambia el estado de un dispositivo](../../../../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-1.jpg)

Selecciona la funcionalidad del dispositivo que quieres "vigilar".

Por ejemplo, en nuestro caso, seleccionaremos un sensor de temperatura de la cocina:

![Activar una escena cuando cambia el estado de un dispositivo](../../../../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-2.jpg)

Indica en qué condición este desencadenante debe ejecutar la escena.

En nuestro caso, queremos que la escena se ejecute si "la temperatura es inferior a 20 °C":

![Activar una escena cuando cambia el estado de un dispositivo](../../../../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-3.jpg)

Según el tipo de dispositivo que selecciones en este desencadenante, la interfaz se adapta. Por ejemplo, si quieres ejecutar una escena "cuando se encienda la luz de la cocina", la interfaz tendrá este aspecto:

![Activar una escena cuando cambia el estado de un dispositivo](../../../../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-4.jpg)

## Vigilar varios dispositivos

Puedes seleccionar varias funciones del mismo tipo en un mismo activador: la escena se inicia en cuanto una de ellas cumpla la condición. Por ejemplo, un solo activador puede vigilar todos los sensores de puertas de la casa.

Para saber qué dispositivo inició la escena, usa las variables del activador (nombre del dispositivo, nombre de la función, nuevo valor, valor anterior): consulta las [variables de escena](/es/docs/scenes/variables).

## Reaccionar a cualquier cambio

En lugar de una condición sobre el valor, puedes marcar «Iniciar la escena en cualquier cambio de estado, sea cual sea el valor». La escena se inicia entonces cuando el dispositivo publica su primer valor, o un valor diferente del anterior, incluidas pequeñas variaciones de un sensor. Esta opción no se ofrece para las funciones que ya se comportan como un evento, como la pulsación de un botón o un timbre.

## Esperar antes de ejecutar la escena

Marca «Ejecutar la escena después de que la condición haya sido válida durante:» e introduce una duración en segundos o minutos. La escena solo se ejecuta si la condición sigue siendo válida durante toda la duración. Por ejemplo: ejecutar la escena si la puerta ha estado abierta 30 segundos. Esta opción no está disponible junto con «cualquier cambio de estado».
