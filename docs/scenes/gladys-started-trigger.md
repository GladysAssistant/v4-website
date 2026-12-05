---
id: gladys-started-trigger
title: Gladys starting trigger
description: "Run a Gladys Assistant scene every time Gladys starts or restarts, after all integrations are ready: restore a state, send a notification, start a routine."
sidebar_label: Gladys starting
---

The "Gladys starting" trigger runs a scene each time Gladys starts or restarts: after an update, a reboot of the machine, or a restart of the Gladys container.

You find it in the "Advanced" category of the trigger picker. It has no setting.

## When does it run?

The scene runs once all integrations are started, so the integrations your scene uses (Zigbee2MQTT, MQTT, messaging…) are ready when the first action runs.

## Examples

- Send yourself a message each time Gladys restarts, to know about an unexpected reboot after a power cut. See [Send a message](/docs/scenes/send-a-message-action).
- Put some devices back in a known state after a restart.
- Call an external service with an [HTTP request](/docs/scenes/http-request).

:::note
The scene must be enabled to run. Like every scene, it can also be combined with other triggers.
:::
