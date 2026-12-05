---
id: devices
title: Display devices on the dashboard
description: "Control your devices and view sensor values directly from the Gladys Assistant dashboard with the Devices widget."
sidebar_label: Devices
---

In Gladys Assistant, you can control your devices directly from the dashboard and display the values of your sensors in the interface.

## Prerequisites

You must have added at least a few devices to Gladys (it's much less exciting without them 😄).

## Configuration

Open the dashboard and [add a widget](/docs/dashboard/intro#edit-the-dashboard).

Select the "Devices" widget:

![Add the devices widget](../../static/img/docs/en/dashboard/devices/select-widget.png)

Select the devices you want to display. A new "Devices" widget opens directly on the device picker:

- search by name, and filter by room;
- devices are listed by room, with suggestions first: devices of the same kind as those already in the widget, and the main features of the devices you added in the last 7 days;
- a light is a single row. Ticking it takes the whole light.

Features already in the widget are ticked: you can add and remove devices in one go, then validate.

Once the devices are chosen, the widget settings show them as a list. Click a row to give it a display name (otherwise Gladys uses a default name), move it up or down, or remove it from the widget. Reorder rows by dragging their handle. After removing a device, "Undo" is offered for a few seconds. The widget name is optional.

Click on "Save".

![The devices widget](../../static/img/articles/gladys-assistant-5-3-3/01-devices-widget-en.webp)

## Usage

You can now see your devices on the dashboard, view their last values if they're sensors, or control them directly.

![Devices widget](../../static/img/docs/en/dashboard/devices/devices-with-value.png)

## Lights

The controls of a same light (on/off, brightness, color, color temperature) are grouped in a single row: the tint of the lamp, its name, its state and an on/off switch. Click the row to open the light panel: power, brightness, color wheel and presets, color temperature. The color is applied when you lift your finger from the wheel.

A light that only has an on/off feature keeps a simple switch.

## Say a text on a device

Since Gladys 5.3.5, a device that can read a text out loud (a speaker, for example) has an "Announce…" button in the widget. Click it, type the text ("Text to say...") and click "Send", or press Enter. Gladys confirms with "Announcement sent to ...".

If the announcement fails, your text is kept: it waits in "Announce…" so you can send it again. The voice of Gladys Plus needs a subscription: otherwise, choose another voice in the Artificial Intelligence integration.

## When a command fails

When you control a device, the widget shows the new value at once. If Gladys cannot send the command, a message names the device and says why (for example, the device may be unreachable, or its integration is not configured), and the widget goes back to the real state of the device. If Gladys itself could not be reached, the message says the command may not have been sent.

## If no value is displayed

If your devices display "no recent value", it means the device hasn't sent any values recently.

![Devices no recent value](../../static/img/docs/en/dashboard/devices/no-recent-value.png)

The default threshold is 48 hours without any values, but you can change this in `Settings` -> `System` -> `Time to expiry of a state`:

![Time to expiry of a state](../../static/img/docs/en/dashboard/devices/delay-before-expiring.png)
