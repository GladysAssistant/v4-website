---
id: mqtt-message-trigger
title: Activador de mensaje MQTT recibido
description: "Ejecuta una escena de Gladys Assistant cuando llega un mensaje a un tema MQTT, con un mensaje esperado opcional y los comodines + y #."
sidebar_label: Mensaje MQTT recibido
---

El activador «Recibir mensaje de MQTT» ejecuta una escena cuando llega un mensaje a un tema MQTT. Permite que un dispositivo casero, un script u otro sistema inicie una escena en Gladys con solo publicar un mensaje.

Lo encuentras en la categoría «Avanzado» del selector de activadores.

## Requisitos previos

La [integración MQTT](/es/docs/integrations/mqtt) debe estar instalada y conectada a tu broker MQTT. Gladys escucha el tema del activador a través de esa conexión.

## Parámetros

- **Tema**: el tema MQTT que se escucha. Puede contener comodines MQTT:
  - `+` equivale a exactamente un nivel: `home/+/button` coincide con `home/kitchen/button` y `home/garage/button`.
  - `#` equivale a todos los niveles restantes y solo puede ser el último nivel: `home/#` coincide con `home/kitchen/button` y `home/garage/door/state`.
- **Mensaje**: el mensaje que espera la escena. El mensaje debe ser exactamente igual al introducido. Déjalo vacío para ejecutar la escena sea cual sea el mensaje.

## Ejemplo

Un botón construido con un ESP8266 publica `pressed` en el tema `home/doorbell`. Para recibir una notificación en Gladys cuando ocurra:

1. Crea una escena y añade un activador «Recibir mensaje de MQTT».
2. Introduce el tema `home/doorbell` y el mensaje `pressed`.
3. Añade una acción, por ejemplo [Enviar un mensaje](/es/docs/scenes/send-a-message-action).

Para publicar un mensaje en el otro sentido, desde una escena, consulta [Enviar un mensaje MQTT](/es/docs/scenes/send-mqtt-message-action).

:::note
La escena debe estar activada para ejecutarse.
:::
