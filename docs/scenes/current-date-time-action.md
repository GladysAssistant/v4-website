---
id: current-date-time-action
title: Get the current date and time
description: "Use the Get the current date and time action in a Gladys Assistant scene to reuse the date, the time and a timestamp in the following actions."
sidebar_label: Current date and time
---

This action gets the current date and time, so you can use them in the next actions of the scene: in a message, in a calculation, or to compare with another date stored earlier.

You can find it in the action picker, in the "Advanced" category, under the name "Get the current date and time".

## Field

- **Precision**: "Second", "Minute" (the default), "Hour" or "Day". All the variables of the action are truncated to this precision. Choose "Second" if you need an exact timestamp for a calculation.

## Variables produced

The date and time are in the time zone configured in Gladys, not the one of the server.

| Variable | Content | Example with the "Minute" precision |
| --- | --- | --- |
| Current date and time | Date and time | `2026-12-05 14:32` |
| Current date | Date, `YYYY-MM-DD` | `2026-12-05` |
| Current time | Time | `14:32` |
| Current timestamp | Unix timestamp, in seconds, usable in a calculation | a number |

The time follows the chosen precision: `14:32:10` with "Second", `14:00` with "Hour". With the "Day" precision, the date and time variable is only the date, and the time variable is `00:00`.

See [scene variables](/docs/scenes/variables) to insert them in the next actions.

## Example: how long since the last opening

You want to know how many minutes ago the door was opened.

1. Add a "Get the current date and time" action with the "Second" precision.
2. In a "Set a variable" action of type "Computed", subtract the timestamp of the last opening (stored earlier in a variable or a device value) from the "Current timestamp" variable, then divide by 60. See [Set a variable](/docs/scenes/set-variable-action) and [math functions](/docs/scenes/math-functions).
3. Use the result in a "Send Message" action.

## Limits

- The action gives the time at the moment it runs, not the time at which the scene was triggered.
- The variables are truncated, not rounded: at 14:32:50 with the "Minute" precision, the time is `14:32`.
