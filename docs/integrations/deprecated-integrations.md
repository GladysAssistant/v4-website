---
id: deprecated-integrations
title: "Deprecated integrations and how to migrate your devices"
description: "Some built-in Gladys Assistant integrations are replaced by community integrations and will be removed in early 2027. See which ones, and how to migrate devices, history and scenes."
sidebar_label: Deprecated integrations
keywords:
  - gladys deprecated integration
  - migrate devices
  - tuya philips hue netatmo migration
---

Since Gladys 5.3.7, some **built-in integrations are deprecated**. They no longer evolve and **will be removed from Gladys in early 2027**. Each one is replaced by a [community integration](/docs/integrations/community-integrations/) that covers its features and keeps being improved.

## What you see in Gladys

On the page of a deprecated integration, Gladys shows a banner "Deprecated integration: migrate to the new integration", with two buttons: "Install the new integration" and "Read the new integration's documentation".

- **Your existing devices keep working** until you migrate them.
- **No new device can be added** to a deprecated integration: the discovery screens show "Adding new devices is closed" and point to the replacement. Add your new devices in the integration that replaces it.
- Each device already created in the deprecated integration has a **"Migrate"** button. It moves the **state history**, the **scenes** and the **dashboards** that use the device to a device of the new integration, then deletes the old device.

## Migrate your devices

1. Install the replacement integration (see the table below, or click "Install the new integration" in the banner) and configure it.
2. Add your devices in the new integration, as described in its documentation. The new device must exist before you migrate: if Gladys finds no device from another integration, the migration screen asks you to create it first.
3. Go back to the deprecated integration, open the list of its devices, and click "Migrate" on a device.
4. Choose the "Destination device". Any device of another integration can be chosen, except the device itself and the devices of the same integration.
5. Check the "Feature matching": Gladys proposes a match for each feature of the old device, and you can change it or choose "Do not migrate". Warnings tell you when the type or the unit of two features differ (values are moved without conversion), or when a feature is not matched (its history is deleted, and the scenes and dashboards that use it are not updated).
6. Click "Migrate and delete the old device". Gladys moves the history, rewrites the scenes and dashboards, then deletes the old device. A summary tells you how many states, scenes and dashboards were moved.

Good to know:

- If both devices recorded states during the same period, only the history **older than the first state of the destination device** is moved, so nothing is counted twice.
- The destination device keeps its name, its parameters and its room. If it has no room, it takes the room of the old device.
- Scenes that play a notification or music on a speaker are re-pointed to the destination device: check that it can play notifications, and that it uses the same music provider.
- Only an administrator can migrate a device.
- The migration is shown in `Settings / Tasks` ([Background jobs](/docs/using-gladys/background-jobs/)). If it fails, the old device is not deleted: you can run it again, and only what remains is moved.

## Deprecated integrations and their replacement

| Deprecated integration | Replacement |
| --- | --- |
| Broadlink | [Broadlink](/docs/integrations/external/broadlink/) |
| CalDAV | [CalDAV](/docs/integrations/external/caldav/) |
| CallMeBot | [CallMeBot](/docs/integrations/external/callmebot/) |
| Free Mobile | [Free Mobile SMS](/docs/integrations/external/free-mobile-sms/) |
| Google Cast | [Google Cast](/docs/integrations/external/google-cast/) |
| MELCloud | [MELCloud](/docs/integrations/external/melcloud/) |
| Netatmo | [Netatmo](/docs/integrations/external/netatmo/) |
| Nextcloud Talk | [Nextcloud Talk](/docs/integrations/external/nextcloud-talk/) |
| Node-RED | [Node-RED](/docs/integrations/external/node-red/) |
| Nuki | [Nuki](/docs/integrations/external/nuki/) |
| OpenWeather | [OpenWeather](/docs/integrations/external/openweather/) |
| Philips Hue | [Philips Hue](/docs/integrations/external/philips-hue/) |
| Sonoff / eWeLink | [Sonoff / eWeLink](/docs/integrations/external/sonoff-ewelink/) |
| Sonos | [Sonos](/docs/integrations/external/sonos/) |
| Tasmota | [Tasmota](/docs/integrations/external/tasmota/) |
| Telegram | [Telegram](/docs/integrations/external/telegram/) |
| TP-Link | [TP-Link Kasa](/docs/integrations/external/tp-link-kasa/) |
| Tuya | [Tuya](/docs/integrations/external/tuya/) |
| Xiaomi | No replacement: pair your sensors with [Zigbee2MQTT](/docs/integrations/zigbee2mqtt/), or use [Matter](/docs/integrations/matter/) for compatible products |
| Z-Wave JS UI | [Z-Wave JS UI](/docs/integrations/external/z-wave-js-ui/) |

Node-RED, CalDAV, CallMeBot, OpenWeather, Telegram, Nextcloud Talk and Free Mobile have no device to migrate: install the replacement and configure it, then stop using the built-in one.

- **Telegram**: disabling the built-in integration stops the Telegram bot and unlinks all users from their Telegram account. Do it before you install the new integration.
- **Free Mobile**: in your scenes, the "Send SMS" action still uses the built-in integration. Replace it with a "Send Message" action targeting the Free Mobile SMS channel and the Gladys user whose account is configured.

:::note

AirPlay is not deprecated: it stays a built-in integration.

:::
