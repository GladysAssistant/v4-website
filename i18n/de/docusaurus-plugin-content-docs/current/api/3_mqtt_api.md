---
id: mqtt-api
title: MQTT-API
description: "Referenz der MQTT-API von Gladys Assistant: alle Topics, um Gerätezustände (Temperatur, Text, binär) zu senden und dein Smart Home über MQTT zu steuern."
sidebar_label: MQTT-API
---

Wenn du in deiner Gladys-Installation einen MQTT-Broker konfiguriert hast, steht dir die MQTT-API von Gladys zur Verfügung.

Hier sind alle verfügbaren MQTT-Topics, jeweils mit einer Beispielnachricht:

### Einen dezimalen Gerätezustand senden

Angenommen, du hast einen Temperatursensor, der Daten an Gladys sendet. Seine Temperaturwerte musst du dann an folgendes Topic senden:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/state
Body: 22.2
```

### Einen Text-Gerätezustand senden

Wenn du möchtest, kannst du Text an Gladys senden, um ihn auf dem Dashboard anzuzeigen!

![Text über MQTT in Gladys Assistant](../../../../../static/img/docs/en/architecture/mqtt-text.png)

Dazu legst du in der MQTT-Integration ein Gerät vom Typ „Text“ an und veröffentlichst dann eine Nachricht auf diesem Topic:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/text
Body: Hello Gladys!
```

### Einen Zustand an ein Gerät senden

Angenommen, du hast eine MQTT-Lampe und möchtest sie über Gladys steuern.

Die Lampe muss dieses Topic abonnieren:

```
gladys/device/:device_external_id/feature/:device_feature_external_id/state
```

Dort empfängt sie Werte wie:

```
1
```

Das bedeutet „Die Lampe soll eingeschaltet werden“.

Oder

```
0
```

Das bedeutet „Die Lampe soll ausgeschaltet werden“.

### Einen historischen Zustand senden

Um einen in der Vergangenheit gemessenen Wert zu importieren (zum Beispiel von einem Sensor, der seine Daten offline zwischengespeichert hat), veröffentliche eine JSON-Nachricht mit dem `state` und seinem Datum `created_at`:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/historical
Body: {"state": 22.2, "created_at": "2026-12-05T10:00:00.000Z"}
```

### Ein Gerät per MQTT erstellen

Ein Gerät kann auch erstellt werden, indem du seine JSON-Beschreibung auf diesem Topic veröffentlichst:

```
Topic: gladys/master/device/create
Body: {"service_id": "<mqtt-service-id>", "name": "Mein Sensor", "external_id": "mqtt:my-sensor", "selector": "mqtt-my-sensor", "features": [{"name": "Temperatur", "external_id": "mqtt:my-sensor:temperature", "selector": "mqtt-my-sensor-temperature", "category": "temperature-sensor", "type": "decimal", "read_only": true, "has_feedback": false, "min": -50, "max": 100, "unit": "celsius"}]}
```

Ersetze `<mqtt-service-id>` durch die `id` der MQTT-Integration, die `GET /api/v1/service/mqtt` in der [HTTP-API](/de/docs/api/rest-api) zurückgibt. Die Nachricht wird wie ein über die API erstelltes Gerät behandelt: Ohne `service_id` wird das Gerät nicht erstellt.

### Eigene Topics für eine Funktion verwenden

Wenn ein Gerät bereits auf einem eigenen Topic veröffentlicht (ein Shelly, ein Tasmota, ein selbstgebauter Sensor...), musst du es nicht ändern. Bearbeite in der MQTT-Integration das Gerät und nutze unter der Funktion das Feld „Benutzerdefiniertes MQTT-Thema“: Gladys abonniert dieses Topic (die Platzhalter `+` und `#` sind erlaubt) und speichert jede Nachricht als Zustand der Funktion. Ist die Nachricht ein JSON, trage im Feld „MQTT JSON Nachricht“ den Pfad der zu verwendenden Eigenschaft ein, zum Beispiel `property1.property2`. Lass es für einen einfachen Wert leer. Leere Nachrichten werden ignoriert.

### Home-Assistant-Erkennung

Gladys lauscht auf den Topics `homeassistant/#`. Geräte, die ihre Konfiguration mit dem MQTT-Discovery-Protokoll von Home Assistant (`homeassistant/<component>/<object_id>/config`) auf dem Broker veröffentlichen, erscheinen im Erkennungs-Tab der MQTT-Integration, und du kannst sie von dort zu Gladys hinzufügen. So findest du auch deine MQTT-Geräte wieder, wenn du [von Home Assistant umziehst](/de/docs/installation/migrate-from-home-assistant).

### Eine Szene über MQTT starten

Du kannst eine Szene auch über MQTT starten, indem du eine Nachricht auf folgendem Topic veröffentlichst:

```
gladys/master/scene/SCENE_SELECTOR/start
```

Ersetze dabei `SCENE_SELECTOR` durch den Selektor der Szene, den du in der URL beim Bearbeiten der Szene findest.

Für die Szene `http://192.168.1.10/dashboard/scene/cinema` sendest du zum Beispiel eine Nachricht an das Topic:

```
gladys/master/scene/cinema/start
```
