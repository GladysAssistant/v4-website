---
id: alarm-actions
title: Acciones de alarma en las escenas
description: "Establece el modo de alarma de una vivienda desde una escena de Gladys Assistant (armada, desarmada, parcial, pánico) y continúa una escena solo si la alarma está en un modo dado."
sidebar_label: Acciones de alarma
---

Dos acciones de escena trabajan con la alarma de una vivienda. Para configurar la propia alarma (modos, retardo antes del armado, código, widget), consulta [¿Cómo configurar tu propio sistema de alarma con Gladys?](/es/docs/dashboard/alarm).

## Establecer el modo de alarma a

Esta acción pone una vivienda en un modo de alarma. En el selector de acciones está en la categoría «Hogar y seguridad» con el nombre «Establecer el modo de alarma a».

**Campos** (ambos obligatorios):

- **Vivienda**: la vivienda afectada.
- **Modo de alarma**: «Armada», «Desarmada», «Parcialmente armada» o «En modo pánico».

**Qué ocurre cuando se ejecuta la escena:**

- La vivienda cambia de modo, como cuando pulsas el botón del [widget de alarma](/es/docs/dashboard/alarm). Los [activadores de alarma](/es/docs/scenes/alarm-trigger) de tus otras escenas se ejecutan en consecuencia y el widget se actualiza.
- Cuando una escena la arma, la alarma se arma de inmediato: no se aplica el «Retardo antes del armado» de la vivienda. El activador «La alarma se está armando» se ejecuta igualmente.
- Si la vivienda tiene un código de alarma, las tabletas de la vivienda se bloquean al armarla.
- Si la vivienda ya está en el modo elegido, la acción puede fallar (por ejemplo con «House is already armed»). Si hace falta, añade antes una condición «Si la alarma está en el modo».

Ejemplo: una escena «Buenas noches» que pone la vivienda en «Parcialmente armada», para vigilar el exterior mientras duermes.

## Si la alarma está en el modo

Esta condición continúa la escena solo si la alarma de una vivienda está en el modo elegido. En caso contrario, la escena se detiene en esta acción. En el selector de acciones está en la categoría «Condiciones» con el nombre «Si la alarma está en el modo».

**Campos** (ambos obligatorios):

- **Vivienda**: la vivienda que se comprueba.
- **Modo de alarma**: «Armada», «Desarmada», «Parcialmente armada» o «En modo pánico».

Ejemplo: una escena activada por el sensor de movimiento del salón, seguida de la condición «Si la alarma está en el modo» en «Armada», y después un mensaje y una imagen de cámara enviados a ti. Sin la condición, la escena también se ejecutaría cuando estás en casa.

La condición también se puede usar en un bloque [Si… Entonces… Si no](/es/docs/scenes/if-then-else-action), para actuar de forma distinta según el modo.

## Límites

- Cada acción apunta a una sola vivienda. Con varias viviendas, añade una acción por vivienda.
- Ninguna de las dos acciones produce una [variable](/es/docs/scenes/variables).
