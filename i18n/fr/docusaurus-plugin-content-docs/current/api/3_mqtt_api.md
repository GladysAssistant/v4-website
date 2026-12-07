---
id: mqtt-api
title: MQTT API
description: "Référence de l'API MQTT de Gladys Assistant : tous les topics pour envoyer des états d'appareils (température, texte, binaire) et piloter votre maison connectée."
sidebar_label: MQTT API
---

Si vous avez configuré un broker MQTT avec Gladys, vous pouvez communiquer avec Gladys via MQTT.

### Envoyer un nouvel état décimal

Si vous avez un capteur de température qui doit retourner des valeurs en MQTT, vous pouvez envoyer vos valeurs sur le topic suivant:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/state
Body: 22.2
```

### Envoyer un nouvel état textuel

Si vous voulez afficher du texte sur le tableau de bord Gladys, c'est possible avec l'intégration MQTT !

![Gladys Assistant MQTT texte](../../../../../static/img/docs/fr/architecture/mqtt-text.png)

Pour cela, vous devez créer un appareil avec une fonctionnalité "Texte" dans l'intégration MQTT, puis publier un message sur le topic suivant :

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/text
Body: Magnifique
```

### Contrôler un périphérique depuis Gladys

Imaginons que vous êtes une ampoule contrôlable via MQTT.

Vous devez écouter le topic MQTT:

```
gladys/device/:device_external_id/feature/:device_feature_external_id/state
```

Ou vous allez recevoir des valeurs comme par exemple:

```
1
```

Ce qui veut dire "Gladys demande à la lampe de s'allumer".

Ou

```
0
```

Ce qui veut dire "Gladys demande à la lampe de s'éteindre".

### Envoyer un état historique

Pour importer une valeur mesurée dans le passé (un capteur qui a mis ses données en mémoire pendant qu'il était hors ligne, par exemple), publiez un message JSON avec l'`state` et sa date `created_at` :

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/historical
Body: {"state": 22.2, "created_at": "2026-12-05T10:00:00.000Z"}
```

### Créer un appareil avec MQTT

Un appareil peut aussi être créé en publiant sa description JSON sur ce topic :

```
Topic: gladys/master/device/create
Body: {"service_id": "<mqtt-service-id>", "name": "Mon capteur", "external_id": "mqtt:my-sensor", "selector": "mqtt-my-sensor", "features": [{"name": "Température", "external_id": "mqtt:my-sensor:temperature", "selector": "mqtt-my-sensor-temperature", "category": "temperature-sensor", "type": "decimal", "read_only": true, "has_feedback": false, "min": -50, "max": 100, "unit": "celsius"}]}
```

Remplacez `<mqtt-service-id>` par l'`id` de l'intégration MQTT, renvoyé par `GET /api/v1/service/mqtt` sur l'[API HTTP](/fr/docs/api/rest-api). Le message est traité comme un appareil créé via l'API : sans `service_id`, l'appareil n'est pas créé.

### Utiliser vos propres topics pour une fonctionnalité

Si un appareil publie déjà sur son propre topic (un Shelly, un Tasmota, un capteur maison...), inutile de le modifier. Dans l'intégration MQTT, modifiez l'appareil et, sous la fonctionnalité, utilisez le champ « Topic MQTT personnalisé » : Gladys s'abonne à ce topic (les jokers `+` et `#` sont acceptés) et enregistre chaque message comme l'état de la fonctionnalité. Si le message est un JSON, renseignez le champ « Message MQTT JSON » avec le chemin de la propriété à utiliser, par exemple `property1.property2`. Laissez-le vide pour une valeur simple. Les messages vides sont ignorés.

### Découverte Home Assistant

Gladys écoute les topics `homeassistant/#`. Les appareils qui publient leur configuration sur le broker avec le protocole de découverte MQTT de Home Assistant (`homeassistant/<component>/<object_id>/config`) apparaissent dans l'onglet de découverte de l'intégration MQTT, et vous pouvez les ajouter à Gladys à partir de là. C'est aussi comme cela que vous retrouvez vos appareils MQTT quand vous [migrez depuis Home Assistant](/fr/docs/installation/migrate-from-home-assistant).

### Lancer une scène en MQTT

Vous pouvez désormais lancer une scène en MQTT en publiant un message sur le topic:

```
gladys/master/scene/SCENE_SELECTOR/start
```

En remplaçant `SCENE_SELECTOR` par le selector de la scène, qui peut-être trouvé dans l'URL de l'édition de la scène.

Par exemple, pour la scène `http://192.168.1.10/dashboard/scene/cinema`, il faudra envoyer un message dans le topic:

```
gladys/master/scene/cinema/start
```
