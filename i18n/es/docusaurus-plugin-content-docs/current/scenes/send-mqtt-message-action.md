---
id: send-mqtt-message-action
title: Enviar mensaje MQTT
description: "Publica un mensaje MQTT en un tema desde una escena de Gladys Assistant, con variables en el contenido, para controlar cualquier dispositivo o herramienta que escuche tu broker."
sidebar_label: Enviar mensaje MQTT
---

Esta acción publica un mensaje en un tema MQTT cuando se ejecuta la escena. Úsala para controlar un dispositivo o una herramienta que escucha tu broker MQTT y que no es un dispositivo de Gladys. En el selector de acciones está en la categoría «Avanzado» con el nombre «Enviar mensaje MQTT».

## Requisitos

La [integración MQTT](/es/docs/integrations/mqtt) configurada y en marcha: el mensaje pasa por su conexión con el broker. Si la integración no está disponible, la acción no hace nada y la escena continúa.

## Campos

- **Tema** (obligatorio): el tema en el que se publica, por ejemplo `gladys/mi-tema`.
- **Mensaje**: el contenido. Escribe `{{` para insertar [variables](/es/docs/scenes/variables) del activador o de las acciones anteriores. El mensaje puede ser texto simple o JSON.

La acción no produce ninguna variable.

## Ejemplo

Enviar la temperatura de una habitación a otro sistema: añade una acción «Obtener valor del dispositivo» sobre el sensor y después una acción «Enviar mensaje MQTT» con el tema `home/living-room/temperature` y el mensaje con la variable del sensor.

## Límites

- Si el mensaje empieza por `{`, Gladys espera JSON. Si no es JSON válido, el mensaje se envía igualmente y se escribe una advertencia en los registros: suele indicar una variable que no se pudo resolver.
- Para reaccionar a un mensaje recibido en un tema, usa el [activador de mensaje MQTT](/es/docs/scenes/mqtt-message-trigger).
