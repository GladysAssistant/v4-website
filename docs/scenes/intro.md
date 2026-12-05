---
id: intro
title: Scenes in Gladys Assistant
description: "Create powerful scenes in Gladys Assistant: chain actions, run them manually or with triggers, and automate your smart home your way."
sidebar_label: Introduction
---

You can create **scenes** in Gladys Assistant. A scene is a set of **actions** executed one after the other, or at the same time.

Scenes are entirely customisable: you build your own sequences of actions in the Gladys scene editor.

A scene can be started manually, automatically by a **trigger**, or from another scene.

Some examples:

- A "turn off the whole house" scene, which turns off all the lights in the house. You can also start it manually, to turn everything off remotely.
- An "Intrusion alert" scene, which sends a Telegram message to the user. This scene is configured to run after a "motion detected" trigger.

## The scene list

The "Scenes" tab lists all your scenes. Each scene has an "Edit" button and a "Start" button.

- **Search**: type in the "Search scenes" field to find a scene by its name.
- **Filter by tags**: use "Filter by tags" to keep only the scenes carrying one or more tags. "Unselect all tags" clears the filter.
- **Running scenes**: while a scene runs, its "Start" button is replaced by a "Running" button with the elapsed time (and a counter such as `2×` if the scene runs several times at once). Hover it to see "Stop", then click to stop the scene. On a touch screen, the first tap reveals "Stop" and a second tap stops the scene. The same button appears in the editor.

## Create a scene

Click on the "New" button of the "Scenes" tab. Choose a name for your scene, then you land in the editor. The icon is only used in the Gladys interface. On a phone, the "+" button only asks for a name: Gladys picks an icon from that name (you can change it later) and opens the editor straight on the trigger picker.

## The scene editor

The editor is a vertical flow in two blocks:

![The scene editor, with its WHEN and THEN blocks](../../static/img/articles/gladys-assistant-5/07-scene-editor-en.webp)

- **When**: the triggers. The scene starts as soon as any one of them occurs, so adding several triggers means "when this happens OR when that happens". Triggers are optional: a scene without trigger can still be started manually. Use "Add trigger" to add one.
- **Then**: the steps, which run in order. Gladys waits for a step to finish before moving on to the next one. Inside a step, "Add a parallel action" adds an action that runs at the same time as the other actions of that step, so you can combine sequences and parallel actions. The "Insert a step here" button between two steps inserts a new step at that place. Each step can be collapsed, and while a scene runs the step being executed is highlighted.

Buttons at the bottom of the editor:

- "Start" runs the steps of the scene to test it. It ignores the triggers.
- "Save" saves the scene. The editor tells you when there are "Unsaved changes".
- "Duplicate" creates a copy of the scene, see below.
- "Delete" deletes the scene, after a confirmation.

The switch next to the scene name enables or disables the scene. A disabled scene is not started by its triggers.

### The category picker

When you add a trigger or an action, a picker opens with a search field ("Search for a trigger…", "Search for an action…") and the choices grouped by category.

Triggers:

- **Devices & sensors**: [device state change](/docs/scenes/device-state-changed-trigger).
- **Time & calendar**: [scheduled trigger](/docs/scenes/scheduled-trigger), [sunrise and sunset](/docs/scenes/sunset-sunrise), [calendar event is coming](/docs/scenes/calendar-event-is-coming-trigger).
- **Presence**: [back at home](/docs/scenes/back-at-home), [left home](/docs/scenes/left-home), [house is empty](/docs/scenes/house-empty), [house is no longer empty](/docs/scenes/house-no-longer-empty), [user entered or left a zone](/docs/scenes/zone).
- **Alarm**: [alarm events](/docs/scenes/alarm-trigger).
- **Weather**: [weather alert raised or ended](/docs/scenes/weather-alert-trigger).
- **Energy**: [electricity price changed](/docs/scenes/energy-price-trigger).
- **Advanced**: [Gladys starting](/docs/scenes/gladys-started-trigger), [MQTT message received](/docs/scenes/mqtt-message-trigger).
- **Integrations**: [triggers provided by integrations](/docs/scenes/integration-triggers).

