---
id: ecowatt-condition
title: Condition on Ecowatt (France)
description: "Continue a Gladys Assistant scene only when the French electricity grid is in the Ecowatt status you choose: normal, tense or very tense."
sidebar_label: Ecowatt condition
---

Ecowatt is the signal published by RTE, the French grid operator, to tell when electricity consumption is putting the grid under strain. This condition continues the scene only if the status for the current hour is the one you choose. Otherwise, the scene stops at this action.

Use it to cut non-essential loads when the grid is tense, or to send yourself a warning. The same signal is shown on the [Ecowatt dashboard widget](/docs/dashboard/ecowatt).

In the action picker, it is in the "Conditions" category under the name "Condition on Ecowatt (France)".

## What you need

Ecowatt data comes through [Gladys Plus](/docs/plus/plans): your instance must be connected to it. If the data cannot be fetched, the scene stops at this action.

## Field

**Continue scene if the network is**: the status the grid must have, for the current hour:

- "Network ok" (the default);
- "Network warning";
- "Network critical".

## What happens when the scene runs

Gladys reads the Ecowatt signal for today and for the current hour (in the timezone of your Gladys). If the status is the one you chose, the scene goes on. If it is different, or if no data exists for today or for this hour, the scene stops.

The condition does not produce any [variable](/docs/scenes/variables).

## Example

Scene "Grid tense": triggered every day at 18:00, with an "Ecowatt condition" set to "Network warning", then a "Send a message" action: "The grid is tense, avoid running the dishwasher now."

To act in both "warning" and "critical" cases, create one scene per status, or use an [If / then / else](/docs/scenes/if-then-else-action) per status.

## Limits

- One status per condition: "Network warning" does not include "Network critical".
- The status is read when the action runs, for the current hour only.
- This is a French service: it is only useful if you live in France.
