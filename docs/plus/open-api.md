---
id: open-api
title: Open API
description: "Use the Gladys Plus Open API to send data to your smart home from outside your network: location, sensor values and events, with a secure API key."
sidebar_label: Open API
---

We provide an Open API in Gladys that lets our user send data from outside their network.

Let's imagine I want to send data from my phone: my location, an event when I come home, my battery, an event when my phone is near a NFC tag, an event when I enter a zone, anything is possible with the Open API.

## Prerequisites

You need to be a paid Gladys Plus user to use the Open API. It is included in both the Lite and Plus plans, see [Lite and Plus plans](/docs/plus/plans).

You can subscribe [here](/plus).

## Generate a new API Key

First, you need to create a new API key in Gladys Plus.

In Gladys Plus, open **Settings** > **Open API**, or go directly to [https://plus.gladysassistant.com/dashboard/settings/gateway-open-api](https://plus.gladysassistant.com/dashboard/settings/gateway-open-api).

Type a name for the device that will use your API key.

![Generate open api key](../../static/img/docs/en/plus/open-api/create-open-api-key.png)

Click on "Generate", then copy-paste the API key and save it somewhere: it'll never be displayed again.

## Send a new sensor value

Now, let's send a new sensor value.

Tutorial scenario: 

Let's assume you want to send an event when your phone is home, and send another event when your phone has left home.

### Let's create a device in Gladys

You can use the "MQTT" integration to create devices, even if you don't use the MQTT integration.

Let's create a device for your phone:

![Create device Gladys Assistant](../../static/img/docs/en/plus/open-api/create-device.png)

**Note:** Say that your phone is a motion sensor, because it's a great binary device for this use case. It doesn't really matter here, you'll see how we'll use this here :)

You can keep the feature "external_id" for later, we'll need it in the API.

### Send an API request

Now, let's try to send an API request to the Open API to say "my phone is home".

We'll send:

```
POST https://api.gladysgateway.com/v1/api/device/state/YOUR_OPEN_API_KEY

Body:
{
	"device_feature_external_id": "mqtt:my-phone-presence",
	"state": 1
}
```

You can try the API using [Insomnia](https://insomnia.rest/).

If you want to say the opposite (my phone left home), you can send:

```
POST https://api.gladysgateway.com/v1/api/device/state/YOUR_OPEN_API_KEY

Body:
{
	"device_feature_external_id": "mqtt:my-phone-presence",
	"state": 0
}
```

### Create a scene in Gladys to put your user as "at home"/"left home"

You can create 2 scenes in Gladys to set your user as "left home" or "at home" when your phone is near home:

![Back at home scene](../../static/img/docs/en/plus/open-api/back-at-home.png)

![Left home scene](../../static/img/docs/en/plus/open-api/left-home.png)

## Use Tasker or iOS Shortcuts to trigger this API

On Android you can use the Amazing [Tasker](https://play.google.com/store/apps/details?id=net.dinglisch.android.taskerm&hl=fr&gl=US) to send an API request when you enter/leave your house (based on anything: GPS location, NFC trigger, Wi-Fi detection, or anything in your imagination)

On iOS, you can use Shortcuts.

Example with iOS:

### First step, install Shortcuts and create a new shortcut

You need to install the "Shortcuts" app on the app store. It's made by Apple and it's free to use.

Then, create a new shortcut, and add a new web action:

![iOS Shortcut Gladys Plus Open API](../../static/img/docs/en/plus/open-api/1.jpg)

Copy the URL of the Gateway, and add the JSON body.

- The "device_feature_external_id" attribute should be a text field
- The "state' attribute should be a number field

![iOS Shortcut Gladys Plus Open API](../../static/img/docs/en/plus/open-api/2.jpg)

You can create another shortcut for the "left home" event by duplicating the previous one, and changing 1 by 0.

![iOS Shortcut Gladys Plus Open API](../../static/img/docs/en/plus/open-api/3.jpg)

Now, we can create an automation to make this shortcut run automatically when you arrive at home:

![iOS Shortcut Gladys Plus Open API](../../static/img/docs/en/plus/open-api/4.jpg)

You can do the same for when you leave home.

You can also add the shortcut to your home screen if you want to trigger it manually:

![iOS Shortcut Gladys Plus Open API](../../static/img/docs/en/plus/open-api/5.jpg)

## Send phone location using Owntracks

It's also possible to send your phone location to Gladys using the Open API and Owntracks:

[Read the tutorial in the documentation](/docs/integrations/owntracks)

## Other routes

The same API key opens a few other routes. Replace `YOUR_OPEN_API_KEY` with your key.

| Route | Use |
| --- | --- |
| `POST /v1/api/device/state/YOUR_OPEN_API_KEY` | Send a sensor value, described above. |
| `POST /v1/api/owntracks/YOUR_OPEN_API_KEY` | Receive the locations sent by the OwnTracks app. See the [OwnTracks tutorial](/docs/integrations/owntracks). |
| `POST`, `GET` or `DELETE /v1/api/mcp/YOUR_OPEN_API_KEY` | The address of the MCP server, used by AI agents. See the [MCP documentation](/docs/integrations/mcp). |
| `POST` or `GET /v1/api/external-integration/YOUR_OPEN_API_KEY/SELECTOR/WEBHOOK_KEY` | Incoming webhooks of an [external integration](/docs/dev/external-integrations): a third-party service calls this URL, and Gladys relays the request to the integration. |

You normally don't build the webhook URLs yourself: Gladys shows them in the integration that uses them. For a webhook, the instance answers the call: if your Gladys is offline or does not answer in time, Gladys Plus replies with an empty 200.
