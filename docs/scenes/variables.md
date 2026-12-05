---
id: variables
title: Scene variables
description: "Use variables in Gladys Assistant scenes: which steps produce them, how to insert them in a message or a formula, and the details a trigger passes on, such as the device that fired it."
sidebar_label: Variables
---

A **variable** is a value that a scene carries from one place to another: the temperature read by a first step, the name of the device that started the scene, the answer of the AI… You can insert it in the text of a later step, or use it in a condition or a calculation.

## Which steps produce variables?

A step makes its variables available to **the steps placed after it**, never before:

- [Get the last device state](/docs/scenes/get-last-device-state-action): "Device last value".
- [Set a variable](/docs/scenes/set-variable-action): the variable you named.
- [Current date and time](/docs/scenes/current-date-time-action): "Current date and time", "Current date", "Current time" and "Current timestamp" (in seconds, usable in a calculation).
- [Calendar events](/docs/scenes/calendar-events-action): a summary sentence, a detailed list, the number of events…
- [Ask the AI](/docs/scenes/ask-ai-action): "AI answer".
- [HTTP request](/docs/scenes/http-request): the response `status` and the keys of the JSON response.
- [Calendar event is running](/docs/scenes/calendar-event-is-running-condition): the name, location, description, start and end of the event.
- [Actions provided by integrations](/docs/scenes/integration-actions): the results declared by the integration.

A trigger can also pass information on, see below.

## Insert a variable

In a text field of a step (a message, an SMS, an HTTP request, an MQTT message, an "Ask AI" action…), type `{{`. The list of the variables available at this step opens: pick one. It then shows in the text under its name, and is replaced by its value when the scene runs.

![Insert a variable in a message](../../static/img/docs/en/scenes/send-a-message-action/inject-variable-demo.png)

Variables can also be used in the calculations of the [condition on variables](/docs/scenes/continue-only-if-action) and of the [wait action](/docs/scenes/wait-action), see [math functions](/docs/scenes/math-functions).

## Variables passed on by the trigger

Some triggers pass information to the steps of the scene. They are listed in the same `{{` list, numbered after the trigger.

### Device state change

Since Gladys 5.3.7, a scene started by a [device state change](/docs/scenes/device-state-changed-trigger) has four variables:

| Name in the list | What it holds | Written as |
| --- | --- | --- |
| Trigger device name | the name of the device whose feature changed | `{{triggerEvent.device.name}}` |
| Trigger feature name | the name of that feature | `{{triggerEvent.deviceFeature.name}}` |
| Trigger new value | the value that fired the trigger | `{{triggerEvent.last_value}}` |
| Trigger previous value | the value just before | `{{triggerEvent.previous_value}}` |

It lets a single scene watch several doors and send "Garage door was just opened", instead of one scene per door.

![The trigger variables offered in the message of a scene](../../static/img/articles/gladys-assistant-5-3-7/02-scene-variables-en.webp)

Good to know:

- When the trigger has a duration, the scene starts when the timer ends: the new value is the value at that moment, and the previous value is the one that started the timer.
- A scene started any other way (the "Start" button, another trigger) has no trigger variable: they are replaced by an empty text and the scene is not stopped.
- A scene started by another scene reads the trigger variables of the scene that started it.

### Other triggers

- [Calendar event is coming](/docs/scenes/calendar-event-is-coming-trigger): the name, location, description, start and end of the event.
- [Triggers provided by integrations](/docs/scenes/integration-triggers): the details declared by the integration.
