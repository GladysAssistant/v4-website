---
id: send-a-sms-action
title: Send a SMS
description: "Send an SMS to your phone in a Gladys Assistant scene with the French Free Mobile operator, and inject sensor values and variables into the message."
sidebar_label: Send a SMS
---

:::warning Deprecated action

The "Send SMS" action is deprecated. It relies on the built-in Free Mobile integration, which is deprecated and will be removed from Gladys in early 2027. In the scene editor, the action shows a "Deprecated" badge.

**What to use instead:**

1. Install the community integration [Free Mobile SMS](/docs/integrations/external/free-mobile-sms).
2. In that integration, enter your Free Mobile credentials in the "My account" section of the "Configuration" tab.
3. In your scenes, replace the "Send SMS" action with a "Send Message" action, targeting the Free Mobile SMS channel and the Gladys user whose account is configured. See [Send a message](/docs/scenes/send-a-message-action).

**What happens to existing scenes:** they are not changed or deleted, and the action stays in the picker. As long as the built-in Free Mobile integration is present, the action still sends the SMS. Once the integration is removed, the action does nothing: the scene keeps running and the next actions are executed, but no SMS is sent. Replace the action before that.

:::

This action allows you to send a SMS to your cell phone with the french mobile operator [Free Mobile](https://mobile.free.fr) in a scene.

## Simple example

To send a SMS, it's very simple, create a "send SMS" action in a scene.

![Send sms](../../static/img/docs/en/scenes/send-a-sms-action/send-a-sms.png)

## Inject a variable into a sms

Say you want to send yourself an alert when the temperature is too low in your home.

You want to inject the current temperature value into the message, in order to know the current temperature value.

To do this, you must add a "retrieve the last state" action to your scene and select the sensor you want to request.

![Get sensor value](../../static/img/docs/en/scenes/send-a-sms-action/get-device-value.jpg)

Then, further in the scene, you can add a "send SMS" action, and in the message you type `{{ ` and select the previously defined variable.

![Get sensor value](../../static/img/docs/en/scenes/send-a-sms-action/inject-variable-demo.png)

When the scene runs, you should get the value in your message 🥳
