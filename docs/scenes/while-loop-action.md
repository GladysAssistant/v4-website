---
id: while-loop-action
title: "Loop: As long as... repeat..."
description: "Use the loop action in a Gladys Assistant scene to repeat a group of actions as long as conditions are met, with a safety limit on iterations."
sidebar_label: Loop
---

This action repeats a group of actions as long as its conditions are met. It is useful to wait for a value to reach a threshold, or to repeat a notification until something changes. It is available since Gladys 4.86.

You can find it in the action picker, in the "Conditions" category, under the name "Loop: As long as... repeat...".

## The blocks

- **Maximum number of iterations (safety limit)**: the maximum number of times the actions can be repeated. Between 1 and 10000. Left empty, the default is 1000.
- **Conditions**: the tests that keep the loop going. Click "Add condition" to add one.
- **Repeat...**: the actions to repeat. The block can be collapsed; it then shows the number of actions it contains.

## How the loop runs

1. Gladys evaluates the conditions. If they are all met, it runs the actions of the "Repeat..." block once. If one is not met, the loop ends normally and the scene continues with the next action.
2. It goes back to step 1.

The conditions are combined with an AND, and re-evaluated **before each iteration**. Unlike the other blocks, they are evaluated one after the other, in the order they are displayed.

That is why you can add a "Get device value" action as one of the conditions, before a "Condition on variables": the value is refreshed on every iteration, instead of comparing a value read once before the loop. The other conditions you can add are the same as in [If... Then... Else...](/docs/scenes/if-then-else-action).

## Safety limit

When the maximum number of iterations is reached, only the loop stops: the following actions of the scene are still executed. Even if the actions of the loop are instantaneous, Gladys leaves at least 100 milliseconds between two iterations.

## Example: heat until the room is warm enough

1. Add a "Turn On the Switches" action on the heater.
2. Add a "Loop: As long as... repeat..." action.
3. In "Conditions", add a "Get device value" action on the room temperature sensor, then a "Condition on variables" that checks that the "Device last value" variable is below 20 °C.
4. In "Repeat...", add a "Wait" action of 1 minute.
5. After the loop, add a "Turn Off the Switches" action on the heater.

The heater stays on until the room reaches 20 °C, or until the loop has run 1000 times.

See [scene variables](/docs/scenes/variables) and [math functions](/docs/scenes/math-functions) to use values in the conditions.

## Limits

- Without any condition, the scene stops with an error: the loop does not run.
- A loop with no action in "Repeat..." also stops the scene with an error.
- Gladys does not run the iterations in parallel: an iteration must be finished before the conditions are evaluated again. A "Wait" action in the loop sets the pace.
