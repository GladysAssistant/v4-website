---
id: send-camera-image-action
title: Enviar una imagen de cámara
description: "Envía la imagen actual de una cámara con un texto a un usuario de Gladys desde una escena, por ejemplo cuando se abre una puerta o salta un sensor de movimiento."
sidebar_label: Enviar una imagen de cámara
---

Esta acción toma una imagen con una de tus cámaras cuando se ejecuta la escena y la envía a un usuario junto con un texto. Usos típicos: ver quién ha llamado al timbre, recibir una imagen cuando un sensor de movimiento salta mientras estás fuera.

En el selector de acciones está en la categoría «Mensajes y notificaciones» con el nombre «Enviar una imagen de cámara».

## Requisitos

- Una cámara añadida a Gladys, consulta la [integración de cámara](/es/docs/integrations/camera).
- Para recibir la imagen fuera de la conversación de Gladys, una integración de mensajería configurada para el usuario (Telegram, por ejemplo).

## Campos

- **Usuario** (obligatorio): el usuario que recibe el mensaje. Por defecto se selecciona el primer usuario de la lista.
- **Cámara** (obligatorio): la cámara que toma la imagen. Por defecto se selecciona la primera cámara.
- **Enviar mediante**: dónde se entrega el mensaje. Por defecto, el mensaje se envía a todos los servicios configurados por el usuario. También puedes elegir un único servicio de mensajería, o «Solo la conversación de Gladys». El mensaje siempre queda en la conversación de Gladys.
- **Mensaje** (obligatorio): el texto que se envía con la imagen. Escribe `{{` para insertar [variables](/es/docs/scenes/variables) del activador o de las acciones anteriores.

La acción no produce ninguna variable.

## Ejemplo

Una escena «Puerta de entrada abierta», activada por el cambio de estado de un sensor de puerta, con una acción «Enviar una imagen de cámara»: usuario «Alice», cámara «Entrada», mensaje «La puerta de entrada acaba de abrirse».

## Límites

- La imagen es la imagen en directo de la cámara en el momento en que se ejecuta la acción: no es una grabación de lo ocurrido antes.
- Para un mensaje de texto sin imagen, usa [Enviar un mensaje](/es/docs/scenes/send-a-message-action).
