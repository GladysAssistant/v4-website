---
title: "Gladys Assistant 5.3.7: enlarge your charts, and scenes that know which device triggered them"
description: "Gladys 5.3.7 opens a dashboard chart in a large view with its axes, a table of min / average / max and a zoom, and passes the device that triggered a scene to its actions. The AI chat now shows when Gladys is thinking, and the deprecated built-in integrations push you to their replacement before they are removed in early 2027."
authors: cicoub13
image: /img/presentation/gladys-assistant-5-3-7-en.jpg
slug: gladys-5-3-7-enlarge-charts-scene-trigger-device
---

Hey everyone!

New version of Gladys today, 5.3.7 🎉

Two features asked for a long time on the forum land in this release: **a dashboard chart now opens in a large view, to read it closely**, and **a scene now knows which device triggered it**.

The AI chat also **shows when Gladys is thinking**, and the deprecated built-in integrations now firmly push you to their replacement, before they are removed in early 2027.

![An enlarged chart, the trigger variables in a scene, and Gladys thinking in the chat, on a phone](../static/img/articles/gladys-assistant-5-3-7/00-hero-en.webp)

{/* truncate */}

## Dashboard: enlarge a chart

A chart on a dashboard is made for a glance: a few centimetres wide, often without axes. Chart widgets now have an **Enlarge the chart** button, which opens the same chart in a large view over the dashboard.

- **The same period as the widget**: change it in the large view, and the widget keeps it once closed. Opening it costs no new request.
- **The axes are always drawn**, and the chart takes all the height left.
- **The table of the series is the legend**: min, average, max and last value over what is on screen. A click on a row shows or hides its series.
- **Zoom in**: drag a selection with the mouse, or pinch with two fingers on a phone. The table and the vertical axis follow the zoomed range, and a button resets it.
- On a phone, the view opens as a sheet from the bottom of the screen, and closes with a swipe down or the "back" button.

![The enlarged chart on a computer, with its axes and the min / average / max table of its two series](../static/img/articles/gladys-assistant-5-3-7/01-chart-desktop-en.webp)

Thanks to the community member who [asked for it on the forum](https://community.gladysassistant.com/t/etre-capable-de-zoomer-sur-la-vue-graphique-du-dashboard-pour-lafficher-en-grand/7033)!

## Scenes: know which device triggered the scene

To know which door had just opened, you needed one scene per door. A scene started by a **device state change** trigger now passes four variables to its actions:

| Variable | What it holds |
|---|---|
| Trigger device name | the name of the device whose feature changed |
| Trigger feature name | the name of that feature |
| Trigger new value | the value that triggered the scene |
| Trigger previous value | the value just before |

Press `{{` in a message, an SMS, an HTTP request, an MQTT message, an "Ask AI" action, a formula… and pick them in the list. One scene watching all your doors now sends "Garage door was just opened" 🎯

![The trigger variables offered in the message of a scene](../static/img/articles/gladys-assistant-5-3-7/02-scene-variables-en.webp)

The help texts of the scene editor now say it too: a variable comes from a box placed before the action, **or from the trigger of the scene**. Thanks to the community member who [asked for it on the forum](https://community.gladysassistant.com/t/avoir-la-possibilite-de-recuperer-qui-a-declencher-la-scene/8534)!

## AI chat: see that Gladys is thinking

When you asked the AI something, only a small grey "Typing..." line showed that a request was running, and it disappeared as soon as the AI used a tool, while it was still working. Now, as long as Gladys works on the answer:

- **An aura** in the colors of Gladys turns around its avatar.
- **A short phrase** changes every few seconds: "Thinking…", "Connecting the dots…", "Warming up my neurons…"
- **The waiting time** shows after 3 seconds, so a long answer (several tools, a scene to create) never looks like a frozen chat.
- **Leaving the chat and coming back** while Gladys works keeps the indicator.

![Gladys thinking in the chat, with its aura, its phrase and the waiting time](../static/img/articles/gladys-assistant-5-3-7/03-chat-thinking-en.webp)

Answers also show up sooner: the small random delay that imitated typing is gone. With "reduce motion" turned on in your system, nothing moves, and screen readers announce "Gladys is thinking" once.

## Deprecated integrations: time to migrate

19 built-in integrations (Tuya, Philips Hue, TP-Link, eWeLink, Tasmota, Broadlink, Netatmo, Sonos, Z-Wave JS UI, Nuki, MELCloud, Google Cast, Telegram, OpenWeather…) are replaced by external integrations maintained by the community. They **will be removed from Gladys in early 2027**.

- **A red banner** on these integrations says so, with an **Install the new integration** button and a link to its documentation.
- **Adding new devices is closed** on the 13 deprecated device integrations: the discovery tabs now explain why and point to the new integration. Your existing devices keep working, and can still be edited.
- **Once the new integration is installed** and your devices are added to it, click **Migrate** on each old device and check how its features are paired: a paired feature keeps its history, scenes and dashboards, but a feature left unpaired loses its history and its scenes must be edited. Some features are paired by hand: follow the migration guide in the documentation of the new integration.
- **Xiaomi** has no external replacement: its page points to Zigbee2MQTT and Matter.

![The red banner and the closed discovery tab of the deprecated Tuya integration](../static/img/articles/gladys-assistant-5-3-7/04-deprecated-en.webp)

If a device is not supported by the new integration, now is the right time to tell its author, while the built-in integration still works 🙏

## And also

- **Weather widget**: its animated icons made the browser redraw the page without pause, up to more than a full CPU core while the dashboard was on screen. The icons are now static: same drawings, no animation. Thanks to the community member who [measured it](https://github.com/GladysAssistant/Gladys/issues/3461)!
- **Scene editor**: when an action stopped the scene (a formula that fails, for example), its step stayed highlighted in blue. Fixed, thanks to the community member who [reported it](https://github.com/GladysAssistant/Gladys/issues/3456)!
- **Gladys Plus**: a restored backup now rebuilds the history database straight from its data, which is more reliable. The sign-up and recovery pages no longer send you to the support email, since everything can now be done on your own, and their error messages are clearer.
- **Zigbee2MQTT** moves to 2.14.4 (new devices, many device fixes). Zigbee2MQTT restarts once after the update, and your network and devices are kept.
- **"Announce…" in the devices widget**: on a touch screen, the focus goes back to the button when the sheet closes, and the API refuses a text read out loud on a feature that cannot speak.
- **Houses settings**: what you typed in the search could be erased while the list was loading. Fixed.
- **Security**: dependencies updated (`cross-spawn`, `ws`, `dompurify`).

That's 21 pull requests since version 5.3.6.

## Thanks to the contributors

A big thank you to [@Pierre-Gilles](https://github.com/Pierre-Gilles) for the enlarged charts, the trigger variables, the AI indicator, the deprecated integrations and most of the fixes, to [@smuteau](https://github.com/smuteau) for the "Announce…" fixes, and to [@cicoub13](https://github.com/cicoub13) for the Zigbee2MQTT update. And thanks to everyone who reported bugs and ideas on the forum and on GitHub!

See you on [the forum](https://community.gladysassistant.com/) if you want to talk about this release :)

## How to update?

As always, Gladys updates automatically within 24 hours if you use Watchtower, otherwise you can do it in one click from the settings.

The [full CHANGELOG of 5.3.7](https://github.com/GladysAssistant/Gladys/releases/tag/v5.3.7) is on GitHub.
