---
id: chips
title: "Status chips widget"
description: "Display a compact bar of status chips on the Gladys Assistant dashboard: a device value, open doors and windows, the alarm state or the next calendar event."
sidebar_label: Status chips
---

The "Status chips" widget is a compact bar of pills, placed at the top of a dashboard for example. Each chip shows one piece of information at a glance, and the chips wrap on a small screen instead of overflowing. Since Gladys 5.0.

A chip can show:

- **A device state**: the current value of a device feature (a temperature, the solar production, a light...), updated live. The label defaults to the device name.
- **Openings summary (doors/windows)**: "All closed", or the number of doors and windows open (the chip is then highlighted as a warning). It counts the opening sensors of the scope you choose, and updates live.
- **Alarm status**: the alarm mode of a house: "Disarmed", "Armed", "Partially armed" or "Panic".
- **Next calendar event**: the next upcoming event, with its date, within the next 60 days. If there is none, the chip shows "No upcoming event".

![A Status chips widget at the top of a dashboard](../../static/img/docs/en/dashboard/chips/chips-widget.webp)

## Prerequisites

A chip needs what it shows: a device for a device state, opening sensors for the openings summary, an alarm configured on a house for the alarm status, a calendar with events for the next event.

## Configuration

Go to the dashboard, enter edit mode and add the "Status chips" widget. The generic editing flow is described in [the dashboard page](/docs/dashboard/intro).

Click "Add a chip" for each chip. Each chip has:

- **What does this chip show?**: the type of the chip (see above).
- For "A device state": the **Device feature** to display.
- For "Openings summary (doors/windows)":
  - **House**: restricts the count to the rooms of this house.
  - **Room (optional, to narrow the scope)**: restricts the count to a single room. Without house nor room, all the opening sensors of your home are counted.
- For "Alarm status": the **House** whose alarm is displayed. A house is required.
- For "Next calendar event":
  - **Calendar**: one calendar, or "All calendars".
  - **Only events containing (optional)**: only the events whose name contains this text are considered (for example "Trash").
- **Label (optional)**: the text shown next to the value. For the next calendar event, the label replaces the event name in front, and the name is then shown with the date.

Use the trash button of a chip to remove it. Click "Save" to apply.

## Limits

A widget holds at most 20 chips. Past that, the editor asks you to remove one before adding a new one.
