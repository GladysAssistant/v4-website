---
id: thermostat
title: "Thermostat widget"
description: "Add the thermostat widget to your Gladys Assistant dashboard to read the room temperature, change the setpoint, pick a preset and follow the schedule."
sidebar_label: Thermostat
---

The "Thermostat" widget displays and controls a thermostat created with [the Thermostat integration](/docs/integrations/thermostat). Since Gladys 5.2.

![The thermostat widget: the room temperature, the setpoint, the current slot and the presets](../../static/img/docs/en/configuration/thermostat/thermostat-widget.webp)

## What the widget shows

- The **room temperature** (and the humidity, if the thermostat has a humidity sensor), and the **setpoint** on a dial. A glow shows that the device is heating.
- A **banner** telling what the thermostat is doing: the current slot of its schedule ("Comfort until 22:30"), "Manual mode" for a temperature set by hand, or "Window open — heating suspended" when a window is open.
- A bar of **presets** at the bottom: Off, Frost protection, Away, Eco, Night and Comfort.

## What you can do

- Turn the dial, or use **+** and **−**, to change the setpoint. It is a manual change, which lasts until the end you configured on the thermostat.
- Pick a **preset**. On a thermostat following a schedule, the preset applies until the next slot, then the schedule takes over again.
- Cancel the manual mode with the cross of the banner, or with "Back to the schedule".
- When the thermostat is stopped ("Off"), "Start the thermostat" starts it again. A preset picked meanwhile is applied when it starts again.

How the schedules, the presets and the manual mode work is described on [the Thermostat page](/docs/integrations/thermostat).

## Prerequisites

You must have created a thermostat in `Integrations / Thermostat`, virtual (Gladys regulates) or real (the device regulates itself).

## Configuration

Go to the dashboard, enter edit mode and add the "Thermostat" widget. The generic editing flow is described in [the dashboard page](/docs/dashboard/intro).

The widget has these options:

- **Widget Name (optional)**: the title of the widget. By default, "Thermostat".
- **Thermostat feature (setpoint)**: the thermostat to display (required). Select the setpoint of one of your thermostats: "Select the feature that controls the target temperature."

Click "Save" to apply. If the thermostat is deleted later, the widget shows "This thermostat no longer exists. Edit this widget to select a thermostat."

## Pilot wire heaters

A pilot wire heater has no temperature setpoint, only an order (Comfort, Eco, Frost protection, Off...). When the heater regulates itself, the widget has no setpoint to turn:

- the dial cannot be turned, and shows the room temperature in the middle. Its ring takes the colour of the order the heater carries;
- a banner shows the order: "Order: Eco". While an order is on its way, it shows "Sending the Eco order…";
- the presets still work: each one sends the order configured for it.

When Gladys regulates the pilot wire heater from a room temperature sensor, the dial works as usual, and a banner shows "Heating" or "Standby: setpoint reached".

To set up pilot wire heaters, see [the pilot wire page](/docs/integrations/pilot-wire).
