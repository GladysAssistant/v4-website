---
id: turn-on-off-the-lights-action
title: Turn the lights on/off in a scene
description: "Turn your lights on or off in a Gladys Assistant scene to automate wake-up, cinema mode, leaving home and more."
sidebar_label: Turn the light on/off
---

In home automation, controlling the light is often one of the most used actions.

- Waking up with light in addition to music?
- Turn off all the lights when you leave the house?
- Turn on the light when you enter a room?
- A cinema mode that turns off the living room lights?

All of these are possible with Gladys. 😀

## Control the lights in a scene

If you want to turn on lights in a scene, you can add a “turn on light” action to your scene and select the lights you want to turn on.

![Turn on the lights](../../static/img/docs/en/scenes/turn-on-off-the-lights-action/turn-on.png)

To turn off the lights in a scene, you can add an "turn off light" action to your scene and select the lights you want to turn off.

![Turn off the lights](../../static/img/docs/en/scenes/turn-on-off-the-lights-action/turn-off.png)

## Toggle a light

The "Toggle the Lights" action inverts the current state of the lights you select: a light that is on is turned off, and a light that is off is turned on. Each light is handled on its own, so a mix of on and off lights ends up inverted, not all in the same state.

If one light cannot be switched (unreachable, deleted), the others are still toggled and the scene continues.

## Make a light blink

The "Make the Lights blink" action flashes lights to get attention, for example when someone rings the doorbell or when an alarm is triggered.

- **Select the lights you want to make blink**: lights and switches can be picked.
- **Duration (in seconds)**: how long the lights blink (3 by default in the field).
- **Mode**: "Slow" (the light changes state every second), "Medium" (every half second) or "Fast" (every fifth of a second). "Slow" is selected by default.

When the blinking ends, each light goes back to the state it had before the action. The scene waits for the end of the blinking before running the next action, so the duration also delays the rest of the scene.
