---
id: rest-api
title: HTTP API
description: "Utilisez l'API REST HTTP de Gladys Assistant : authentifiez-vous, récupérez un token d'accès et automatisez votre maison connectée depuis vos propres scripts."
sidebar_label: HTTP API
---

Gladys Assistant est un serveur qui expose une API HTTP REST.

Cette API sert au frontend de Gladys, mais peut-être aussi utilisée pour faire des actions automatiquement.

Vous pouvez ainsi coder votre propre client Gladys, ou créer des petits scripts (via Node-RED, n8n) au dessus de cette API.

**Note:** Cette API n'est uniquement disponible que via votre réseau local (ou Gladys est disponible). Si vous voulez accéder à une API à distance, nous proposons une [Open API](/fr/docs/plus/open-api/) via Gladys Plus.

## Authentification

Pour récupérer un `access_token`, vous pouvez appeler la route de login :

```bash
curl --location --request POST 'http://GLADYS_IP_ADDRESS/api/v1/login' \
--header 'Content-Type: application/json;charset=UTF-8' \
--data-raw '{"email":"<email>","password":"<password>"}'
```

Une fois l'access_token récupéré, il peut-être utilisé pour appeler l'API :

```bash
curl --location --request GET 'http://GLADYS_IP_ADDRESS/api/v1/device' \
--header 'Accept: application/json, text/plain, */*' \
--header 'authorization: Bearer <access_token>'
```

Ce qui vous retournera la liste des appareils Gladys.

**Note :** Attention, l'access_token est uniquement valide 24 heures. Le refresh_token est valide 30 jours et vous permet d'aller chercher un nouvel access_token en appellant la route `POST /api/v1/access_token`.

## Clés d'API longue durée

Un `access_token` expire au bout de 24 heures, ce qui n'est pas pratique pour un script qui tourne pendant des mois. Dans ce cas, créez une **clé d'API**, un jeton qui n'expire pas. Appelez cette route avec un `access_token` valide :

```bash
curl --location --request POST 'http://ADRESSE_IP_DE_GLADYS/api/v1/session/api_key' \
--header 'Content-Type: application/json;charset=UTF-8' \
--header 'authorization: Bearer <access_token>' \
--data-raw '{"useragent":"Mon flow Node-RED"}'
```

La réponse contient l'`api_key` et le `session_id` de la clé :

```json
{ "api_key": "<api_key>", "session_id": "<session_id>" }
```

Copiez l'`api_key` tout de suite : Gladys n'en conserve qu'un hash et ne peut plus l'afficher. Par défaut, la clé a les portées `dashboard:write` et `dashboard:read`, ce dont les routes de l'API ont besoin. Vous pouvez ensuite l'envoyer de trois façons :

- dans l'en-tête `authorization`, sans le préfixe `Bearer` : `--header 'authorization: <api_key>'` ;
- dans l'URL : `http://ADRESSE_IP_DE_GLADYS/api/v1/device?api_key=<api_key>` ;
- dans le corps de la requête, dans un champ `api_key`.

Une clé d'API apparaît comme une session de l'utilisateur. Pour la révoquer, appelez `POST /api/v1/session/:session_id/revoke` avec le `session_id` renvoyé à la création. La clé a les droits de l'utilisateur qui l'a créée : gardez-la secrète.

## API WebSocket

Gladys expose aussi un serveur WebSocket, que le frontend utilise pour recevoir les événements en direct (un nouvel état de capteur, un message de l'assistant, le démarrage d'une scène...). Il écoute sur la même adresse et le même port que l'API HTTP (`ws://ADRESSE_IP_DE_GLADYS/`).

Chaque message est un objet JSON avec un `type` et un `payload`. Authentifiez-vous dans les 5 secondes qui suivent la connexion, avec un `access_token` (une clé d'API n'est pas acceptée ici), sinon le serveur ferme la connexion :

```json
{ "type": "authenticate.request", "payload": { "accessToken": "<access_token>" } }
```

Gladys répond par `{ "type": "authentication.connected", "payload": {} }`. À partir de là, le serveur envoie les événements de l'utilisateur, par exemple quand un capteur reçoit une nouvelle valeur :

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

Les types de messages sont listés dans `WEBSOCKET_MESSAGE_TYPES`, dans [`server/utils/constants.js`](https://github.com/GladysAssistant/Gladys/blob/master/server/utils/constants.js). Parmi eux : `device.new-state`, `device.new-string-state`, `message.new`, `scene.started`, `scene.stopped`, `alarm.armed` et `alarm.disarmed`. Pour un client, le WebSocket est en lecture seule : pour agir sur Gladys, appelez l'API HTTP.

## Documentation de l'API

Vous trouverez la documentation complète de cette API sur le site : [https://apidoc.gladysassistant.com/](https://apidoc.gladysassistant.com/).

Gladys compte maintenant plus de 250 routes, et les familles de routes récentes (`area`, `dashboard_asset`, `energy_contract`, `external_integration`, `ai_provider`...) ne sont décrites que là. Cette documentation est générée à partir des commentaires au-dessus des contrôleurs. Pour la générer pour votre propre version de Gladys, lancez cette commande à la racine du [dépôt de Gladys](https://github.com/GladysAssistant/Gladys) :

```bash
npm run generate-apidoc
```

La documentation est écrite dans le dossier `apidoc` : ouvrez son `index.html` dans votre navigateur.
