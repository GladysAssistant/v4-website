---
id: mqtt-message-trigger
title: MQTT message received trigger
description: "Run a Gladys Assistant scene when a message arrives on an MQTT topic, with an optional expected message and the + and # wildcards."
sidebar_label: MQTT message received
---

The "Receive message from MQTT" trigger runs a scene when a message arrives on an MQTT topic. It lets a DIY device, a script or another system start a scene in Gladys just by publishing a message.

You find it in the "Advanced" category of the trigger picker.

## Prerequisites

The [MQTT integration](/docs/integrations/mqtt) must be installed and connected to your MQTT broker. Gladys listens to the topic of the trigger through this connection.

## Settings

- **Topic**: the MQTT topic to listen to. It can contain MQTT wildcards:
  - `+` matches exactly one level: `home/+/button` matches `home/kitchen/button` and `home/garage/button`.
  - `#` matches all the remaining levels, and can only be the last level: `home/#` matches `home/kitchen/button` and `home/garage/door/state`.
- **Message**: the message the scene waits for. The message must be exactly the same as the one entered. Leave the field empty to run the scene whatever the message is.

## Example

A button built with an ESP8266 publishes `pressed` on the topic `home/doorbell`. To ring a notification in Gladys when it happens:

1. Create a scene and add a "Receive message from MQTT" trigger.
2. Set the topic to `home/doorbell` and the message to `pressed`.
3. Add an action, for example [Send a message](/docs/scenes/send-a-message-action).

To publish the message from the other direction, from a scene, see [Send an MQTT message](/docs/scenes/send-mqtt-message-action).

:::note
The scene must be enabled to run.
:::
