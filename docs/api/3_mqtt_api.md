---
id: mqtt-api
title: MQTT API
description: "Reference for the Gladys Assistant MQTT API: every topic to push device states (temperature, text, binary) and control your smart home over MQTT."
sidebar_label: MQTT API
---

If you have configured a MQTT Broker with your Gladys installation, you will have access to the Gladys MQTT API.

Here are all the MQTT topics available, each one with an example message to send:

### Push a decimal device state

Say you have a temperature sensor sending data to Gladys, you'll have to send it's temperature values to:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/state
Body: 22.2
```

### Push a text device state

If you want, you can send text to Gladys to display it on the dashboard!

![Gladys Assistant MQTT text](../../static/img/docs/en/architecture/mqtt-text.png)

You need to create a "Text" device in the MQTT integration, then publish a message on this topic:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/text
Body: Hello Gladys!
```

### Push a state to a device

Say you have a MQTT light, and you want it to be controlled in Gladys.

The light will need to subscribe to this topic:

```
gladys/device/:device_external_id/feature/:device_feature_external_id/state
```

Where it will receive values such as:

```
1
```

Meaning "The light needs to be turned on".

Or

```
0
```

Meaning "The light needs to be turned off".

### Push a historical state

To import a value measured in the past (a sensor that buffered its data while offline, for example), publish a JSON message with the `state` and its date `created_at`:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/historical
Body: {"state": 22.2, "created_at": "2026-12-05T10:00:00.000Z"}
```

### Create a device with MQTT

A device can also be created by publishing its JSON description on this topic:

```
Topic: gladys/master/device/create
Body: {"service_id": "<mqtt-service-id>", "name": "My sensor", "external_id": "mqtt:my-sensor", "selector": "mqtt-my-sensor", "features": [{"name": "Temperature", "external_id": "mqtt:my-sensor:temperature", "selector": "mqtt-my-sensor-temperature", "category": "temperature-sensor", "type": "decimal", "read_only": true, "has_feedback": false, "min": -50, "max": 100, "unit": "celsius"}]}
```

Replace `<mqtt-service-id>` with the `id` of the MQTT integration, returned by `GET /api/v1/service/mqtt` on the [HTTP API](/docs/api/rest-api). The message is handled like a device created through the API: without `service_id`, the device is not created.

### Use your own topics for a feature

If a device already publishes on its own topic (a Shelly, a Tasmota, a home-made sensor...), you don't have to change it. In the MQTT integration, edit the device and, under the feature, use the "Custom MQTT Topic" field: Gladys subscribes to this topic (the `+` and `#` wildcards are accepted) and saves each message as the state of the feature. If the message is a JSON, fill the "MQTT JSON Message" field with the path of the property to use, for example `property1.property2`. Leave it blank for a plain value. Empty messages are ignored.

### Home Assistant discovery

Gladys listens to the topics `homeassistant/#`. Devices that publish their configuration on the broker with the Home Assistant MQTT discovery protocol (`homeassistant/<component>/<object_id>/config`) show up in the discovery tab of the MQTT integration, and you can add them to Gladys from there. This is also how you find your MQTT devices when you [migrate from Home Assistant](/docs/installation/migrate-from-home-assistant).

### Launch a scene with MQTT

You can now launch a scene using MQTT by posting a message on the topic:

```
gladys/master/scene/SCENE_SELECTOR/start
```

By replacing `SCENE_SELECTOR` with the scene selector, which can be found in the scene edition URL.

For example, for the scene `http://192.168.1.10/dashboard/scene/cinema`, you'll need to send a message to the topic:

```
gladys/master/scene/cinema/start
```
