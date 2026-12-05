---
id: rest-api
title: HTTP-API
description: "Nutze die HTTP-REST-API von Gladys Assistant: Authentifiziere dich, hol dir ein Access-Token und automatisiere dein Smart Home mit eigenen Skripten und Clients."
sidebar_label: HTTP-API
---

Gladys Assistant ist ein Server, der eine HTTP-REST-API bereitstellt.

Diese API wird vom Gladys-Frontend genutzt, kann aber auch verwendet werden, um Aktionen automatisch auszuführen.

Du kannst deinen eigenen Gladys-Client programmieren oder kleine Skripte (z. B. mit Node-RED oder n8n) auf Basis dieser API erstellen.

**Hinweis:** Diese API ist nur in deinem lokalen Netzwerk erreichbar (dort, wo Gladys läuft). Wenn du von außerhalb auf eine API zugreifen möchtest, bieten wir über Gladys Plus eine [Open API](/de/docs/plus/open-api/) an.

## Authentifizierung

Um ein `access_token` zu erhalten, rufst du die Login-Route auf:

```bash
curl --location --request POST 'http://GLADYS_IP_ADDRESS/api/v1/login' \
--header 'Content-Type: application/json;charset=UTF-8' \
--data-raw '{"email":"<email>", "password":"<password>"}'
```

Sobald du das access_token hast, kannst du damit die API aufrufen:

```bash
curl --location --request GET 'http://GLADYS_IP_ADDRESS/api/v1/device' \
--header 'Accept: application/json, text/plain, */*' \
--header 'authorization: Bearer <access_token>''
```

Dieser Aufruf liefert eine Liste der Geräte in Gladys zurück.

**Hinweis:** Das access_token ist nur 24 Stunden gültig. Das refresh_token ist 30 Tage gültig und ermöglicht es dir, über die Route `POST /api/v1/access_token` ein neues access_token abzurufen.

## Langlebige API-Schlüssel

Ein `access_token` läuft nach 24 Stunden ab, was für ein Skript, das monatelang läuft, unpraktisch ist. Erstelle in diesem Fall einen **API-Schlüssel**, ein Token, das nicht abläuft. Rufe dazu diese Route mit einem gültigen `access_token` auf:

```bash
curl --location --request POST 'http://GLADYS_IP_ADRESSE/api/v1/session/api_key' \
--header 'Content-Type: application/json;charset=UTF-8' \
--header 'authorization: Bearer <access_token>' \
--data-raw '{"useragent":"Mein Node-RED-Flow"}'
```

Die Antwort enthält den `api_key` und die `session_id` des Schlüssels:

```json
{ "api_key": "<api_key>", "session_id": "<session_id>" }
```

Kopiere den `api_key` sofort: Gladys speichert nur einen Hash davon und kann ihn nicht erneut anzeigen. Standardmäßig hat der Schlüssel die Scopes `dashboard:write` und `dashboard:read`, die die API-Routen benötigen. Du kannst ihn auf drei Arten senden:

- im Header `authorization`, ohne das Präfix `Bearer`: `--header 'authorization: <api_key>'`;
- in der Query-String-URL: `http://GLADYS_IP_ADRESSE/api/v1/device?api_key=<api_key>`;
- im Body der Anfrage, in einem Feld `api_key`.

Ein API-Schlüssel erscheint als Sitzung des Benutzers. Um ihn zu widerrufen, rufe `POST /api/v1/session/:session_id/revoke` mit der beim Erstellen zurückgegebenen `session_id` auf. Der Schlüssel hat die Rechte des Benutzers, der ihn erstellt hat: Halte ihn geheim.

## WebSocket-API

Gladys stellt außerdem einen WebSocket-Server bereit, den das Frontend nutzt, um Ereignisse live zu empfangen (ein neuer Sensorzustand, eine Nachricht des Assistenten, der Start einer Szene...). Er lauscht auf derselben Adresse und demselben Port wie die HTTP-API (`ws://GLADYS_IP_ADRESSE/`).

Jede Nachricht ist ein JSON-Objekt mit einem `type` und einem `payload`. Authentifiziere dich innerhalb von 5 Sekunden nach dem Verbindungsaufbau mit einem `access_token` (ein API-Schlüssel wird hier nicht akzeptiert), sonst schließt der Server die Verbindung:

```json
{ "type": "authenticate.request", "payload": { "accessToken": "<access_token>" } }
```

Gladys antwortet mit `{ "type": "authentication.connected", "payload": {} }`. Ab dann sendet der Server die Ereignisse des Benutzers, zum Beispiel wenn ein Sensor einen neuen Wert erhält:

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

Die Nachrichtentypen stehen in `WEBSOCKET_MESSAGE_TYPES` in [`server/utils/constants.js`](https://github.com/GladysAssistant/Gladys/blob/master/server/utils/constants.js). Dazu gehören `device.new-state`, `device.new-string-state`, `message.new`, `scene.started`, `scene.stopped`, `alarm.armed` und `alarm.disarmed`. Für einen Client ist der WebSocket schreibgeschützt: Um auf Gladys einzuwirken, rufe die HTTP-API auf.

## API-Dokumentation

Die vollständige Dokumentation dieser API findest du unter: [https://apidoc.gladysassistant.com/](https://apidoc.gladysassistant.com/).

Gladys hat inzwischen mehr als 250 Routen, und die neueren Routenfamilien (`area`, `dashboard_asset`, `energy_contract`, `external_integration`, `ai_provider`...) sind nur dort beschrieben. Diese Dokumentation wird aus den Kommentaren über den Controllern erzeugt. Um sie für deine eigene Gladys-Version zu erzeugen, führe diesen Befehl im Stammverzeichnis des [Gladys-Repositorys](https://github.com/GladysAssistant/Gladys) aus:

```bash
npm run generate-apidoc
```

Die Dokumentation wird in den Ordner `apidoc` geschrieben: Öffne dessen `index.html` in deinem Browser.
