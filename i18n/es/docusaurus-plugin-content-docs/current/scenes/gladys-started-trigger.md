---
id: gladys-started-trigger
title: Activador de inicio de Gladys
description: "Ejecuta una escena de Gladys Assistant cada vez que Gladys se inicia o se reinicia, cuando todas las integraciones están listas: restaurar un estado, notificar, lanzar una rutina."
sidebar_label: Gladys se inicia
---

El activador «Gladys se está iniciando» ejecuta una escena cada vez que Gladys se inicia o se reinicia: tras una actualización, un reinicio de la máquina o un reinicio del contenedor de Gladys.

Lo encuentras en la categoría «Avanzado» del selector de activadores. No tiene parámetros.

## ¿Cuándo se ejecuta?

La escena se ejecuta cuando todas las integraciones ya han arrancado, así que las integraciones que usa tu escena (Zigbee2MQTT, MQTT, mensajería…) están listas cuando se ejecuta la primera acción.

## Ejemplos

- Enviarte un mensaje cada vez que Gladys se reinicia, para enterarte de un reinicio inesperado tras un corte de luz. Consulta [Enviar un mensaje](/es/docs/scenes/send-a-message-action).
- Dejar algunos dispositivos en un estado conocido después de un reinicio.
- Llamar a un servicio externo con una [petición HTTP](/es/docs/scenes/http-request).

:::note
La escena debe estar activada para ejecutarse. Como cualquier escena, también se puede combinar con otros activadores.
:::
