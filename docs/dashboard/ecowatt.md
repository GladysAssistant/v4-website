---
id: ecowatt
title: "Ecowatt widget (France)"
description: "Follow the state of the French electricity grid on your Gladys Assistant dashboard with the Ecowatt widget: hourly forecast of the day and the next days, by RTE."
sidebar_label: Ecowatt
---

The "Ecowatt (France)" widget shows the state of the French electricity network, according to the Ecowatt signals published by RTE. It tells you when the grid is under tension, so you can shift your consumption.

The widget shows two blocks:

- "Daily previsions": the next 8 hours, one cell per hour, colored by level;
- "Next days previsions": one line per coming day, with its level.

The three levels are:

| Level | Label in the widget |
| --- | --- |
| 1 | "Network ok" |
| 2 | "Network warning" |
| 3 | "Network critical" |

The hourly cells of the first block take the color of the level of that hour. When fewer than 8 hours remain today, the strip continues with the hours of tomorrow.

![The Ecowatt widget, with the next hours and the next days](../../static/img/docs/en/dashboard/ecowatt/ecowatt-widget.webp)

## Prerequisites

The signals are fetched through Gladys Plus: your Gladys must be connected to a [Gladys Plus](/docs/plus/plans) account. The widget is meant for France only, as Ecowatt is the French network signal.

## Configuration

Go to the dashboard, and click "Edit". Then add an "Ecowatt (France)" widget (see [the dashboard](/docs/dashboard/intro) for the general editing flow).

The widget has no option: its editor only shows a short description and a "Read more" link to [monecowatt.fr](https://www.monecowatt.fr/). Click "Save".

## Limits

- If the signals cannot be fetched, the widget shows "An error occurred while fetching the RTE API. Please retry."
- Without Gladys Plus, the signals are not available.

To react to the state of the network automatically, use the Ecowatt condition in [the scenes](/docs/scenes/ecowatt-condition).
