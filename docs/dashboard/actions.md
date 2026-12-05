---
id: actions
title: "Quick actions widget"
description: "Add quick action buttons to your Gladys Assistant dashboard to start a scene, toggle a switch or open and close shutters in one tap."
sidebar_label: Quick actions
---

The "Quick actions" widget displays a row of compact buttons on the dashboard. Each button does one thing when you tap it:

- **Start a scene**: the scene is started. The button shows a short confirmation.
- **Control a device**: a switch is toggled (on becomes off, off becomes on), or a shutter or curtain receives a command: open, stop or close.

A button controlling a device is highlighted while the device is on (or while the shutter is in the state of the command), and updates live. Each button shows an icon, taken from the scene or from the type of the device. Since Gladys 5.0.

If a command cannot be sent, the button goes back to the last known state and Gladys shows the reason.

![A Quick actions widget with scenes, lights and a shutter](../../static/img/docs/en/dashboard/actions/actions-widget.webp)

## Prerequisites

You must have at least one scene, or one device that can be switched on and off (or a shutter/curtain).

## Configuration

Go to the dashboard, enter edit mode and add the "Quick actions" widget. The generic editing flow is described in [the dashboard page](/docs/dashboard/intro).

The widget has these options:

- **Widget name (optional)**: a title displayed above the buttons (for example "Shutters" or "Lights").

Then click "Add an action" for each button. Each action has:

- **Action type**: "Start a scene" or "Control a device".
- **Scene** (for "Start a scene"): the scene to start.
- **Device feature** (for "Control a device"): the feature to control. Only features Gladys knows how to command are listed: writable on/off switches and shutter or curtain states. Sensors, thermostats and dimmers are not offered.
- **Command** (for a shutter or curtain): "Open", "Stop" or "Close". Add one action per command to get three buttons.
- **Button label (optional)**: the text of the button. By default, Gladys uses the name of the scene or of the device.

Use the trash button of an action to remove it. Click "Save" to apply.

## Limits

A widget holds at most 20 actions. Past that, the editor asks you to remove one before adding a new one.
