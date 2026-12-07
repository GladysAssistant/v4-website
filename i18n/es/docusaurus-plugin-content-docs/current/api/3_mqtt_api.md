---
id: mqtt-api
title: API MQTT
description: "Referencia de la API MQTT de Gladys Assistant: todos los topics para enviar estados de dispositivos (temperatura, texto, binario) y controlar tu hogar inteligente por MQTT."
sidebar_label: API MQTT
---

Si has configurado un broker MQTT en tu instalación de Gladys, tendrás acceso a la API MQTT de Gladys.

Estos son todos los topics MQTT disponibles, cada uno con un mensaje de ejemplo:

### Enviar un estado decimal de un dispositivo

Supongamos que tienes un sensor de temperatura que envía datos a Gladys. Tendrás que enviar sus valores de temperatura a este topic:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/state
Body: 22.2
```

### Enviar un estado de texto de un dispositivo

Si quieres, puedes enviar texto a Gladys para mostrarlo en el panel de control.

![Texto por MQTT en Gladys Assistant](../../../../../static/img/docs/en/architecture/mqtt-text.png)

Para ello, crea un dispositivo de tipo "Texto" en la integración MQTT y luego publica un mensaje en este topic:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/text
Body: Hello Gladys!
```

### Enviar un estado a un dispositivo

Supongamos que tienes una luz MQTT y quieres controlarla desde Gladys.

La luz tendrá que suscribirse a este topic:

```
gladys/device/:device_external_id/feature/:device_feature_external_id/state
```

En él recibirá valores como:

```
1
```

Que significa "Hay que encender la luz".

O bien

```
0
```

Que significa "Hay que apagar la luz".

### Enviar un estado histórico

Para importar un valor medido en el pasado (un sensor que guardó sus datos mientras estaba sin conexión, por ejemplo), publica un mensaje JSON con el `state` y su fecha `created_at`:

```
Topic: gladys/master/device/:device_external_id/feature/:device_feature_external_id/historical
Body: {"state": 22.2, "created_at": "2026-12-05T10:00:00.000Z"}
```

### Crear un dispositivo con MQTT

Un dispositivo también se puede crear publicando su descripción JSON en este topic:

```
Topic: gladys/master/device/create
Body: {"service_id": "<mqtt-service-id>", "name": "Mi sensor", "external_id": "mqtt:my-sensor", "selector": "mqtt-my-sensor", "features": [{"name": "Temperatura", "external_id": "mqtt:my-sensor:temperature", "selector": "mqtt-my-sensor-temperature", "category": "temperature-sensor", "type": "decimal", "read_only": true, "has_feedback": false, "min": -50, "max": 100, "unit": "celsius"}]}
```

Sustituye `<mqtt-service-id>` por el `id` de la integración MQTT, que devuelve `GET /api/v1/service/mqtt` en la [API HTTP](/es/docs/api/rest-api). El mensaje se trata como un dispositivo creado mediante la API: sin `service_id`, el dispositivo no se crea.

### Usar tus propios topics para una función

Si un dispositivo ya publica en su propio topic (un Shelly, un Tasmota, un sensor casero...), no hace falta modificarlo. En la integración MQTT, edita el dispositivo y, bajo la función, usa el campo «Tema MQTT personalizado»: Gladys se suscribe a ese topic (se aceptan los comodines `+` y `#`) y guarda cada mensaje como el estado de la función. Si el mensaje es un JSON, rellena el campo «Mensaje JSON de MQTT» con la ruta de la propiedad que usar, por ejemplo `property1.property2`. Déjalo vacío para un valor simple. Los mensajes vacíos se ignoran.

### Descubrimiento de Home Assistant

Gladys escucha los topics `homeassistant/#`. Los dispositivos que publican su configuración en el broker con el protocolo de descubrimiento MQTT de Home Assistant (`homeassistant/<component>/<object_id>/config`) aparecen en la pestaña de descubrimiento de la integración MQTT, y puedes añadirlos a Gladys desde ahí. Así también encuentras tus dispositivos MQTT cuando [migras desde Home Assistant](/es/docs/installation/migrate-from-home-assistant).

### Iniciar una escena por MQTT

También puedes iniciar una escena por MQTT publicando un mensaje en el topic:

```
gladys/master/scene/SCENE_SELECTOR/start
```

Sustituye `SCENE_SELECTOR` por el selector de la escena, que encontrarás en la URL de edición de la escena.

Por ejemplo, para la escena `http://192.168.1.10/dashboard/scene/cinema`, tendrás que enviar un mensaje al topic:

```
gladys/master/scene/cinema/start
```
