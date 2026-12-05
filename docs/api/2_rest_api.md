---
id: rest-api
title: HTTP API
description: "Use the Gladys Assistant HTTP REST API: authenticate, retrieve an access token, and automate your smart home from your own scripts and clients."
sidebar_label: HTTP API
---

Gladys Assistant is a server that exposes an HTTP REST API.

This API is used for the Gladys frontend, but can also be used to perform actions automatically.

You can code your own Gladys client, or create small scripts (via Node-RED, n8n) on top of this API.

**Note:** This API is only available via your local network (where Gladys is available). If you want to access a remote API, we offer an [Open API](/docs/plus/open-api/) via Gladys Plus.

## Authentication

To retrieve an `access_token`, you can call the login route:

```bash
curl --location --request POST 'http://GLADYS_IP_ADDRESS/api/v1/login' \
--header 'Content-Type: application/json;charset=UTF-8' \
--data-raw '{"email":"<email>", "password":"<password>"}'
```

Once the access_token has been retrieved, it can be used to call the :

```bash
curl --location --request GET 'http://GLADYS_IP_ADDRESS/api/v1/device' \
--header 'Accept: application/json, text/plain, */*' \
--header 'authorization: Bearer <access_token>''
```

This will return a list of Gladys devices.

**Note:** The access_token is only valid for 24 hours. The refresh_token is valid for 30 days and allows you to fetch a new access_token by calling the route `POST /api/v1/access_token`.

## Long-lived API keys

An `access_token` expires after 24 hours, which is not practical for a script that runs for months. For these cases, create an **API key**, a token that does not expire. Call this route with a valid `access_token`:

```bash
curl --location --request POST 'http://GLADYS_IP_ADDRESS/api/v1/session/api_key' \
--header 'Content-Type: application/json;charset=UTF-8' \
--header 'authorization: Bearer <access_token>' \
--data-raw '{"useragent":"My Node-RED flow"}'
```

The answer contains the `api_key` and the `session_id` of the key:

```json
{ "api_key": "<api_key>", "session_id": "<session_id>" }
```

Copy the `api_key` right away: Gladys only stores a hash of it and cannot show it again. By default, the key has the `dashboard:write` and `dashboard:read` scopes, which is what the API routes need. You can then send it in three ways:

- in the `authorization` header, without the `Bearer` prefix: `--header 'authorization: <api_key>'`;
- in the query string: `http://GLADYS_IP_ADDRESS/api/v1/device?api_key=<api_key>`;
- in the body of the request, in an `api_key` field.

An API key appears as a session of the user. To revoke it, call `POST /api/v1/session/:session_id/revoke` with the `session_id` returned at creation. The key has the rights of the user who created it, so keep it secret.

## WebSocket API

Gladys also exposes a WebSocket server, which the frontend uses to receive events live (a new sensor state, a message from the assistant, a scene starting...). It listens on the same address and port as the HTTP API (`ws://GLADYS_IP_ADDRESS/`).

Each message is a JSON object with a `type` and a `payload`. Authenticate within 5 seconds of the connection, with an `access_token` (an API key is not accepted here), or the server closes the connection:

```json
{ "type": "authenticate.request", "payload": { "accessToken": "<access_token>" } }
```

Gladys answers with `{ "type": "authentication.connected", "payload": {} }`. From then on, the server pushes the events of the user, for example when a sensor receives a new value:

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

The message types are listed in `WEBSOCKET_MESSAGE_TYPES`, in [`server/utils/constants.js`](https://github.com/GladysAssistant/Gladys/blob/master/server/utils/constants.js). Among others: `device.new-state`, `device.new-string-state`, `message.new`, `scene.started`, `scene.stopped`, `alarm.armed` and `alarm.disarmed`. The WebSocket is read-only for a client: to act on Gladys, call the HTTP API.

## API documentation

Full documentation for this API can be found at: [https://apidoc.gladysassistant.com/](https://apidoc.gladysassistant.com/).

Gladys now has more than 250 routes, and the recent route families (`area`, `dashboard_asset`, `energy_contract`, `external_integration`, `ai_provider`...) are only described there. This documentation is generated from the comments above the controllers. To generate it for your own version of Gladys, run this command at the root of the [Gladys repository](https://github.com/GladysAssistant/Gladys):

```bash
npm run generate-apidoc
```

The documentation is written in the `apidoc` folder: open its `index.html` in your browser.
