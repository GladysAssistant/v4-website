---
id: time-range-condition
title: Time planning condition
description: "Use the Time planning condition in Gladys Assistant to know whether a scene is inside or outside its time ranges, and drive a device from a weekly planning with one scene."
sidebar_label: Time planning condition
---

This condition goes with the "Time ranges" type of the [scheduled trigger](/docs/scenes/scheduled-trigger), available since Gladys 5.3.1. The trigger runs the scene at the start and at the end of each range. The condition tells the scene which side of the planning it is on, so one scene can turn a device on at the start of a range and off at its end.

In the action picker, it is in the "Conditions" category under the name "Time planning".

## What you need

A scene with a scheduled trigger of type "Time ranges". You tick the days and add one or more ranges, each with a start and an end. A range can cross midnight (shown as "+1d").

Without such a trigger, the condition stops the scene every time it runs, and the editor shows a warning: "This scene has no "time ranges" scheduled trigger: this condition will stop it every time."

## Field

**Only continue if**:

- "We are inside a time range" (the default): the scene continues when the current minute is covered by one of the ranges of the scene.
- "We are outside the time ranges": the scene continues when it is not covered.

Otherwise the scene stops at this action.

## Use it in an If / Then / Else block

On its own, the condition stops the scene. The usual way to use it is inside an [If... Then... Else](/docs/scenes/if-then-else-action) block: the "Then" part runs when we are inside a range (turn the device on), the "Else" part otherwise (turn it off).

## Example

A heater plug on a weekly planning:

1. Trigger: scheduled trigger "Time ranges", Monday to Friday, ranges 06:30 to 08:00 and 18:00 to 22:30.
2. Action: an "If... Then... Else" block with the condition "Time planning" set to "We are inside a time range".
3. "Then": turn on the switch of the heater. "Else": turn it off.

At 06:30 the scene runs and turns the heater on, at 08:00 it runs again and turns it off, and so on.

## How the answer is computed

- A range starts at its start time (included) and ends at its end time (excluded): two consecutive ranges, 10:00 to 12:00 then 12:00 to 14:00, leave no gap and no overlap.
- When the scene is started by one of its own time-range jobs, the condition trusts the boundary that fired, for about a minute. After that (behind a "Wait", or in a loop), and when the scene is started another way (by hand, by another trigger, by another scene), it computes the answer from all the ranges of the scene's time-range triggers at the current time.
- For a range that crosses midnight, the days apply to the start: a range from 22:00 to 06:00 set on Monday runs from Monday 22:00 to Tuesday 06:00.

The condition does not produce any [variable](/docs/scenes/variables).

## Limits

- The condition only knows the ranges of the scene it is in.
- Several triggers on the same scene are all taken into account: add one trigger per different set of days (weekdays and weekend, for example).
