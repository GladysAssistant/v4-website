---
id: current-date-time-action
title: Obtener la fecha y hora actuales
description: "Usa la acción Obtener la fecha y hora actuales en una escena de Gladys Assistant para reutilizar la fecha, la hora y una marca de tiempo en las acciones siguientes."
sidebar_label: Fecha y hora actuales
---

Esta acción obtiene la fecha y hora actuales, para que puedas usarlas en las siguientes acciones de la escena: en un mensaje, en un cálculo o para compararlas con otra fecha guardada antes.

La encuentras en el selector de acciones, en la categoría «Avanzado», con el nombre «Obtener la fecha y hora actuales».

## Campo

- **Precisión**: «Segundo», «Minuto» (por defecto), «Hora» o «Día». Todas las variables de la acción se truncan a esta precisión. Selecciona «Segundo» si necesitas una marca de tiempo exacta para un cálculo.

## Variables producidas

La fecha y la hora están en la zona horaria configurada en Gladys, no en la del servidor.

| Variable | Contenido | Ejemplo con la precisión «Minuto» |
| --- | --- | --- |
| Fecha y hora actuales | Fecha y hora | `2026-12-05 14:32` |
| Fecha actual | Fecha, `AAAA-MM-DD` | `2026-12-05` |
| Hora actual | Hora | `14:32` |
| Marca de tiempo actual | Marca de tiempo Unix, en segundos, utilizable en un cálculo | un número |

La hora sigue la precisión elegida: `14:32:10` con «Segundo», `14:00` con «Hora». Con la precisión «Día», la variable de fecha y hora es solo la fecha y la variable de hora vale `00:00`.

Consulta las [variables de escena](/es/docs/scenes/variables) para insertarlas en las acciones siguientes.

## Ejemplo: hace cuánto tiempo se abrió la puerta

Quieres saber hace cuántos minutos se abrió la puerta.

1. Añade una acción «Obtener la fecha y hora actuales» con la precisión «Segundo».
2. En una acción «Establecer una variable» de tipo «Calculado», resta la marca de tiempo de la última apertura (guardada antes en una variable o en un valor de dispositivo) a la variable «Marca de tiempo actual» y divide entre 60. Consulta [Establecer una variable](/es/docs/scenes/set-variable-action) y las [funciones matemáticas](/es/docs/scenes/math-functions).
3. Usa el resultado en una acción «Enviar mensaje».

## Límites

- La acción da la hora en el momento en que se ejecuta, no la hora en que se activó la escena.
- Las variables se truncan, no se redondean: a las 14:32:50 con la precisión «Minuto», la hora es `14:32`.
