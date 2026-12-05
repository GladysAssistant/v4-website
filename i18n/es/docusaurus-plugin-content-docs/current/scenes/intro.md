---
id: intro
title: Escenas en Gladys Assistant
description: "Crea escenas potentes en Gladys Assistant: encadena acciones, ejecútalas manualmente o con activadores y automatiza tu hogar inteligente a tu manera."
sidebar_label: Introducción
---

En Gladys Assistant puedes crear **escenas**. Una escena es un conjunto de **acciones** que se ejecutan una tras otra o al mismo tiempo.

Las escenas son totalmente personalizables: tú compones tus propias secuencias de acciones en el editor de escenas de Gladys.

Una escena se puede iniciar manualmente, automáticamente mediante un **activador**, o desde otra escena.

Algunos ejemplos:

- Una escena «Apagar toda la casa», que apaga todas las luces de la casa. También puedes iniciarla manualmente para apagarlo todo a distancia.
- Una escena «Alerta de intrusión», que envía un mensaje de Telegram al usuario. Esta escena se configura para ejecutarse tras un activador «movimiento detectado».

## La lista de escenas

La pestaña «Escenas» lista todas tus escenas. Cada escena tiene un botón «Editar» y un botón «Iniciar».

- **Búsqueda**: escribe en el campo «Buscar escenas» para encontrar una escena por su nombre.
- **Filtro por etiquetas**: «Filtrar por etiquetas» deja solo las escenas que llevan una o varias etiquetas. «Deseleccionar todas las etiquetas» quita el filtro.
- **Escenas en ejecución**: mientras una escena se ejecuta, su botón «Iniciar» se sustituye por un botón «En ejecución» con el tiempo transcurrido (y un contador como `2×` si la escena se ejecuta varias veces a la vez). Pasa el ratón por encima para ver «Detener» y haz clic para detener la escena. En una pantalla táctil, la primera pulsación muestra «Detener» y la segunda detiene la escena. El mismo botón aparece en el editor.

## Crear una escena

Haz clic en el botón «Nueva» de la pestaña «Escenas». Elige un nombre para tu escena y llegarás al editor. El icono solo se usa en la interfaz de Gladys. En el teléfono, el botón «+» solo pide un nombre: Gladys elige un icono a partir de ese nombre (se puede cambiar después) y abre el editor directamente en la selección del activador.

## El editor de escenas

El editor es un flujo vertical en dos bloques:

![El editor de escenas, con sus bloques Cuando y Entonces](../../../../../static/img/articles/gladys-assistant-5/07-scene-editor-en.webp)

- **Cuando**: los activadores. La escena se inicia en cuanto ocurre cualquiera de ellos, así que varios activadores significan «cuando pase esto O cuando pase aquello». Los activadores son opcionales: una escena sin activador se puede seguir iniciando manualmente. Usa «Añadir activador» para añadir uno.
- **Entonces**: los pasos, que se ejecutan en orden. Gladys espera a que termine un paso antes de pasar al siguiente. Dentro de un paso, «Añadir una acción en paralelo» añade una acción que se ejecuta al mismo tiempo que las demás acciones de ese paso, de modo que puedes combinar secuencias y acciones en paralelo. El botón «Insertar un paso aquí» entre dos pasos inserta un paso nuevo en ese lugar. Cada paso se puede plegar y, mientras una escena se ejecuta, se resalta el paso en curso.

Botones en la parte inferior del editor:

- «Iniciar» ejecuta los pasos de la escena para probarla. Ignora los activadores.
- «Guardar» guarda la escena. El editor indica cuándo hay «Cambios sin guardar».
- «Duplicar» crea una copia de la escena, véase más abajo.
- «Eliminar» elimina la escena, tras una confirmación.

El interruptor junto al nombre de la escena la activa o la desactiva. Una escena desactivada no es iniciada por sus activadores.

### El selector por categorías

Cuando añades un activador o una acción, se abre un selector con un campo de búsqueda («Buscar un activador…», «Buscar una acción…») y las opciones agrupadas por categoría.

Activadores:

- **Dispositivos y sensores**: [cambio de estado de un dispositivo](/es/docs/scenes/device-state-changed-trigger).
- **Hora y calendario**: [activador programado](/es/docs/scenes/scheduled-trigger), [amanecer y atardecer](/es/docs/scenes/sunset-sunrise), [se acerca un evento del calendario](/es/docs/scenes/calendar-event-is-coming-trigger).
- **Presencia**: [usuario de vuelta en casa](/es/docs/scenes/back-at-home), [usuario salió de casa](/es/docs/scenes/left-home), [la vivienda está vacía](/es/docs/scenes/house-empty), [la vivienda ya no está vacía](/es/docs/scenes/house-no-longer-empty), [usuario entra o sale de una zona](/es/docs/scenes/zone).
- **Alarma**: [eventos de la alarma](/es/docs/scenes/alarm-trigger).
- **Clima**: [alerta meteorológica activada o finalizada](/es/docs/scenes/weather-alert-trigger).
- **Energía**: [cambio de precio de la electricidad](/es/docs/scenes/energy-price-trigger).
- **Avanzado**: [Gladys se está iniciando](/es/docs/scenes/gladys-started-trigger), [mensaje MQTT recibido](/es/docs/scenes/mqtt-message-trigger).
- **Integraciones**: [activadores de las integraciones](/es/docs/scenes/integration-triggers).

