---
id: clock
title: "Clock widget"
description: "Display the time and the date on your Gladys Assistant dashboard with the clock widget, analog or digital, with or without seconds. Ideal for a wall tablet."
sidebar_label: Clock
---

The "Clock" widget displays the time and the date on your dashboard. It is handy on a tablet fixed on a wall.

The widget has two looks:

- **Analog**: a round clock with hands, with the day, the date and the year next to it;
- **Digital**: the time in large figures, with the full date under it.

The time and the date are in the language of your user profile and follow the clock of the device that displays the dashboard (your browser or your tablet). The widget needs no integration and no device.

![The Clock widget, in its Digital look](../../static/img/docs/en/dashboard/clock/clock-widget.webp)

## Configuration

Go to the dashboard, and click "Edit". Then add a "Clock" widget (see [the dashboard](/docs/dashboard/intro) for the general editing flow). The editor offers two options:

| Option | What it does |
| --- | --- |
| "Clock type?" | "Analog" (the default) or "Digital". |
| "Display seconds?" | "Yes" or "No". With "Yes", an analog clock shows a second hand and a digital clock shows the seconds. With "No" (the default), seconds are hidden. |

Click "Save" when you are done.

## Limits

- The clock shows the time of the device on which the dashboard is open, not the time of the Gladys server. If a tablet displays the wrong time, check its own clock.
- The widget has no time zone option: it cannot show the time of another city.
