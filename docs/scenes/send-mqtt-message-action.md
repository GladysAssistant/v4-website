---
id: send-mqtt-message-action
title: Send an MQTT message
description: "Publish an MQTT message on a topic from a Gladys Assistant scene, with variables injected in the payload, to drive any device or tool that listens to your broker."
sidebar_label: Send an MQTT message
---

This action publishes a message on an MQTT topic when the scene runs. Use it to drive a device or a tool that listens to your MQTT broker and that is not a Gladys device. In the action picker, it is in the "Advanced" category under the name "Send MQTT Message".

## What you need

The [MQTT integration](/docs/integrations/mqtt) configured and running: the message goes through its broker connection. If the integration is not available, the action does nothing and the scene goes on.

## Fields

- **Topic** (required): the topic to publish on, for example `gladys/my-topic`.
- **Message**: the payload. Type `{{` to insert [variables](/docs/scenes/variables) from the trigger or from the previous actions. The message can be plain text or JSON.

The action does not produce any variable.

## Example

Send the temperature of a room to another system: add a "Get device value" action on the sensor, then a "Send MQTT Message" action with the topic `home/living-room/temperature` and the message set to the variable of the sensor.

## Limits

- If the message starts with `{`, Gladys expects JSON. When it is not valid JSON, the message is still sent, and a warning is written in the logs: it is usually the sign of a variable that could not be resolved.
- To react to a message received on a topic, use the [MQTT message trigger](/docs/scenes/mqtt-message-trigger).