Acciones:

- **Dispositivos y luces**: [encender/apagar las luces](/es/docs/scenes/turn-on-off-the-lights-action), [encender/apagar los enchufes](/es/docs/scenes/turn-on-off-the-switches-action), [obtener el último estado de un dispositivo](/es/docs/scenes/get-last-device-state-action), [controlar un dispositivo](/es/docs/scenes/set-device-value-action), [programación del termostato](/es/docs/scenes/thermostat-schedule-action).
- **Mensajes y notificaciones**: [enviar un mensaje](/es/docs/scenes/send-a-message-action), [enviar la imagen de una cámara](/es/docs/scenes/send-camera-image-action), [reproducir una notificación](/es/docs/scenes/play-notification-action), [reproducir un medio](/es/docs/scenes/play-media-action).
- **Condiciones**: [Si / Entonces / Si no](/es/docs/scenes/if-then-else-action), [condición sobre variables](/es/docs/scenes/continue-only-if-action), [bucle «mientras»](/es/docs/scenes/while-loop-action), [hora del día](/es/docs/scenes/time-condition), [dentro de un intervalo horario](/es/docs/scenes/time-range-condition), [Ecowatt](/es/docs/scenes/ecowatt-condition), [precio de la electricidad](/es/docs/scenes/energy-price-condition), [EDF Tempo](/es/docs/scenes/edf-tempo), [un evento del calendario está en curso](/es/docs/scenes/calendar-event-is-running-condition), [presencia de un usuario](/es/docs/dashboard/user-presence).
- **Flujo**: [esperar](/es/docs/scenes/wait-action), [iniciar otra escena](/es/docs/scenes/chain-action).
- **Hogar y seguridad**: [acciones de la alarma](/es/docs/scenes/alarm-actions).
- **Avanzado**: [petición HTTP](/es/docs/scenes/http-request), [eventos del calendario](/es/docs/scenes/calendar-events-action), [enviar un mensaje MQTT](/es/docs/scenes/send-mqtt-message-action), [enviar un mensaje Zigbee2MQTT](/es/docs/scenes/send-a-zigbee2mqtt-message-action), [preguntar a la IA](/es/docs/scenes/ask-ai-action), [definir una variable](/es/docs/scenes/set-variable-action), [fecha y hora actuales](/es/docs/scenes/current-date-time-action).
- **Integraciones**: [acciones de las integraciones](/es/docs/scenes/integration-actions).

Algunos pasos producen valores que puedes reutilizar más adelante en la escena: consulta las [variables de escena](/es/docs/scenes/variables).

### Configuración: nombre, descripción, etiquetas e icono

El botón «Configuración» de la parte superior derecha del editor abre la configuración de la escena:

- «Nombre de la escena»
- «Descripción»: se muestra bajo el nombre de la escena en el editor.
- «Etiquetas»: escribe una etiqueta y elige «Crear etiqueta» para añadirla, o elige una existente. Las etiquetas sirven de filtro en la lista de escenas.
- «Icono»

En el teléfono, abre el menú «•••» del editor y elige «Nombre, icono y etiquetas».

## Duplicar una escena

Para partir de una escena existente, haz clic en «Duplicar» en el editor (en el teléfono, en el menú «•••» o deslizando la escena en la lista). Gladys pide un nombre y un icono para la copia y la crea. No puede haber dos escenas con el mismo nombre.

## Las escenas en el teléfono

Por debajo de 768 píxeles de ancho (o con un teléfono en horizontal), Gladys muestra desde Gladys 5.3.3 una disposición pensada para el teléfono.

![La lista de escenas y el editor de escenas en el teléfono](../../../../../static/img/articles/gladys-assistant-5-3-3/03-scene-sheets-es.webp)

- **La lista**: un campo de búsqueda, chips de etiquetas y una fila por escena, con su última ejecución y un botón para iniciarla. Desliza una escena hacia la izquierda para desactivarla (o activarla) o duplicarla.
- **El editor**: una línea de tiempo numerada, «Cuando» y luego «Entonces». Toca un activador o un paso para editarlo en un panel que sube desde la parte inferior de la pantalla. La barra inferior muestra «Ejecutar la escena» o, cuando hay cambios, su número con «Probar» y «Guardar». El menú «•••» ofrece «Nombre, icono y etiquetas», «Reordenar los pasos», «Duplicar» y «Eliminar la escena».

## No pierdas tus cambios

El editor te avisa cuando lo abandonas con cambios sin guardar: «Guardar y salir», «Salir sin guardar» o seguir editando. Gladys también guarda un borrador de tus cambios en el navegador. Si la página se cerró o el teléfono cerró la aplicación antes de que guardaras, la próxima vez que abras la escena aparece un banner «Cambios sin guardar encontrados» con dos botones: «Restaurar» para recuperarlos, «Descartar» para abandonarlos. El borrador solo se ofrece si la escena no se ha guardado desde otro sitio mientras tanto.
