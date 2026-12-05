---
id: intro
title: The Gladys Assistant Dashboard
description: "Discover the Gladys Assistant dashboard: sections and columns, widget picker, Horizon backgrounds, editing from a phone, tablet mode and private or public dashboards."
sidebar_label: Introduction
---

In Gladys Assistant, the dashboard is the main page of Gladys.

You can create multiple dashboards and share these dashboards with your family members.

![Gladys Assistant 5 dashboard with the Horizon theme](../../static/img/articles/gladys-assistant-5/01-horizon-dashboard-en.webp)

Display camera images? Monitor sensor values? Control your lights?

Everything is possible!

## Dashboard Visibility

When you create a dashboard, it can be "private" or "public":

- A "private" dashboard is visible only to yourself.
- A "public" dashboard is visible to all users of the Gladys instance.

![Create a dashboard](../../static/img/docs/en/dashboard/create-dashboard.png)

## Switching between dashboards

All your dashboards appear in a tab bar, one pill per dashboard (icon and name). Switching dashboards is one tap.

- On a computer, the bar is pinned at the top of the page. Dashboards that do not fit are grouped behind a "…" button.
- On a phone, the bar sits at the bottom of the screen, within thumb reach. Only the active dashboard shows its name, and you can scroll the bar sideways. You can also swipe left or right on the page to go to the next dashboard.

When you create a dashboard, you must pick an icon: it is the one shown in the tab bar. You can change it later in the dashboard settings.

## Layout: sections and columns

A dashboard is a vertical stack of **sections**. Each section has its own number of **columns**, from 1 to 6, so you can mix, for example, a single full-width column for a camera and three columns for your sensors.

- A column is **normal** or **wide** (double width). Wide columns are available when a section has more than one column.
- On a phone, columns are stacked. When a section has several columns, you can choose the order in which they appear: "By column" or "By row".
- In the dashboard settings, "Dashboard width" is either "Standard (recommended)" or "Full width". Standard keeps the dashboard in a readable container. Full width spans the whole screen, which is useful on a large wall-mounted screen with many columns.

## Edit the dashboard

On a computer, click the "Edit" button next to the dashboard tab bar. On a phone, tap the "+" button in the bottom bar and choose "Edit the layout", or use the quick edits described below.

The editor shows your real dashboard, with live widgets. Click a widget to open its settings. On a phone, a first tap selects the widget and shows its toolbar, a second tap opens its settings. Settings open in a side panel on a computer, and in a bottom sheet on a phone.

- **Add a section**: "Add a section" adds a one-column section at the end.
- **Add a column** to a section, **move a section** up or down, and widen or narrow a column, from the header of the section or of the column.
- **Add a widget**: click "Add a widget here" where you want the widget to appear.
- **Remove a widget**: "Remove the widget". There is no confirmation, but an "Undo" is offered.
- **Settings**: "Dashboard settings" holds the name, the visibility, the background, the width, the icon, and the deletion of the dashboard.

Changes are not applied until you click "Save". "Discard" throws them away, and Gladys asks before you leave the editor with unsaved changes. When nothing is pending, the button reads "Done".

### Choose a widget

When you add a widget, Gladys shows the widget picker:

- a search field ("Search for a widget (clock, camera…)");
- a "Most used" section first, then "All widgets", each with its icon and name;
- the widgets provided by your integrations.

Pick a widget, then fill in its settings. Each widget has its own page:

- Devices: [Devices](/docs/dashboard/devices), [Chart](/docs/dashboard/chart), [Gauge](/docs/dashboard/gauge), [Temperature in a room](/docs/dashboard/temperature-in-room), [Humidity in a room](/docs/dashboard/humidity-in-room), [Thermostat](/docs/dashboard/thermostat), [Camera](/docs/dashboard/camera).
- Home: [Alarm](/docs/dashboard/alarm), [User presence](/docs/dashboard/user-presence), [House view](/docs/dashboard/house-view), [Scene](/docs/dashboard/scene), [Quick actions](/docs/dashboard/actions), [Chips](/docs/dashboard/chips).
- Information: [Weather](/docs/dashboard/weather), [Clock](/docs/dashboard/clock), [Sun](/docs/dashboard/sun), [EDF Tempo](/docs/dashboard/edf-tempo), [Ecowatt](/docs/dashboard/ecowatt), [Energy consumption](/docs/dashboard/energy-consumption), [Energy price](/docs/dashboard/energy-price).
- Media and links: [Music](/docs/dashboard/music), [Photo](/docs/dashboard/photo), [Link](/docs/dashboard/link), [Voice assistant](/docs/dashboard/voice-assistant).
- Widgets provided by an integration: [Integration widgets](/docs/dashboard/integration-widgets).

### Background

Each dashboard has its own background, chosen in "Dashboard settings", under "Background mood". The default is "Horizon", a translucent glass look that all widgets share. Other moods are "Aurora", "Dusk", "Forest", "Lagoon", "Sand", "Lavender" and "Mist".

The dark mode of Gladys applies to the dashboard too: see [your profile](/docs/using-gladys/profile).

## Move widgets

On a computer, drag a widget by its handle to another column or section.

You can also move a widget without dragging, which is easier on a phone or with a keyboard. Select the widget, then use its toolbar:

- "Move up" and "Move down" move it one step;
- "Move to…" lets you pick any column of any section.

![Moving and reorganizing widgets](../../static/img/articles/gladys-assistant-5-3-3/02-move-reorganize-en.webp)

On a phone, the "Reorganize" button collapses every widget to a single row (its name and its type), so a long dashboard becomes a short list. "Full view" brings the normal display back.

## Edit from a phone, in place

Since Gladys 5.3.6, most changes on a phone are made directly on the dashboard, without entering the editor and without a "Save" button. Every change is saved at once, and a message offers an "Undo".

**Long press a widget** (on a touchscreen, not in tablet mode) to open a menu:

- on a "Devices" widget: "Add devices", and "Rename, reorder" for the devices already in it;
- on any other widget: "Edit the widget";
- "Move", "Remove from the dashboard", and "Edit the layout".

The **"+" button** of the bottom bar offers "Add a device", "Add a widget" and "Edit the layout". "Add a device" starts from the device: you pick it, then choose where to add it ("Where to add it?"): one of your "Devices" widgets, or a new one at the top or at the bottom of the dashboard.

If the dashboard was changed from another device in the meantime, nothing is saved and Gladys asks you to reload the page.

## Tablet mode

If you use Gladys on a touchscreen tablet somewhere in your home, you will likely want to display the Gladys dashboard in full screen, without the ability to navigate away from this screen.

It is possible to force a full-screen mode by adding a parameter to the URL:

```
?fullscreen=force
```

You can also declare the tablet to Gladys with the "Tablet Mode" menu, so it is locked with a keypad when the alarm is armed (see the [alarm widget](/docs/dashboard/alarm#tablet-mode)). To set up a wall tablet in one step, open the "Tablet Mode" menu, choose the house of the tablet, and copy the URL it displays. Use that URL as the start page of the tablet:

```
/dashboard/<dashboard>?tablet_mode_house=<house>&fullscreen=force
```

When the page opens, Gladys turns on tablet mode for that house, as if you had saved it from the menu. The parameter is ignored on a screen narrower than 768px and when you use Gladys through Gladys Plus.

### Feedback?

If you have needs that are not covered by the current Gladys dashboard, do not hesitate to contact us on [the forum](https://community.gladysassistant.com/) to see if we can develop a specific widget.
