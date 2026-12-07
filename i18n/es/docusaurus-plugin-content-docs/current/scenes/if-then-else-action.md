---
id: if-then-else-action
title: "Condición: Si... Entonces... Si no..."
description: "Usa la acción Si... Entonces... Si no... en una escena de Gladys Assistant para seguir un camino distinto según una o varias condiciones."
sidebar_label: Si... Entonces... Si no...
---

Esta acción permite que una escena siga un camino distinto según una condición: si se cumplen las condiciones, se ejecuta un grupo de acciones; si no, otro. A diferencia de «Condición sobre variables», que detiene la escena cuando la condición no se cumple, la escena continúa después de un bloque Si... Entonces... Si no...

La encuentras en el selector de acciones, en la categoría «Condiciones», con el nombre «Condición: Si...entonces...si no...».

## Los tres bloques

- **Condiciones**: las pruebas que se realizan. Haz clic en «Añadir condición» para añadir una.
- **Entonces...**: las acciones que se ejecutan si se cumplen todas las condiciones.
- **Si no...**: las acciones que se ejecutan si al menos una condición no se cumple. Este bloque es opcional: si se deja vacío, no ocurre nada en ese caso.

Los bloques «Entonces» y «Si no» se pueden contraer. Contraídos, muestran el número de acciones que contienen.

## Condiciones disponibles

Puedes añadir estas condiciones:

- Condición sobre variables
- Condición de hora
- Planificación horaria
- Condición sobre EDF-Tempo
- Condición sobre Ecowatt (Francia)
- Condición sobre el precio de la electricidad
- Si la alarma está en el modo
- Condición sobre eventos del calendario
- Obtener eventos del calendario
- Si la vivienda está vacía / Si la vivienda no está vacía

Consulta [Condición sobre variables](/es/docs/scenes/continue-only-if-action) y [Condición de hora](/es/docs/scenes/time-condition) para las más habituales.

### Y y O

Las condiciones del bloque se combinan con un Y: **todas** deben cumplirse para que se ejecute el bloque «Entonces».

Para hacer un O, usa un único bloque «Condición sobre variables» y añádele varias condiciones con el botón «+ O».

## Variables

- Una variable producida **antes** del bloque (por ejemplo por una acción «Obtener valor del dispositivo») se puede usar en las condiciones y en las dos ramas.
- Una variable producida por una condición (por ejemplo el evento encontrado por «Condición sobre eventos del calendario») se puede usar en las ramas.

Consulta las [variables de escena](/es/docs/scenes/variables).

## Ejemplo: una acción distinta según la temperatura

Quieres encender un ventilador cuando el salón está caluroso y, si no, cerrar las persianas.

1. Añade una acción «Obtener valor del dispositivo» y selecciona el sensor de temperatura del salón.
2. Añade una acción «Condición: Si...entonces...si no...».
3. En «Condiciones», añade una «Condición sobre variables»: la temperatura es superior a 25 °C.
4. En «Entonces», añade una acción «Encender los interruptores» sobre el ventilador.
5. En «Si no», añade una acción para cerrar las persianas.

## Límites

- Las condiciones se evalúan al mismo tiempo, no una tras otra. Si una condición depende de una variable producida por otra condición del mismo bloque, usa dos bloques anidados.
- Sin ninguna condición, el bloque «Entonces» siempre se ejecuta.
- Una condición que falla por un error (y no porque no se cumpla) detiene la escena.
