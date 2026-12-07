---
id: time-range-condition
title: Condición Planificación horaria
description: "Usa la condición Planificación horaria de Gladys Assistant para saber si una escena está dentro o fuera de sus franjas horarias y controlar un dispositivo con una sola escena."
sidebar_label: Condición Planificación horaria
---

Esta condición va con el tipo «Franjas horarias» del [activador programado](/es/docs/scenes/scheduled-trigger), disponible desde Gladys 5.3.1. El activador ejecuta la escena al inicio y al final de cada franja. La condición indica a la escena en qué lado de la planificación se encuentra, de modo que una sola escena puede encender un dispositivo al inicio de una franja y apagarlo al final.

En el selector de acciones está en la categoría «Condiciones» con el nombre «Planificación horaria».

## Requisitos

Una escena con un activador programado de tipo «Franjas horarias». Marcas los días y añades una o varias franjas, cada una con un inicio y un final. Una franja puede cruzar la medianoche (se muestra «+1d»).

Sin ese activador, la condición detiene la escena cada vez que se ejecuta, y el editor muestra una advertencia: «Esta escena no tiene un disparador programado «franjas horarias»: esta condición la detendrá cada vez.»

## Campo

**Continuar solo si**:

- «Estamos dentro de una franja horaria» (por defecto): la escena continúa cuando el minuto actual está cubierto por una de las franjas de la escena.
- «Estamos fuera de las franjas horarias»: la escena continúa cuando no lo está.

En caso contrario, la escena se detiene en esta acción.

## Usarla en un bloque Si / Entonces / Si no

Por sí sola, la condición detiene la escena. Lo habitual es usarla dentro de un bloque [Si… Entonces… Si no](/es/docs/scenes/if-then-else-action): la parte «Entonces» se ejecuta cuando estamos dentro de una franja (encender el dispositivo) y la parte «Si no» en caso contrario (apagarlo).

## Ejemplo

Un enchufe de calefactor con una planificación semanal:

1. Activador: activador programado «Franjas horarias», de lunes a viernes, franjas de 06:30 a 08:00 y de 18:00 a 22:30.
2. Acción: un bloque «Si… Entonces… Si no» con la condición «Planificación horaria» en «Estamos dentro de una franja horaria».
3. «Entonces»: encender el enchufe del calefactor. «Si no»: apagarlo.

A las 06:30 la escena se ejecuta y enciende el calefactor, a las 08:00 se ejecuta de nuevo y lo apaga, y así sucesivamente.

## Cómo se calcula la respuesta

- Una franja empieza a su hora de inicio (incluida) y termina a su hora de fin (excluida): dos franjas consecutivas, de 10:00 a 12:00 y luego de 12:00 a 14:00, no dejan hueco ni solapamiento.
- Cuando la escena la inicia una de sus propias tareas de franja horaria, la condición confía durante aproximadamente un minuto en el límite que se activó. Después (tras una acción «Esperar», o en un bucle), y cuando la escena se inicia de otra forma (a mano, por otro activador, por otra escena), calcula la respuesta a partir de todas las franjas de los activadores de franjas horarias de la escena, a la hora actual.
- Para una franja que cruza la medianoche, los días se aplican al inicio: una franja de 22:00 a 06:00 configurada el lunes va del lunes a las 22:00 al martes a las 06:00.

La condición no produce ninguna [variable](/es/docs/scenes/variables).

## Límites

- La condición solo conoce las franjas de la escena en la que está.
- Varios activadores en la misma escena se tienen todos en cuenta: añade un activador por cada conjunto de días distinto (días laborables y fin de semana, por ejemplo).
