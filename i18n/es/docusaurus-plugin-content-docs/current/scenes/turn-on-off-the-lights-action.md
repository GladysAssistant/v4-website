---
id: turn-on-off-the-lights-action
title: Encender/apagar las luces en una escena
description: "Enciende o apaga tus luces en una escena de Gladys Assistant para automatizar el despertar, un modo cine, la salida de casa y mucho más."
sidebar_label: Encender/apagar la luz
---

En domótica, controlar la luz suele ser una de las acciones más utilizadas.

- ¿Despertarte con luz además de música?
- ¿Apagar todas las luces cuando sales de casa?
- ¿Encender la luz cuando entras en una habitación?
- ¿Un modo cine que apaga las luces del salón?

Todo esto es posible con Gladys. 😀

## Controlar las luces en una escena

Si quieres encender luces en una escena, puedes añadir a tu escena la acción "Encender la luz" y seleccionar las luces que quieres encender.

![Encender las luces](../../../../../static/img/docs/en/scenes/turn-on-off-the-lights-action/turn-on.png)

Para apagar las luces en una escena, puedes añadir a tu escena la acción "Apagar la luz" y seleccionar las luces que quieres apagar.

![Apagar las luces](../../../../../static/img/docs/en/scenes/turn-on-off-the-lights-action/turn-off.png)

## Alternar una luz

La acción «Alternar las luces» invierte el estado actual de las luces seleccionadas: una luz encendida se apaga y una luz apagada se enciende. Cada luz se trata por separado, de modo que una mezcla de luces encendidas y apagadas queda invertida, no todas en el mismo estado.

Si una luz no se puede conmutar (inaccesible, eliminada), las demás se alternan igualmente y la escena continúa.

## Hacer parpadear una luz

La acción «Hacer parpadear las luces» hace parpadear luces para llamar la atención, por ejemplo cuando alguien llama al timbre o salta una alarma.

- **Seleccione las luces que desea hacer parpadear**: se pueden elegir luces y enchufes.
- **Duración (en segundos)**: cuánto tiempo parpadean las luces (el campo sugiere 3).
- **Modo**: «Lento» (la luz cambia de estado cada segundo), «Medio» (cada medio segundo) o «Rápido» (cinco veces por segundo). «Lento» está seleccionado por defecto.

Al terminar el parpadeo, cada luz vuelve al estado que tenía antes de la acción. La escena espera al final del parpadeo antes de ejecutar la acción siguiente: la duración también retrasa el resto de la escena.
