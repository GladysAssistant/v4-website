---
id: thermostat-schedule-action
title: Cambiar el horario de los termostatos
description: "Haz que uno o varios termostatos sigan otro horario semanal desde una escena de Gladys Assistant, por ejemplo del curso escolar a las vacaciones."
sidebar_label: Cambiar el horario de los termostatos
---

Esta acción hace que los termostatos sigan otro horario semanal. Ejemplo típico: pasar la casa del horario del curso escolar al de las vacaciones al salir, y volver al habitual al regresar. Está disponible desde Gladys 5.3.1.

![La acción «Cambiar el horario de los termostatos» en una escena](../../../../../static/img/articles/gladys-assistant-5-3-1/03-switch-schedule-es.webp)

## Requisitos

Termostatos y horarios creados en la [integración Termostato](/es/docs/integrations/thermostat). La acción está en la categoría «Dispositivos y luces» del selector de acciones, con el nombre «Cambiar el horario de los termostatos».

## Campos

- **Horario** (obligatorio): el horario que deben seguir los termostatos. Con varias casas, el nombre de la casa se muestra después del nombre de cada horario.
- **Termostatos** (obligatorio): los termostatos que se cambian. La lista está vacía hasta que se elige un horario, y solo ofrece los termostatos de la casa a la que pertenece el horario. Si eliges un horario de otra casa, los termostatos de la primera casa se quitan de la acción.

## Qué ocurre cuando se ejecuta la escena

- Cada termostato seleccionado sigue el nuevo horario de inmediato.
- Una consigna manual en curso se cancela, pero un termostato apagado a mano sigue apagado.
- Un termostato sigue un solo horario a la vez: el anterior se sustituye.
- Si un termostato falla (eliminado, movido a otra casa), los demás se cambian igualmente y la escena continúa.
- Si la integración Termostato no está en marcha, no se cambia nada y se escribe una advertencia en los registros.

La acción no produce ninguna [variable](/es/docs/scenes/variables).

## Ejemplo

Vacaciones: una escena activada por un [evento del calendario](/es/docs/scenes/calendar-event-is-coming-trigger) llamado «Vacaciones escolares» ejecuta «Cambiar el horario de los termostatos» con el horario «Vacaciones escolares» y los termostatos del salón y del dormitorio. Una segunda escena hace lo contrario al terminar las vacaciones.

## Límites

- La acción cambia qué horario se sigue, no edita el horario en sí: crea y edita los horarios en la integración Termostato.
- Para aplicar una temperatura o un preset de inmediato, usa la acción [Establecer valor del dispositivo](/es/docs/scenes/set-device-value-action) sobre el termostato.
