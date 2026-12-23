---
id: matter
title: Integrate Matter Devices in Gladys Assistant
description: "Integrate Matter devices into Gladys Assistant: control lights, plugs, shutters, thermostats and sensors from different manufacturers."
sidebar_label: Matter
---

The Matter protocol is a small revolution in the world of smart homes: it finally allows unified communication between smart devices from different manufacturers.

:::tip[Controller, border router, bridge?]
Not sure what you need for Matter and Thread devices? Read [Do you need a Matter hub?](/matter-hub/)
:::

Gladys Assistant is compatible with Matter, so you can integrate Matter devices into your setup. Gladys acts as your **Matter controller**, running on your own machine: for a Matter device on Wi-Fi or Ethernet, you do not need to buy a hub at all. Thread devices are the exception, and are covered below. If you are wondering which box you need, read our guide on [which Matter hub to choose](/matter-hub/).

Want the opposite, and control your Gladys devices from Apple Home, Google Home or Alexa? Use the [Matter Bridge](/docs/integrations/matter-bridge/) integration.

## Compatibility

Gladys supports the following features:

- **On/Off**: plugs, lights, switches, etc.
- **Lights**: brightness and color control.
- **Roller shutters / curtains**: open, close, pause + position control.
- **Thermostats**: temperature reading and target temperature setting.
- **Air conditioners**: target temperature and mode.
- **Fans**: on/off, speed, swing, wind and airflow direction.
- **Door locks**: lock, unlock and state.
- **Robot vacuums**: state, dock, run mode and clean mode.
- **Buttons and switches**: button presses.
- **Contact, leak and rain sensors**
- **Motion sensors**
- **Light sensors**
- **Temperature sensors**
- **Humidity sensors**
- **Air quality sensors**: PM2.5, PM10, carbon dioxide (CO2), nitrogen dioxide (NO2), volatile organic compounds (VOC) and formaldehyde.
- **HEPA filters**: remaining filter life.
- **Energy**: power, voltage, current and cumulated energy consumption.
- **Battery**: battery level.