Actions:

- **Devices & lights**: [turn on/off the lights](/docs/scenes/turn-on-off-the-lights-action), [turn on/off the switches](/docs/scenes/turn-on-off-the-switches-action), [get the last device state](/docs/scenes/get-last-device-state-action), [control a device](/docs/scenes/set-device-value-action), [thermostat schedule](/docs/scenes/thermostat-schedule-action).
- **Messages & notifications**: [send a message](/docs/scenes/send-a-message-action), [send a camera image](/docs/scenes/send-camera-image-action), [play a notification](/docs/scenes/play-notification-action), [play media](/docs/scenes/play-media-action).
- **Conditions**: [if / then / else](/docs/scenes/if-then-else-action), [condition on variables](/docs/scenes/continue-only-if-action), [while loop](/docs/scenes/while-loop-action), [time of day](/docs/scenes/time-condition), [within a time range](/docs/scenes/time-range-condition), [Ecowatt](/docs/scenes/ecowatt-condition), [electricity price](/docs/scenes/energy-price-condition), [EDF Tempo](/docs/scenes/edf-tempo), [calendar event is running](/docs/scenes/calendar-event-is-running-condition), [user presence](/docs/dashboard/user-presence).
- **Flow**: [wait](/docs/scenes/wait-action), [start another scene](/docs/scenes/chain-action).
- **Home & security**: [alarm actions](/docs/scenes/alarm-actions).
- **Advanced**: [HTTP request](/docs/scenes/http-request), [calendar events](/docs/scenes/calendar-events-action), [send an MQTT message](/docs/scenes/send-mqtt-message-action), [send a Zigbee2MQTT message](/docs/scenes/send-a-zigbee2mqtt-message-action), [ask the AI](/docs/scenes/ask-ai-action), [set a variable](/docs/scenes/set-variable-action), [current date and time](/docs/scenes/current-date-time-action).
- **Integrations**: [actions provided by integrations](/docs/scenes/integration-actions).

Some steps produce values you can reuse later in the scene: see [scene variables](/docs/scenes/variables).

### Settings: name, description, tags and icon

The "Settings" button at the top right of the editor opens the scene settings:

- "Scene name"
- "Description": shown under the scene name in the editor.
- "Tags": type a tag and choose "Create tag" to add it, or pick an existing one. Tags are what the scene list filters on.
- "Icon"

On a phone, open the "•••" menu of the editor and choose "Name, icon and tags".

## Duplicate a scene

To start from an existing scene, click "Duplicate" in the editor (on a phone, in the "•••" menu, or by swiping the scene in the list). Gladys asks for a name and an icon for the copy, then creates it. A scene with the same name cannot exist twice.

## Scenes on a phone

Below 768 pixels wide (or with a phone held in landscape), Gladys shows a layout made for the phone, since Gladys 5.3.3.

![The scene list and the scene editor on a phone](../../static/img/articles/gladys-assistant-5-3-3/03-scene-sheets-en.webp)

- **The list**: a search field, tag chips and one row per scene, with its last run and a button to start it. Swipe a scene to the left to disable (or enable) or duplicate it.
- **The editor**: a numbered timeline, "When" then "Then". Tap a trigger or a step to edit it in a panel that slides up from the bottom. The bottom bar shows "Run the scene", or the number of changes with "Test" and "Save" when there are changes. The "•••" menu offers "Name, icon and tags", "Reorder the steps", "Duplicate" and "Delete the scene".

## Never lose your changes

The editor warns you when you leave with unsaved changes: "Save and leave", "Leave without saving", or keep editing. Gladys also keeps a draft of your changes in the browser. If the page was closed or the phone killed the app before you saved, the next time you open the scene a banner says "Unsaved changes found" with two buttons: "Restore" to get them back, "Discard" to drop them. A draft is only offered if the scene was not saved from somewhere else in the meantime.
