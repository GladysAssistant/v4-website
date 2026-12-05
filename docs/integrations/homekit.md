---
id: homekit
title: Connect Gladys to HomeKit and use Siri
description: "Connect Gladys Assistant to Apple HomeKit and control your devices with Siri: scan the QR code, add Gladys as a HomeKit bridge and import your devices."
sidebar_label: HomeKit
---

## On the Gladys Side

To connect your Gladys instance to HomeKit, go to the `Integrations` menu and click on `HomeKit`.

You’ll find a QR code there that allows the Apple Home app to add Gladys as a HomeKit bridge.

## Home App

On your iPhone, iPad, or iPod Touch, open the **Home** app.

1. Tap the `+` icon at the top right, then select `Add Accessory`.
2. Scan the **QR code** displayed in the HomeKit integration page in Gladys.
3. The app will detect Gladys as a **HomeKit bridge** and automatically import all compatible devices.

During this initial setup, the app will ask you to assign each device to a room. You can either select an existing room or create a new one.

You can now **control your devices via the Home app or with Siri voice commands** 🗣️✨

## Supported Devices

Gladys exposes every device that has at least one feature HomeKit knows:

- 💡 Light bulbs (On/Off, brightness, color, color temperature)
- 🔌 Plugs and switches (On/Off), and sirens (shown as a switch)
- 🌡️ Temperature and humidity sensors, and light level sensors
- 🚪 Door/window, motion, presence, leak, smoke, carbon monoxide and carbon dioxide sensors
- 🌬️ Air quality: the air quality index and the PM2.5, PM10, NO2, O3 and SO2 densities are grouped in one HomeKit air quality sensor
- 🔒 Locks
- 🔥 Thermostats (target temperature, mode, operating state) and air conditioners (power, mode, target temperature)
- 🌀 Fans (speed, On/Off, swing, direction)
- 🪟 Roller shutters and curtains
- 🔘 Buttons (single, double and long press)
- 🔋 Battery level and low battery warning
- 🚨 The alarm of each house (armed, partially armed, disarmed)

The features of a device that HomeKit does not know are ignored, the rest of the device is exposed. A thermostat that also has a temperature sensor shows the temperature in the same HomeKit accessory.

We regularly add support for new device types based on community feedback. Feel free to suggest yours on the [Gladys forum](https://community.gladysassistant.com/)!

## Adding New Devices After Initial Pairing

If you add a new device in Gladys after you’ve already linked to HomeKit:

- If the device is **compatible**, it will be automatically added to HomeKit in a **default room**. You can then move it to the correct room manually.
- If the new device **doesn’t appear**, try restarting the HomeKit integration by clicking the `Reload` button, then wait a few seconds for the bridge to reload.

## Choose which devices are exposed

By default, Gladys exposes every compatible device. To choose which ones appear in the Home app, select "Only expose the selected devices" on the HomeKit page, pick the devices in the list, then click "Save the exposed devices". The alarm of each house is in the same list, labeled "Alarm". The HomeKit bridge restarts automatically and your pairing is kept.

Select "Expose all compatible devices" to go back to the default behavior.

## The Home app does not find Gladys

If the Home app has trouble finding the Gladys bridge, your local network may struggle with the way it is announced (mDNS). On the HomeKit page, change the mDNS advertiser: the choices are `avahi`, `bonjour-hap` (the default), `ciao` and `resolved`. Click "Save", wait a few seconds for the HomeKit service to restart, then add Gladys to the Home app again.

## Reset the bridge

If the problem remains, click "Reset" on the HomeKit page. Gladys resets the bridge: you must **remove the Gladys bridge from the Home app and add it again** by scanning the QR code.

🛠️ Need help? Join us on the [Gladys community forum](https://community.gladysassistant.com/), we’re here to support you!
