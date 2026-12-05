---
id: link
title: "Link widget"
description: "Add a link widget to your Gladys Assistant dashboard to open Zigbee2MQTT, Tasmota, your router, your NAS or a camera interface in one click, with a title and an icon."
sidebar_label: Link
---

The "Link" widget is a button on your dashboard that opens a web address in a new tab: the interface of Zigbee2MQTT, of a Tasmota plug, of your router, of your NAS, of a camera...

![The link widget on the dashboard](../../static/img/articles/gladys-4-78-ai-weekly-home-report/03.jpg)

It shows an icon, the title, and a small arrow telling that the link opens outside of Gladys. Without a title, the address itself is displayed. The widget is available since Gladys 4.78.

## Configuration

Go to the dashboard, and click "Edit". Then add a "Link" widget (see [the dashboard](/docs/dashboard/intro) for the general editing flow).

![The configuration of the link widget](../../static/img/articles/gladys-4-78-ai-weekly-home-report/02.png)

The editor offers:

| Option | What it does |
| --- | --- |
| "Title" | The text of the widget ("E.g. Tasmota - Living room plug"). Empty: the address is displayed instead. |
| "URL" | The address to open ("http://192.168.1.50"). |
| "Icon" | One of eight icons: "Link" (the default), "Website", "Server", "Storage (NAS)", "Wi-Fi network", "Web interface", "Connected device" or "Home". |

Click "Save" when you are done.

## Limits

- Without an address, the widget shows "No URL configured.".
- The link opens in a new tab of your browser, which must be able to reach the address. An address of your local network (`192.168.x.x`) opens from your home network, but not from outside if you do not use a VPN, even when you use Gladys through Gladys Plus.
- The widget does not check that the address answers.