If you have a device that is not yet supported, feel free to share it on the [forum](https://community.gladysassistant.com/), and we’ll work on adding support.

## Matter vs Thread

Matter is an **application protocol**, meaning it defines how devices communicate in terms of exchanged messages: what kinds of commands are possible (e.g., turning on a light, getting the temperature), in what format those messages are sent, and how devices handle their state, pairing, or security.

In short, Matter focuses on the “what” and the “how” of smart device interactions.

Thread, on the other hand, is a **low-level mesh network protocol**, designed for communication between low-power wireless devices. It acts as an alternative to Zigbee or Wi-Fi, but unlike them, it is based on IP standards (IPv6), making it natively Internet-compatible.

Thread handles the “how it travels” part, that is, transporting messages over a reliable, fast, and secure wireless network.

Some Matter devices use Thread as their network protocol, but not all! Matter devices can also use Wi-Fi, Ethernet, or even Bluetooth.

### If your device is already on your network

If your device is Matter-compatible and uses Wi-Fi or Ethernet, it's already on your network and can be used directly in Gladys!

This is the case for all Matter bridges offered by manufacturers like Philips Hue, IKEA via their DIRIGERA hub, etc.

It's also true for all Wi-Fi devices like smart plugs or bulbs directly connected to Wi-Fi.

### If your device isn't Matter-compatible

You don't need Matter to use a device in Gladys. If your device or service has no native integration, look at the [external integrations catalog](/docs/integrations/?origin=community): community integrations you install in one click, without any command line or configuration file.

And if the one you need doesn't exist yet, you can create it: see the [external integrations developer guide](/docs/dev/external-integrations/).

### If your device uses Thread only

If your device uses Thread, you need to connect it to a Thread router before using it in Gladys.

A Thread router (or “Thread Border Router”) bridges your Thread devices to your home network. **Gladys is not a Thread Border Router**: it is a Matter controller, so a Thread device needs one on your network.

Many commercial devices are Thread routers:

- [Apple TV 4K Ethernet 128 GB](https://www.amazon.com/s?k=Apple%20TV%204K%20Ethernet%20128GB)
- [Apple HomePod](https://www.amazon.com/s?k=Apple%20HomePod)
- Google Home Speaker (2026)
- Google Nest Hub Max
- [Google Nest Hub (2nd generation)](https://www.amazon.com/s?k=Google%20Nest%20Hub%202nd%20generation)
- [Google Nest Wi-Fi Pro](https://www.amazon.com/s?k=Google%20Nest%20Wifi%20Pro)
- [Google TV Streamer 4K](https://www.amazon.com/s?k=Google%20TV%20Streamer%204K)
- [Amazon Echo (4th generation)](https://www.amazon.com/s?k=Amazon%20Echo%204th%20generation)
- [Amazon Echo Dot Max](https://www.amazon.com/s?k=Amazon%20Echo%20Dot%20Max)
- [Amazon Echo Hub](https://www.amazon.com/s?k=Amazon%20Echo%20Hub)
- [Amazon Echo Studio](https://www.amazon.com/s?k=Amazon%20Echo%20Studio)
- [Amazon Echo Show 8](https://www.amazon.com/s?k=Amazon%20Echo%20Show%208%203rd%20generation) (3rd generation), 10 (3rd generation), 11, 15 (2nd generation), 16 and 21. Older Echo Show models and the Echo Show 5 are not Thread routers
- Recent [Amazon eero routers](https://www.amazon.com/s?k=Amazon%20eero%206) (eero 6 and later, eero Pro, eero Beacon)

You can also set up your own Thread router using a USB Thread dongle and OpenThread.

:::warning
A Thread Border Router on its own is not enough to add a Matter over Thread device to Gladys today. Pairing such a device goes through Bluetooth, which Gladys does not handle yet, so the initial pairing has to be done with a **full Matter controller**: an Apple TV, a Matter compatible Amazon Echo or a Google Nest device. Once the device is paired there, ask that controller for a new pairing code and add the device to Gladys, which then controls it locally.

This also means a Thread dongle flashed with OpenThread, or the Thread radio of a multiprotocol coordinator such as the SMLIGHT SLZB-MR1 or the SONOFF Dongle Max, routes Thread traffic but does not replace that controller.

This may change in the future if Bluetooth pairing is added to Gladys.
:::

## Configuration in Gladys Assistant

Go to the "Integrations" tab, then "Matter".

First, enable Matter in the settings:

![Enable Matter in Gladys settings](../../static/img/docs/en/configuration/matter/enable-matter-settings.png)

:::note
Matter works with IPv6, so IPv6 must be enabled on your router and your machine.
Gladys lists the interfaces available on your machine. If no interface is found, it will display an error message.
:::

Then, go to the "Add a device" tab to pair a new Matter device:

![Add a Matter device](../../static/img/docs/en/configuration/matter/add-matter-device.png)

To add a Matter device, you will need an 11-digit pairing code.

:::note
If your device is already connected to another Matter controller, you will need a pairing code provided by that controller, not the device’s original code. **Example:** I have an Eve smart plug connected to my Apple TV 4K Ethernet. The pairing code is available in the “Home” app on iOS.
:::

Once the device is paired, go to the "Devices" tab to add it to Gladys.

In this tab, you’ll see all paired Matter devices and those already added to Gladys:

![Save the Matter device in Gladys](../../static/img/docs/en/configuration/matter/save-matter-device-to-gladys.png)

Once added, you can use the device on your dashboard and in scenes.

## Back up and restore the controller

The data of the Matter controller (the keys that let Gladys control your paired devices) is stored in a `matter` folder next to the Gladys database. If you lose it, you would have to pair all your devices again.

To avoid this, Gladys backs up the controller **every day at 4:00 AM**: it briefly stops the Matter integration, compresses the folder, stores the backup in the Gladys database, then restarts the integration. As the backup is in the database, it is included in your [Gladys backups](/docs/using-gladys/backups/).

When Gladys starts the Matter integration and finds the `matter` folder empty but a backup in its database, it restores the controller automatically. After restoring Gladys on a new machine, your Matter devices are back without being paired again.

## Example: Control your air conditioner from the dashboard

On the dashboard, you can now add a “Devices” widget and select your Matter air conditioner:

![Add a Matter air conditioner to the dashboard](../../static/img/docs/en/configuration/matter/add-ac-to-dashboard.png)

After saving the dashboard, you can control this AC:

![Control your Matter air conditioner in Gladys](../../static/img/docs/en/configuration/matter/control-ac-dashboard.png)
