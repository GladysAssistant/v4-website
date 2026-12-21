---
title: "Gladys Assistant 5.3.8: Matter devices with readable names, and scenes that say what they check"
description: "Gladys 5.3.8 gives Matter devices readable names, a sheet per device with its network, its controllers and its devices, and an unavailable state when a device goes offline. In the mobile scene editor, an If / Then / Else block now says what its conditions check, and energy tariff tiers are shown in your language."
authors: cicoub13
image: /img/presentation/gladys-assistant-5-3-8-en.jpg
slug: gladys-5-3-8-matter-nodes-scene-conditions
---

Hey everyone!

New version of Gladys today, 5.3.8 🎉

The big piece of this release is **Matter**: devices now get **readable names** when you pair them, each Matter device has **its own sheet** (network, signal, controllers, devices), and Gladys finally shows when a device is **unavailable**.

In the mobile scene editor, an **If / Then / Else block now says what its conditions check**, and the electricity price shows **the tariff tiers in your language**. And a good batch of small visual fixes on phones.

![The sheet of a Matter bridge, an If / Then / Else block that reads its conditions, and the electricity price on a red Tempo day, on a phone](../static/img/articles/gladys-assistant-5-3-8/00-hero-en.webp)

{/* truncate */}

## Matter: readable names, a sheet per device, and an unavailable state

### Readable names

Until now, a freshly paired Matter device was called something like `OnOff - 1`. Gladys now suggests a name built from the product and the role of each part, in your language: "Living room plug – Outlet 2", "Office sensor – Humidity", or just "Hall lamp" when the product holds a single device. A device behind a bridge is named after its own label.

**Update** and **Update existing device** also keep the names of the features already in Gladys, instead of overwriting them. Existing devices are never renamed.

### Your Matter devices, as you know them

The **Settings** tab of Matter now lists the paired devices (the "nodes") as rows: their network, name, brand and product, firmware, the number of Gladys devices they hold, and whether they are connected or offline.

![The Matter nodes in the settings: a power strip and a sensor on Thread, a Hue bridge on Ethernet, and an offline Wi-Fi plug](../static/img/articles/gladys-assistant-5-3-8/01-matter-nodes-en.webp)

A click on a row opens its sheet:

- **Status and last contact**, refreshed while the sheet is open.
- **The appliance**: brand, product, firmware, hardware version, serial number.
- **The network**: Wi-Fi, Thread or Ethernet, signal quality, Thread role and channel, power source, IP addresses.
- **The controllers with access**: Gladys, and the other apps the device is shared with (Apple Home, Google Home…).
- **Its devices**, with their availability, and for a bridge, **the devices behind it**, reachable or not.

Three actions sit at the bottom of the sheet: **Identify** (the device blinks or beeps for 15 seconds, handy to find which plug is which), **Share with another app** (a 15-minute pairing window, with a QR code and a manual code to add the device to Apple Home, Google Home, Alexa or SmartThings, while Gladys keeps controlling it), and **Remove this node**.

The endpoint and cluster tree, and the JSON export, are still there for the curious: behind an **Expert mode** switch.

![The sheet of a Thread power strip with its signal, Thread role and controllers, and the sheet of a bridge with a device it cannot reach](../static/img/articles/gladys-assistant-5-3-8/02-matter-sheet-en.webp)

### Unavailable devices

Gladys now watches every Matter device. When one goes offline, or when a bridge reports that it cannot reach one of its devices, the device shows **Unavailable** with the reason, live, in the Matter pages. A command sent to it is refused at once, with an error message, instead of waiting for nothing.

A short reconnection does not make a device blink: Gladys waits 30 seconds before calling it unavailable. And the last contact survives a restart of Gladys. The dashboard does not show this state yet.

Also on Matter: a battery light sensor that does not know its value yet no longer reports **1 lux**, a "pitch dark" that could start your darkness scenes for nothing.

## Scenes: an If / Then / Else block says what it checks

In the mobile scene editor, the header of an **If / Then / Else** block (or an **As long as… repeat…** loop) only listed the type of its conditions: "Time condition", "Condition on variables"… You had to open the block to know what it actually checks.

The header now reads its conditions, one line per condition: the first one stands alone, and the next ones start with the **AND** of the block:

- `Between 06:30 and 22:30 · Mon → Fri`
- `AND Living room sensor (Temperature) < 19 °C`
- `AND If the house is not empty · Home`

![A scene with an If / Then / Else block whose header reads its three conditions, in the mobile editor](../static/img/articles/gladys-assistant-5-3-8/03-scene-conditions-en.webp)

The summaries are clearer everywhere, on a computer too: a time condition reads `Between 06:00 and 20:00`, `After 06:00` or `Before 20:00`, days are short (`Mon → Fri`, `Sat, Sun`, `Every day`), a condition on variables with several rows reads `… OR +1` (its rows are combined with an OR), and a time planning condition says whether it checks inside or outside the ranges.

Two scene fixes come with it:

