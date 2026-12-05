---
id: house-view
title: "House view widget"
description: "Display an illustration of your home on the Gladys Assistant dashboard, with live values from your devices pinned exactly where they belong."
sidebar_label: House view
---

The "House view" widget shows an illustration of your home, with live values pinned on it: the solar production on the roof, the temperature in the living room, the state of the garage door.

![The house view widget at the top of the dashboard](../../static/img/articles/gladys-assistant-5/02-horizon-closeup-en.webp)

Each pin shows an icon (derived from the type of the device feature), an optional label and the current value. Values update live, without reloading the page. Available since Gladys 5.0.

## Prerequisites

You must have at least one device connected to Gladys, to pin its values on the image.

## Configuration

Go to the dashboard, enter edit mode and add the "House view" widget. The generic editing flow (sections, columns, widget picker) is described in [the dashboard page](/docs/dashboard/intro).

The widget has these options:

- **Widget name (optional)**: a title displayed above the image. Leave it empty for no title.
- **Pick an illustration**: choose one of the illustrations provided with Gladys (three houses and an apartment).
- **Or upload your own image**: use your own picture instead. The formats are PNG, JPEG and WebP. If the upload fails, try a smaller image.
- **Live values on the image**: once an image is chosen, it is displayed in the editor:
  - Click on the image to place a pin.
  - Drag a pin to move it, or select it and use the arrow keys (hold Shift for finer steps).
  - For each pin, pick the **Device feature** to display and, optionally, a **Label** (for example "Solar").
  - Use the trash button of a pin to remove it.

Click "Save" to apply.

## Limits

- A widget holds at most 50 pins. Past that, the editor asks you to remove one before placing a new pin.
- The widget is only displayed once an illustration or an image is chosen. Until then, it shows "Pick an illustration in the widget settings."
