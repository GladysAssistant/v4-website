---
id: rest-api
title: API HTTP
description: "Usa la API REST HTTP de Gladys Assistant: autentícate, obtén un token de acceso y automatiza tu hogar inteligente con tus propios scripts y clientes."
sidebar_label: API HTTP
---

Gladys Assistant es un servidor que expone una API REST HTTP.

Esta API la utiliza el frontend de Gladys, pero también puede usarse para ejecutar acciones de forma automática.

Puedes programar tu propio cliente de Gladys o crear pequeños scripts (por ejemplo, con Node-RED o n8n) sobre esta API.

**Nota:** Esta API solo está disponible en tu red local (donde se ejecuta Gladys). Si quieres acceder a una API desde fuera de casa, ofrecemos una [Open API](/es/docs/plus/open-api/) a través de Gladys Plus.

## Autenticación

Para obtener un `access_token`, puedes llamar a la ruta de inicio de sesión:

```bash
curl --location --request POST 'http://GLADYS_IP_ADDRESS/api/v1/login' \
--header 'Content-Type: application/json;charset=UTF-8' \
--data-raw '{"email":"<email>", "password":"<password>"}'
```

Una vez obtenido el access_token, puedes usarlo para llamar a la API:

```bash
curl --location --request GET 'http://GLADYS_IP_ADDRESS/api/v1/device' \
--header 'Accept: application/json, text/plain, */*' \
--header 'authorization: Bearer <access_token>''
```

Esta llamada devuelve la lista de dispositivos de Gladys.

**Nota:** El access_token solo es válido durante 24 horas. El refresh_token es válido durante 30 días y te permite obtener un nuevo access_token llamando a la ruta `POST /api/v1/access_token`.

## Claves de API de larga duración

Un `access_token` caduca a las 24 horas, lo que no es práctico para un script que funciona durante meses. En ese caso, crea una **clave de API**, un token que no caduca. Llama a esta ruta con un `access_token` válido:

```bash
curl --location --request POST 'http://DIRECCION_IP_DE_GLADYS/api/v1/session/api_key' \
--header 'Content-Type: application/json;charset=UTF-8' \
--header 'authorization: Bearer <access_token>' \
--data-raw '{"useragent":"Mi flujo de Node-RED"}'
```

La respuesta contiene la `api_key` y el `session_id` de la clave:

```json
{ "api_key": "<api_key>", "session_id": "<session_id>" }
```

Copia la `api_key` de inmediato: Gladys solo guarda un hash y no puede volver a mostrarla. Por defecto, la clave tiene los alcances `dashboard:write` y `dashboard:read`, que son los que necesitan las rutas de la API. Después puedes enviarla de tres maneras:

- en la cabecera `authorization`, sin el prefijo `Bearer`: `--header 'authorization: <api_key>'`;
- en la URL: `http://DIRECCION_IP_DE_GLADYS/api/v1/device?api_key=<api_key>`;
- en el cuerpo de la petición, en un campo `api_key`.

Una clave de API aparece como una sesión del usuario. Para revocarla, llama a `POST /api/v1/session/:session_id/revoke` con el `session_id` devuelto al crearla. La clave tiene los derechos del usuario que la creó: mantenla en secreto.

## API WebSocket

Gladys también expone un servidor WebSocket, que el frontend usa para recibir eventos en directo (un nuevo estado de sensor, un mensaje del asistente, el inicio de una escena...). Escucha en la misma dirección y el mismo puerto que la API HTTP (`ws://DIRECCION_IP_DE_GLADYS/`).

Cada mensaje es un objeto JSON con un `type` y un `payload`. Autentícate en los 5 segundos siguientes a la conexión, con un `access_token` (aquí no se acepta una clave de API), o el servidor cierra la conexión:

```json
{ "type": "authenticate.request", "payload": { "accessToken": "<access_token>" } }
```

Gladys responde con `{ "type": "authentication.connected", "payload": {} }`. A partir de ahí, el servidor envía los eventos del usuario, por ejemplo cuando un sensor recibe un nuevo valor:

```json
{
  "type": "device.new-state",
  "payload": {
    "device_feature_selector": "my-temperature-sensor-temperature",
    "last_value": 22.2,
    "last_value_changed": "2026-12-05T10:00:00.000Z"
  }
}
```

Los tipos de mensaje están en `WEBSOCKET_MESSAGE_TYPES`, en [`server/utils/constants.js`](https://github.com/GladysAssistant/Gladys/blob/master/server/utils/constants.js). Entre ellos: `device.new-state`, `device.new-string-state`, `message.new`, `scene.started`, `scene.stopped`, `alarm.armed` y `alarm.disarmed`. Para un cliente, el WebSocket es de solo lectura: para actuar sobre Gladys, llama a la API HTTP.

## Documentación de la API

Encontrarás la documentación completa de esta API en: [https://apidoc.gladysassistant.com/](https://apidoc.gladysassistant.com/).

Gladys ya tiene más de 250 rutas, y las familias de rutas recientes (`area`, `dashboard_asset`, `energy_contract`, `external_integration`, `ai_provider`...) solo se describen ahí. Esta documentación se genera a partir de los comentarios situados sobre los controladores. Para generarla para tu propia versión de Gladys, ejecuta este comando en la raíz del [repositorio de Gladys](https://github.com/GladysAssistant/Gladys):

```bash
npm run generate-apidoc
```

La documentación se escribe en la carpeta `apidoc`: abre su `index.html` en tu navegador.