- **Toggle a light**: a light that never reported its state (a bulb paired while offline, an MQTT light without its first message) stayed off when toggled. It now turns on, like a switch already did.
- **"For N minutes" triggers**: when the device was deleted or paired again during the wait, the trigger could stay stuck until Gladys restarted. It now starts again normally.

## Energy: tariff tiers in your language

The **Electricity price** widget showed the tariff tier as stored in the contract, in English: `red off-peak` for a French user on a Tempo contract. The tiers of the template contracts are now shown in your language: **Red peak**, **Rouge HC**, **Rot HT**, **Azul valle**… in the badge of the widget, next to the next price, and in the preview of the contract wizard.

![The Energy dashboard, with the electricity price on a red Tempo day and its tariff tier](../static/img/articles/gladys-assistant-5-3-8/04-energy-price-en.webp)

Only the display changes: your contracts, scenes and API keep the same values. A label you renamed yourself is shown as you wrote it. Thanks to the community member who [asked for it on the forum](https://community.gladysassistant.com/t/libelles-des-tarifs-dans-la-langue-de-l-utilisateur-bleu-hc-plutot-que-blue-off-peak/11564)!

**EDF Tempo**: tomorrow's colour now reaches the Tempo calendar as soon as it is announced. Until now it only arrived the next day: the evening before, the widget showed the blue off-peak price as the next price, and from 06:00 to the announcement the current price was wrong, so a scene waiting for the red peak price started around 11:30 instead of 06:00. The costs were right in the end, but not the price shown in the meantime. See the [energy monitoring documentation](/docs/integrations/energy-monitoring) to set up your contract.

## Small visual fixes on phones

A batch of small visual issues reported on the forum is fixed:

- **Activity**: the date field was an empty pill on iPhone. It now has a calendar icon and a "Date" label.
- **Devices**: the filters line up again when they wrap, and the search and sort icons are visible in light mode. The first and last tiles of the list are rounded like the others.
- **Integrations**: the sort control is a pill, like everywhere else.
- **Dashboard**: a devices widget without a name has the same space above and below its rows.
- **Chips rows** (activity filters, settings menu, tabs of an integration): the chips no longer jump when an arrow appears or disappears while scrolling.

![The activity page with its date field, and the devices page with its aligned filters, on a phone](../static/img/articles/gladys-assistant-5-3-8/05-visual-fixes-en.webp)

Thanks to the community member who [listed them on the forum](https://community.gladysassistant.com/t/petites-corrections-graphiques/11773)!

The **gauges of the widgets of external integrations** are fixed too: the value is now centered in the arc, and a long value (`1 250 W`) shrinks to fit inside instead of running over it. Thanks to the community member who [asked for it](https://community.gladysassistant.com/t/demande-amelioration-des-jauges-des-integrations-externes/11740)!

## And also

- **Device search**: it now ignores accents. `eclairage` finds "Éclairage salon", `coeur` finds "Cœur de maison" and `strasse` finds "Straße". This works in the Devices tab of every integration, on the Devices page, in the live history and in the scene search.
- **Gladys Plus**: the **Clock** card of **Settings → System** always showed an error through Gladys Plus, while it worked locally. Fixed, thanks to the community member who [reported it](https://community.gladysassistant.com/t/erreur-horaire-sur-un-capteur-sonoff/11698)!
- **Gladys Plus**: the Users page, the invitation and the pricing now say it clearly: **one subscription per home**, and the accounts of your household are included at no extra cost. A family member must create their account from the link in the invitation email: signing up on the website creates a separate account, with its own subscription.
- **External integrations**: a password inside a URL (the `rtsp://user:password@…` stream of a camera, for example) is hidden in the technical parameters of the device: `rtsp://admin:••••••@192.168.1.10:554/…`. The stored value does not change.
- **External integrations**: a widget card now reloads its content when the live connection comes back (a computer or tablet waking up, a network drop), instead of staying stale for up to an hour.
- **Bluetooth**: a small fix in how values are encoded, with no visible change today.

That's 17 pull requests since version 5.3.7.

## Thanks to the contributors

A big thank you to [@bertrandda](https://github.com/bertrandda) for the whole Matter work (names, sheets, unavailable state), to [@Pierre-Gilles](https://github.com/Pierre-Gilles) for the scene block headers and the Gladys Plus fixes, to [@smuteau](https://github.com/smuteau) for the tariff tiers, EDF Tempo, the accent-insensitive search and the external integration fixes, to [@huangkongsheng](https://github.com/huangkongsheng) for the scene, Matter and Bluetooth fixes, and to [@cicoub13](https://github.com/cicoub13) for the gauges and the small visual fixes. And thanks to everyone who reported bugs and ideas on the forum and on GitHub!

See you on [the forum](https://community.gladysassistant.com/) if you want to talk about this release :)

## How to update?

As always, Gladys updates automatically within 24 hours if you use Watchtower, otherwise you can do it in one click from the settings.

The [full CHANGELOG of 5.3.8](https://github.com/GladysAssistant/Gladys/releases/tag/v5.3.8) is on GitHub.
