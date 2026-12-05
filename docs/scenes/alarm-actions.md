---
id: alarm-actions
title: Alarm actions in scenes
description: "Set the alarm mode of a house from a Gladys Assistant scene (armed, disarmed, partially armed, panic) and continue a scene only if the alarm is in a given mode."
sidebar_label: Alarm actions
---

Two scene actions work with the alarm of a house. To set up the alarm itself (modes, arming delay, alarm code, widget), see [How to set up your own alarm system with Gladys?](/docs/dashboard/alarm).

## Set alarm mode to

This action puts a house in an alarm mode. In the action picker, it is in the "Home & security" category under the name "Set alarm mode to".

**Fields** (both required):

- **House**: the house to act on.
- **Alarm Mode**: "Armed", "Disarmed", "Partially armed" or "In panic mode".

**What happens when the scene runs:**

- The house changes mode, like when you press the button of the [alarm widget](/docs/dashboard/alarm). The [alarm triggers](/docs/scenes/alarm-trigger) of your other scenes run accordingly, and the widget updates.
- When armed by a scene, the alarm is armed right away: the "Delay before arming" of the house is not applied. The "The alarm is arming" trigger still runs.
- If an alarm code is set on the house, the tablets of the house are locked when it is armed.
- If the house is already in the chosen mode, the action can fail (for example with "House is already armed"). Add an "If the alarm is in mode" condition before it if needed.

Example: a "Goodnight" scene that sets the house to "Partially armed", to watch the outside of the house while you sleep.

## If the alarm is in mode

This condition continues the scene only if the alarm of a house is in the chosen mode. Otherwise, the scene stops at this action. In the action picker, it is in the "Conditions" category under the name "If the alarm is in mode".

**Fields** (both required):

- **House**: the house to check.
- **Alarm Mode**: "Armed", "Disarmed", "Partially armed" or "In panic mode".

Example: a scene triggered by the motion sensor of the living room, followed by the condition "If the alarm is in mode" set to "Armed", then a message and a camera image sent to you. Without the condition, the scene would also run when you are at home.

The condition can also be used in an [If... Then... Else](/docs/scenes/if-then-else-action) block, to do something different depending on the mode.

## Limits

- Each action targets one house. With several houses, add one action per house.
- Neither action produces a [variable](/docs/scenes/variables).
