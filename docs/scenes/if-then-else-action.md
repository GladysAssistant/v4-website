---
id: if-then-else-action
title: "Condition: If... Then... Else..."
description: "Use the If... Then... Else... action in a Gladys Assistant scene to follow a different path depending on one or several conditions."
sidebar_label: If... Then... Else...
---

This action lets a scene follow a different path depending on a condition: if the conditions are met, one group of actions runs, otherwise another one. Unlike "Condition on variables", which stops the scene when the condition is not met, the scene goes on after an If... Then... Else... block.

You can find it in the action picker, in the "Conditions" category, under the name "Condition: If...then...else...".

## The three blocks

- **Conditions**: the tests to run. Click "Add condition" to add one.
- **Then...**: the actions to run if all the conditions are met.
- **Else...**: the actions to run if at least one condition is not met. This block is optional: left empty, nothing happens in that case.

The "Then..." and "Else..." blocks can be collapsed. When collapsed, they show the number of actions they contain.

## Available conditions

The conditions you can add are:

- Condition on variables
- Time condition
- Time planning
- Condition on EDF-Tempo
- Condition on Ecowatt (France)
- Condition on electricity price
- If the alarm is in mode
- Condition on calendar events
- Get calendar events
- If the house is empty / If the house is not empty

See [Condition on variables](/docs/scenes/continue-only-if-action) and [Time condition](/docs/scenes/time-condition) for the most common ones.

### AND and OR

The conditions of the block are combined with an AND: **all of them** must be met for the "Then..." block to run.

To make an OR, use a single "Condition on variables" box and add several conditions to it with the "+ OR" button.

## Variables

- A variable produced **before** the block (for example by a "Get device value" action) can be used in the conditions and in both branches.
- A variable produced by a condition (for example the event found by "Condition on calendar events") can be used in the branches.

See [scene variables](/docs/scenes/variables).

## Example: a different action depending on the temperature

You want to start a fan when the living room is hot, and to close the shutters otherwise.

1. Add a "Get device value" action and select the living room temperature sensor.
2. Add a "Condition: If...then...else..." action.
3. In "Conditions", add a "Condition on variables" and set it to: the temperature is above 25 °C.
4. In "Then...", add a "Turn On the Switches" action on the fan.
5. In "Else...", add an action to close the shutters.

## Limits

- The conditions are evaluated at the same time, not one after the other. If one condition depends on a variable produced by another condition of the same block, use two nested blocks instead.
- Without any condition, the "Then..." block always runs.
- A condition that fails because of an error (and not because it is not met) stops the scene.
