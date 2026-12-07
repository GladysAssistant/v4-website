---
id: variables
title: Variables de escena
description: "Usa variables en las escenas de Gladys Assistant: qué pasos las producen, cómo insertarlas en un mensaje o un cálculo y los detalles que transmite un activador."
sidebar_label: Variables
---

Una **variable** es un valor que una escena lleva de un lugar a otro: la temperatura leída por un primer paso, el nombre del dispositivo que inició la escena, la respuesta de la IA… Puedes insertarla en el texto de un paso posterior, o usarla en una condición o un cálculo.

## ¿Qué pasos producen variables?

Un paso pone sus variables a disposición de **los pasos situados después de él**, nunca antes:

- [Obtener el último estado de un dispositivo](/es/docs/scenes/get-last-device-state-action): «Último valor del dispositivo».
- [Definir una variable](/es/docs/scenes/set-variable-action): la variable que has nombrado.
- [Fecha y hora actuales](/es/docs/scenes/current-date-time-action): «Fecha y hora actuales», «Fecha actual», «Hora actual» y «Marca de tiempo actual» (en segundos, utilizable en un cálculo).
- [Eventos del calendario](/es/docs/scenes/calendar-events-action): una frase resumen, una lista detallada, el número de eventos…
- [Preguntar a la IA](/es/docs/scenes/ask-ai-action): «Respuesta de la IA».
- [Petición HTTP](/es/docs/scenes/http-request): el `status` de la respuesta y las claves de la respuesta JSON.
- [Un evento del calendario está en curso](/es/docs/scenes/calendar-event-is-running-condition): el nombre, la ubicación, la descripción, el inicio y el fin del evento.
- [Acciones de las integraciones](/es/docs/scenes/integration-actions): los resultados declarados por la integración.

Un activador también puede transmitir información, véase más abajo.

## Insertar una variable

En un campo de texto de un paso (un mensaje, un SMS, una petición HTTP, un mensaje MQTT, una acción «Preguntar a la IA»…), escribe `{{`. Se abre la lista de variables disponibles en ese paso: elige una. Aparece entonces en el texto con su nombre y se sustituye por su valor cuando se ejecuta la escena.

![Insertar una variable en un mensaje](../../../../../static/img/docs/en/scenes/send-a-message-action/inject-variable-demo.png)

Las variables también se pueden usar en los cálculos de la [condición sobre variables](/es/docs/scenes/continue-only-if-action) y de la [acción Esperar](/es/docs/scenes/wait-action), consulta las [funciones matemáticas](/es/docs/scenes/math-functions).

## Variables transmitidas por el activador

Algunos activadores transmiten información a los pasos de la escena. Aparecen en la misma lista `{{`, numeradas según el activador.

### Cambio de estado de un dispositivo

Desde Gladys 5.3.7, una escena iniciada por un [cambio de estado de un dispositivo](/es/docs/scenes/device-state-changed-trigger) tiene cuatro variables:

| Nombre en la lista | Qué contiene | Se escribe |
| --- | --- | --- |
| Nombre del dispositivo disparador | el nombre del dispositivo cuya función cambió | `{{triggerEvent.device.name}}` |
| Nombre de la función disparadora | el nombre de esa función | `{{triggerEvent.deviceFeature.name}}` |
| Nuevo valor del disparador | el valor que disparó la escena | `{{triggerEvent.last_value}}` |
| Valor anterior del disparador | el valor justo antes | `{{triggerEvent.previous_value}}` |

Así, una sola escena puede vigilar varias puertas y enviar «La puerta del garaje se acaba de abrir», en lugar de una escena por puerta.

![Las variables del activador ofrecidas en el mensaje de una escena](../../../../../static/img/articles/gladys-assistant-5-3-7/02-scene-variables-es.webp)

Conviene saber:

- Cuando el activador tiene una duración, la escena se inicia al terminar el temporizador: el nuevo valor es el de ese momento y el valor anterior es el que inició el temporizador.
- Una escena iniciada de otra forma (el botón «Iniciar», otro activador) no tiene variables de activador: se sustituyen por un texto vacío y la escena no se detiene.
- Una escena iniciada por otra escena lee las variables del activador de la escena que la inició.

### Otros activadores

- [Se acerca un evento del calendario](/es/docs/scenes/calendar-event-is-coming-trigger): el nombre, la ubicación, la descripción, el inicio y el fin del evento.
- [Activadores de las integraciones](/es/docs/scenes/integration-triggers): los detalles declarados por la integración.
