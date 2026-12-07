---
id: alarm-trigger
title: Alarm triggers
description: "Run Gladys Assistant scenes on the six alarm events of a house: arming, armed, partially armed, disarmed, panic and too many invalid codes."
sidebar_label: Alarm
---

The alarm of a house in Gladys sends events that can start a scene. There are six alarm triggers, in the "Alarm" category of the trigger picker. All of them have a single setting: the **House** concerned.

To set up the alarm itself (modes, code, delay, tablet mode), see [the alarm page](/docs/dashboard/alarm).

## The six triggers

- **The alarm is arming**: the alarm has been asked to arm. If a delay before arming is set on the house, the scene runs at the start of this delay, so you can for example make a sound to tell you to leave. Without delay, it runs right before "The alarm is armed".
- **The alarm is armed**: the alarm is armed, after the delay if there is one.
- **The alarm is partially armed**: the alarm switches to partial mode (night).
- **The alarm is disarmed**: the alarm is disarmed.
- **The alarm is in panic mode**: panic mode is triggered.
- **Alarm: Too many invalid codes**: someone entered a wrong alarm code too many times. The scene runs on every failed attempt after 3 unsuccessful ones, while the keypad is locked.

## Examples

- When the alarm is armed, turn off every light and send yourself a message.
- When panic mode is triggered, send a camera image to a loved one and make the siren sound.
- When there are too many invalid codes, send yourself a message: someone is trying to unlock the alarm from a wall tablet.

To check the current mode inside a scene, or to change it, see [alarm actions](/docs/scenes/alarm-actions).
