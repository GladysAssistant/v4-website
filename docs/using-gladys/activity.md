---
id: activity
title: "Activity: follow what happens in your home"
description: "The Activity page is a live timeline of everything your devices report: filter by family, room or device, browse a past date and expand grouped events."
sidebar_label: Activity
---

The **Activity** page shows a timeline of everything happening in your home, in real time: doors opening, motion detected, lights turned on and off, sensor values. It was added in Gladys 4.82.

You find it in the main menu: `Activity`.

![The Activity page and its timeline](../../static/img/docs/en/using-gladys/activity/activity-page.webp)

## Read the timeline

- Events are grouped by day: "Today", "Yesterday", then the full date.
- Each event has an icon and a color matching its family, the device name, what happened ("Motion detected", "Turned on", "Locked"...) or the value with its unit, and the time. Hover the time to see the full date and time with seconds.
- Consecutive events from the same sensor are merged into one line with a `×N` badge, so a chatty sensor does not flood the page. Click the line to expand it and see each occurrence with its time.
- A "Live" indicator next to the title tells you that new events are added as they happen. If you have scrolled down, a "N new events" button appears: click it to show them.
- Scroll to the bottom to load older events, or click "Load more".

## Filter the timeline

- **Families**: "All", "Openings", "Motion & presence", "Buttons & remotes", "Lights & switches", "Climate & environment", "Safety", "Energy" and "Other".
- **Room**: pick a room, or keep "All rooms".
- **Search a device**: type part of the device name.
- **Jump to a date**: pick a day in the date field. A banner reminds you that you are browsing the history of that day, and "Back to live" brings you back to the live view.

On large databases, Gladys loads the history in time windows: the first events are displayed immediately, and a "Searching activity" message shows how far the search has gone.

## If the list is empty

Only features whose history is kept appear here. If the page stays empty, check that history is enabled on your device features: see [Devices](/docs/using-gladys/devices). How long the history is kept is set in [System settings](/docs/using-gladys/system-settings).

## Related pages

- [Devices](/docs/using-gladys/devices)
- [Houses and rooms](/docs/using-gladys/houses-and-rooms)
- [System settings](/docs/using-gladys/system-settings)
