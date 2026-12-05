---
id: deprecated-integrations
title: "Integraciones obsoletas y migración de tus dispositivos"
description: "Algunas integraciones nativas de Gladys Assistant se reemplazan por integraciones de la comunidad y se eliminarán a principios de 2027. Cuáles, y cómo migrar dispositivos, historial y escenas."
sidebar_label: Integraciones obsoletas
keywords:
  - integración obsoleta gladys
  - migrar dispositivos
  - migración tuya philips hue netatmo
---

Desde Gladys 5.3.7, algunas **integraciones nativas están obsoletas**. Ya no evolucionan y **se eliminarán de Gladys a principios de 2027**. Cada una se reemplaza por una [integración de la comunidad](/es/docs/integrations/community-integrations/) que cubre sus funciones y sigue mejorándose.

## Lo que ves en Gladys

En la página de una integración obsoleta, Gladys muestra un aviso «Integración obsoleta: migre a la nueva integración», con dos botones: «Instalar la nueva integración» y «Leer la documentación de la nueva integración».

- **Tus dispositivos existentes siguen funcionando** hasta que los migres.
- **No se puede añadir ningún dispositivo nuevo** a una integración obsoleta: las pantallas de descubrimiento muestran «Ya no se pueden añadir dispositivos» y apuntan al reemplazo. Añade tus nuevos dispositivos en la integración que la reemplaza.
- Cada dispositivo ya creado en la integración obsoleta tiene un botón **«Migrar»**. Transfiere el **historial de estados**, las **escenas** y los **paneles** que usan el dispositivo a un dispositivo de la nueva integración y luego elimina el dispositivo antiguo.

## Migrar tus dispositivos

1. Instala la integración de reemplazo (consulta la tabla de abajo, o haz clic en «Instalar la nueva integración» en el aviso) y configúrala.
2. Añade tus dispositivos en la nueva integración, como explica su documentación. El nuevo dispositivo debe existir antes de migrar: si Gladys no encuentra ningún dispositivo de otra integración, la pantalla de migración te pide crearlo primero.
3. Vuelve a la integración obsoleta, abre la lista de sus dispositivos y haz clic en «Migrar» en un dispositivo.
4. Elige el «Dispositivo de destino». Sirve cualquier dispositivo de otra integración, salvo el propio dispositivo y los dispositivos de la misma integración.
5. Revisa la «Coincidencia de funciones»: Gladys propone una coincidencia para cada función del dispositivo antiguo, que puedes cambiar o dejar en «No migrar». Unas advertencias indican que el tipo o la unidad de dos funciones difieren (los valores se mueven sin conversión), o que una función no tiene coincidencia (su historial se elimina, y las escenas y paneles que la usan no se actualizan).
6. Haz clic en «Migrar y eliminar el dispositivo antiguo». Gladys mueve el historial, reescribe las escenas y los paneles y luego elimina el dispositivo antiguo. Un resumen indica cuántos estados, escenas y paneles se movieron.

Conviene saber:

- Si ambos dispositivos registraron estados durante el mismo período, solo se mueve el historial **anterior al primer estado del dispositivo de destino**, de modo que nada se cuente dos veces.
- El dispositivo de destino conserva su nombre, sus parámetros y su habitación. Si no tiene habitación, toma la del dispositivo antiguo.
- Las escenas que reproducen una notificación o música en un altavoz se redirigen al dispositivo de destino: comprueba que sabe reproducir notificaciones y que usa el mismo proveedor de música.
- Solo un administrador puede migrar un dispositivo.
- La migración aparece en `Configuración / Tareas` ([Tareas en segundo plano](/es/docs/using-gladys/background-jobs/)). Si falla, el dispositivo antiguo no se elimina: puedes volver a lanzarla y solo se mueve lo que queda.

## Integraciones obsoletas y su reemplazo

| Integración obsoleta | Reemplazo |
| --- | --- |
| Broadlink | [Broadlink](/es/docs/integrations/external/broadlink/) |
| CalDAV | [CalDAV](/es/docs/integrations/external/caldav/) |
| CallMeBot | [CallMeBot](/es/docs/integrations/external/callmebot/) |
| Free Mobile | [Free Mobile SMS](/es/docs/integrations/external/free-mobile-sms/) |
| Google Cast | [Google Cast](/es/docs/integrations/external/google-cast/) |
| MELCloud | [MELCloud](/es/docs/integrations/external/melcloud/) |
| Netatmo | [Netatmo](/es/docs/integrations/external/netatmo/) |
| Nextcloud Talk | [Nextcloud Talk](/es/docs/integrations/external/nextcloud-talk/) |
| Node-RED | [Node-RED](/es/docs/integrations/external/node-red/) |
| Nuki | [Nuki](/es/docs/integrations/external/nuki/) |
| OpenWeather | [OpenWeather](/es/docs/integrations/external/openweather/) |
| Philips Hue | [Philips Hue](/es/docs/integrations/external/philips-hue/) |
| Sonoff / eWeLink | [Sonoff / eWeLink](/es/docs/integrations/external/sonoff-ewelink/) |
| Sonos | [Sonos](/es/docs/integrations/external/sonos/) |
| Tasmota | [Tasmota](/es/docs/integrations/external/tasmota/) |
| Telegram | [Telegram](/es/docs/integrations/external/telegram/) |
| TP-Link | [TP-Link Kasa](/es/docs/integrations/external/tp-link-kasa/) |
| Tuya | [Tuya](/es/docs/integrations/external/tuya/) |
| Xiaomi | Sin reemplazo: empareja tus sensores con [Zigbee2MQTT](/es/docs/integrations/zigbee2mqtt/), o usa [Matter](/es/docs/integrations/matter/) para los productos compatibles |
| Z-Wave JS UI | [Z-Wave JS UI](/es/docs/integrations/external/z-wave-js-ui/) |

Node-RED, CalDAV, CallMeBot, OpenWeather, Telegram, Nextcloud Talk y Free Mobile no tienen dispositivos que migrar: instala el reemplazo y configúralo, y luego deja de usar la integración nativa.

- **Telegram**: desactivar la integración nativa detiene el bot de Telegram y desvincula a todos los usuarios de su cuenta de Telegram. Hazlo antes de instalar la nueva integración.
- **Free Mobile**: en tus escenas, la acción «Enviar SMS» sigue usando la integración nativa. Sustitúyela por una acción «Enviar mensaje» dirigida al canal Free Mobile SMS y al usuario de Gladys cuya cuenta está configurada.

:::note

AirPlay no está obsoleto: sigue siendo una integración nativa.

:::
