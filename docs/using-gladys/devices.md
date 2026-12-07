---
id: devices
title: "Devices page: list, export and migrate your devices"
description: "The Devices page lists every device of your Gladys instance in one place: search, filter, spot very verbose devices, export history to CSV and migrate a device."
sidebar_label: Devices
---

The **Devices** page lists **all the devices of your instance** in one place, whatever their integration. It was added in Gladys 4.86. Before, you had to walk through each integration to see its devices.

You find it in the main menu: `Devices`.

![The Devices page, with the list of devices](../../static/img/docs/en/using-gladys/devices/devices-page.webp)

## Find a device

Each row shows the device name and its selector, its room, its integration and an icon per feature. The number of devices shown is displayed under the title.

- **Search**: type part of a name in "Search devices".
- **Room**: pick a room, "All rooms", or "No room" to find devices not yet placed in a room (see [Houses and rooms](/docs/using-gladys/houses-and-rooms)).
- **Integration**: pick one integration, or keep "All integrations". The list separates "Native integrations" and "Community integrations".
- **Order**: "A - Z" or "Z - A". "Most verbose first" is also offered when Gladys has the statistics (see below).

## Edit a device

Click the device name to open it in its integration (for integrations that have a page for it), where you can rename it, change its room, its features or its settings. Each integration has its own device screen: see the page of your [integration](/docs/integrations/).

## Spot very verbose devices

Every state saved in the history makes the database bigger. When some devices save a lot of states, a banner tells you how many they are and what share of the history they take over the last hours: a device is flagged "Very verbose" when one of its features saves a very high number of states in a short period. Click "Show only these devices" to list them, and "Show all devices" to come back.

If you do not need the history of such a device, turn it off from the device page in its integration: the database stays lighter. See [System settings](/docs/using-gladys/system-settings) for the automatic cleaning of the history.

## Export the history to CSV

For any device that keeps history, an "Export as CSV" button opens a dialog to download its history, to analyze it in a spreadsheet.

1. Choose the "Features to export". All of them are selected by default.
2. Choose the "Period", from "From" to "To". By default, the last 30 days. The end date is included.
3. Click "Export". A counter shows how many states have been exported. You can cancel at any time.

A device with no feature keeping its history has no export button.

## Migrate a device to another integration

Several built-in integrations are [deprecated](/docs/integrations/deprecated-integrations), in favor of a [community integration](/docs/integrations/community-integrations) or another way to connect the device (MQTT, Zigbee2MQTT, Matter...). If you recreate your devices in the new integration, you lose the history, the scenes and the dashboards that use them. The **Migrate** button moves all of this to the new device in one click.

The button is on the devices of the deprecated integrations, on the integration page. To migrate a device:

1. Create the destination device in its new integration first, and let it run for a while.
2. Click "Migrate" on the old device and pick the "Destination device": any device of another integration is possible, grouped by integration and room.
3. Check the "Feature matching": Gladys proposes a match between the features of the two devices (same category, type and unit). Adjust a row, or choose "Do not migrate" to leave a feature out. Warnings tell you when types or units differ (values are moved without conversion), when a feature is not matched (its history is deleted, and the scenes and dashboards that use it are not updated), and when a scene that plays notifications or music on the old device may not work on the new one.
4. Click "Migrate and delete the old device".

Gladys then:

- moves the state history of the matched features to the destination. If both devices recorded states over the same period, only the history older than the destination's first state is moved, so nothing is counted twice;
- rewrites the scenes and dashboards of every user that used the old device, the energy contracts and the thermostat settings that referenced it;
- gives the destination the room of the old device, if the destination had none;
- deletes the old device.

A report gives the number of states moved and of scenes and dashboards updated. A big history can take a while: the progress is visible in [Background jobs](/docs/using-gladys/background-jobs). If the connection drops during the migration, it keeps running on the server: check the jobs page and the device list before trying again. Running it again only moves what remains. Only an administrator can migrate a device.

## Related pages

- [Activity](/docs/using-gladys/activity)
- [Houses and rooms](/docs/using-gladys/houses-and-rooms)
- [Deprecated integrations](/docs/integrations/deprecated-integrations)
