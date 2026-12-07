---
id: calendar-events-action
title: Obtener eventos del calendario
description: "Usa la acción Obtener eventos del calendario en una escena de Gladys Assistant para obtener los de hoy, mañana o las próximas horas y reutilizarlos en un mensaje."
sidebar_label: Eventos del calendario
---

Esta acción obtiene los eventos de tus calendarios compartidos en un intervalo de tiempo y los pasa a las siguientes acciones de la escena como variables: una frase lista para usar, una lista detallada, el número de eventos y la lista sin procesar. Es perfecta para un anuncio matinal en un altavoz. Está disponible desde Gladys 4.86.

La encuentras en el selector de acciones, en la categoría «Avanzado», con el nombre «Obtener eventos del calendario».

## Campos

- **Buscar en los siguientes calendarios compartidos**: los calendarios en los que buscar. Solo se muestran los calendarios compartidos. Consulta [Calendario](/es/docs/using-gladys/calendar).
- **Obtener eventos**: el intervalo de tiempo.
  - «Hoy»: desde el inicio hasta el final del día actual.
  - «Mañana»: desde el inicio hasta el final de mañana.
  - «En las próximas X horas»: a partir de ahora, durante el número de horas que introduzcas en «Número de horas» (un número entero, al menos 1).
- **Si no se encuentra ningún evento**: «Continuar la escena» (por defecto) o «Detener la escena».

Un evento se devuelve si **empieza** dentro del intervalo: un evento que empezó antes del inicio del intervalo no se devuelve. Los días se calculan en la zona horaria configurada en Gladys.

## Variables producidas

| Variable | Contenido |
| --- | --- |
| Frase resumen de los eventos | Los eventos separados por comas, con su hora de inicio, por ejemplo `Dentista at 14:30, Reunión at 16:00` (la palabra de enlace solo está traducida al inglés, francés y alemán). Los eventos de día completo solo muestran su nombre. |
| Lista detallada de eventos (una línea por evento) | Una línea por evento, que empieza por `- `, con el lugar entre paréntesis si lo hay. |
| Número de eventos | El número de eventos encontrados. |
| Lista sin procesar de eventos | La lista de eventos como datos (nombre, lugar, descripción, inicio, fin). No es legible en un mensaje: usa las otras variables para escribir un mensaje. |

Las horas de las frases se escriben en el idioma del usuario que creó el calendario.

Consulta las [variables de escena](/es/docs/scenes/variables) para insertarlas en las acciones siguientes.

## Ejemplo: anunciar el día en un altavoz cada mañana

1. Activador: un activador horario, cada día laborable a las 7:30. Consulta [Activador programado](/es/docs/scenes/scheduled-trigger).
2. Añade una acción «Obtener eventos del calendario» sobre tu calendario compartido, para «Hoy», con «Si no se encuentra ningún evento» en «Detener la escena».
3. Añade una acción «Hablar en un altavoz» con un texto como «Tienes» + la variable «Número de eventos» + «eventos hoy:» + la variable «Frase resumen de los eventos». Pulsa `{{` en el campo de texto para insertar las variables. Consulta [Hablar en un altavoz](/es/docs/scenes/play-notification-action).

También puedes usar esta acción como condición en un bloque [«Condición: Si...entonces...si no...»](/es/docs/scenes/if-then-else-action): con «Detener la escena» seleccionado, se ejecuta la rama «Si no» cuando no hay ningún evento.

## Límites

- En la lista solo están disponibles los calendarios **compartidos**.
- Los eventos que empezaron antes del intervalo (por ejemplo una reunión ya en curso) no se devuelven. Para comprobar si un evento está en curso ahora mismo, consulta [Condición sobre eventos del calendario](/es/docs/scenes/calendar-event-is-running-condition).
- «Detener la escena» sin eventos detiene toda la escena (fuera de un bloque «Si... Entonces... Si no...»).
