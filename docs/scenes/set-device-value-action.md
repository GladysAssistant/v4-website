---
id: set-device-value-action
title: Set device value
description: "Control any device from a Gladys Assistant scene: send a fixed value, a choice from a list, a color, a text or a computed value to a device feature."
sidebar_label: Set device value
---

This action sends a command to any controllable device: set a dimmer to 40 %, a thermostat to 21 °C, close a shutter, pick the mode of an air conditioner, display a text on a screen. In the action picker, it is in the "Devices & lights" category under the name "Set device value".

## Fields

- **Device** (required): the device feature to control. Read-only features (sensors) are not offered.
- **Simple** or **Computed** tab: how the value is given. Both tabs are hidden for a text feature, which always takes free text.

### Simple value

The control depends on the feature you picked:

- a switch for on/off features (binary switch, water heater boost, and so on);
- a color picker for the color of a light;
- buttons for the state of a shutter or a curtain;
- a dedicated list for the pilot-wire mode of a heater, the mode of a water heater, and the mode and settings of a fan;
- a list of labelled values for features that hold a known set of values (lock state, vacuum cleaner mode, siren mode...). The link "Enter a custom value" lets you type another value, and "Choose from the list of values" brings the list back;
- otherwise a field for the value, with its unit, and a slider between the minimum and the maximum of the feature (brightness, temperature, volume...).

### Computed value

Instead of a fixed value, enter a calculation based on [scene variables](/docs/scenes/variables). Press `{{` to insert a variable, for example the temperature read by a "Get device value" action. You can use operators and functions: see [Math functions available](/docs/scenes/math-functions).

### Text

For a text feature (a message to display on a TV, a text virtual sensor...), type the text and press `{{` to insert variables. No calculation is done.

## What happens when the scene runs

The value is sent to the device. A computed value must give a finite number: if the formula cannot be evaluated or does not give a number, the scene is aborted instead of continuing with the previous value. A text feature must not be empty, otherwise the scene is aborted too.

The action does not produce any variable.

## Example

Set the brightness of the living room light to the value of a variable:

1. Add a "Get device value" action on a luminosity sensor.
2. Add a "Set device value" action on the brightness of the light, on the "Computed" tab, and enter the value of the sensor, for example `round({{0.0.last_value}} / 2)`. Type `{{` in the field to pick the exact variable.

## Limits

- One action controls one feature. To control several lights or switches at once, see [Turn the lights on/off](/docs/scenes/turn-on-off-the-lights-action) and [Turn the switches on/off](/docs/scenes/turn-on-off-the-switches-action).
- To change which weekly schedule a thermostat follows, use [Change the thermostats' schedule](/docs/scenes/thermostat-schedule-action).
