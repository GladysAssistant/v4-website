---
id: thermostat
title: "Thermostat: weekly heating schedules in Gladys Assistant"
description: "Turn a temperature sensor and a relay into a programmable thermostat, or put your Netatmo, Zigbee or Matter thermostat on a weekly schedule, locally with Gladys Assistant."
sidebar_label: Thermostat
keywords:
  - home automation thermostat
  - programmable thermostat
  - weekly heating schedule
  - virtual thermostat
  - netatmo schedule
  - zigbee thermostat schedule
---

The "Thermostat" integration does two things, available since Gladys Assistant 5.2:

- **Gladys becomes the thermostat.** A [temperature sensor](https://www.amazon.com/s?k=Aqara%20temperature%20humidity%20sensor) and a switch (a relay, a smart plug, a boiler contact) are enough to make a regulated heating zone: Gladys reads the temperature and turns the heater on and off to reach the setpoint.
- **Gladys programmes the thermostats you already have.** A [Netatmo](https://www.amazon.com/s?k=Netatmo%20Smart%20Thermostat), a [Zigbee radiator valve](https://www.amazon.com/s?k=Sonoff%20TRVZB), a Matter or MQTT thermostat regulates itself perfectly well: Gladys writes its setpoint according to a weekly schedule, right next to the rest of your home.

In both cases you get the same thing: presets (Frost protection, Away, Eco, Night, Comfort), weekly schedules per house, a dashboard widget, and features that scenes, the AI and the voice assistants can read and write.

Everything runs locally, without any cloud.

## Create a thermostat

Go to `Integrations / Thermostat`, "My Thermostats" tab, and click "New".

![The thermostats of the house, with their schedule and their setpoint](../../static/img/docs/en/configuration/thermostat/thermostat-list.webp)

Give the thermostat a name and a room, then choose its **type**: a virtual thermostat, a real thermostat, or a pilot-wire heater. The device lists of the form only offer the devices of the thermostat's room: the "Show the devices of every room" switch widens them, handy for a living room open onto the kitchen.

### Virtual thermostat (Gladys regulates)

Gladys acts as the thermostat. You need:

- a **temperature sensor**, the one that measures the room temperature. A sensor reporting another unit than the thermostat (°F and °C) is converted automatically;
- an **actuator**: a **switch** (the relay, the plug or the boiler contact that turns the heater on and off) or, for a French electric radiator, a **pilot wire** (see below);
- optionally a **humidity sensor**, displayed in the widget;
- optionally one or several **window opening sensors** ("Add an opening sensor"): when any of them stays open longer than the "Delay before cutting off", the heating is cut, and it comes back when all are closed. The delay is 60 seconds by default, so that opening a door to come in and closing it behind you cuts nothing. Set it to 0 to cut at once, up to 3600 seconds (one hour).

In "Fine tuning", choose how Gladys regulates:

- **Hysteresis** (default): the heating turns on below the setpoint minus the start threshold, and turns off above the setpoint plus the stop threshold. With a setpoint of 21 °C and thresholds of 0.5 °C, it turns on below 20.5 °C and off above 21.5 °C.
- **TPI** (Time Proportional Integral): over a fixed cycle (30 minutes by default), the heating stays on for a share of the cycle proportional to the gap with the setpoint. The further the room is from the setpoint, the longer it heats. It avoids the overshoots of a heater with a lot of inertia.

![The form of a virtual thermostat: sensor, switch, regulation and presets](../../static/img/docs/en/configuration/thermostat/thermostat-edit-virtual.webp)

### Real thermostat (the appliance regulates itself)

Your thermostat already regulates: Gladys only writes the setpoint of its schedule, and displays the state of the device. You choose:

- the **setpoint of the real thermostat**: the feature Gladys writes the target temperature on. Some devices expose several (heating / cooling, occupied / unoccupied): pick the one that actually drives your heating;
- the **heating state** (optional), to show in the widget whether the device is heating. An operating state or a boiler contact both work;
- the **operating mode** (optional), if the thermostat has one: Gladys switches it to Off when the thermostat is stopped, and back on when a setpoint takes over again;
- the **power** (optional), for an air conditioner or a heat pump: the switch that turns the device on and off. The mode of an air conditioner has no Off, so Gladys stops it through its power, when the thermostat is stopped, when a window opens or when an Off slot applies, and turns it back on as soon as a setpoint takes over again. When you pick the setpoint of an air conditioner, its mode and power are filled in for you, and the form warns you if the power is missing.

![The form of a real thermostat: the setpoint, the heating state and the mode of the device it drives](../../static/img/docs/en/configuration/thermostat/thermostat-edit-external.webp)

:::warning
Turn the manufacturer's programme off on the device (the Netatmo or Tado app...) before driving it from Gladys. Otherwise the programme of the device and the one of Gladys take turns writing the setpoint, and the thermostat follows whoever wrote last.
:::

If you change the setpoint directly on the device (its dial, its app), Gladys sees it and treats it as a manual change: it doesn't overwrite it a minute later.

### Pilot-wire heater (the heater regulates itself) {/* #pilot-wire-heater */}

A French electric heater with a pilot wire keeps its own thermostat and takes an **order** (comfort, eco, frost protection, off...) rather than a temperature. See [the pilot wire page](/docs/integrations/pilot-wire) to choose and pair the module. For this type, you pick:

- the **pilot wire** of the module, the actuator Gladys sends the orders to;
- optionally a **room sensor**, only displayed in the widget.

The presets table then has an **"Order sent"** column instead of the setpoints: each preset sends the order you choose. By default Frost protection and Away send frost protection, Eco and Night send eco, and Comfort sends comfort (the comfort -1 and comfort -2 orders are offered too, if the module has them). "Off" always stops the heater. The schedules, the scenes and the presets of the widget work as for any other thermostat: the schedule just sends the order of its current preset.

![A pilot-wire thermostat and its widget, without a dial](../../static/img/articles/gladys-assistant-5-3-1/02-pilot-wire-en.webp)

The widget of this type has no dial, since the heater takes no setpoint in degrees: it shows the room temperature and the current order. Tuning, use and temperature range are hidden in the form.

If you would rather have Gladys regulate from a room sensor, create a **virtual thermostat** and pick the pilot wire as its actuator: Gladys sends the comfort order below the setpoint, and a rest order once the room is warm enough. That rest order is frost protection by default. Some heaters then lock their own functions, like a towel rail's boost: tick "Force another order than frost protection at rest" (since Gladys 5.3.3) to send eco or off instead (an eco rest order makes the heater regulate on its own eco setpoint, off leaves the room without frost protection should Gladys stop). Set the comfort setpoint of the heater itself high enough (24 °C for instance): it then obeys Gladys, and stays a safety ceiling should Gladys stop. A pilot wire only heats: cooling and TPI are not offered.

:::warning
Turn the module's own programme or thermostat mode off (Heatzy schedule, Tuya programme...) before driving it from Gladys. Otherwise every order the programme writes is taken as a change made on the module, and the module and Gladys take turns writing the order.
:::

An order changed on the module (its button, the manufacturer's app) is taken as that preset chosen by hand.

### Settings common to all types

- **Use**: heating or cooling (an air conditioner, for example).
- **Unit** (°C or °F) and **temperature range** of the dial. For a real thermostat, Gladys offers to use the range the device advertises.
- **Temperature presets**: the setpoint of each preset. By default Frost protection 7 °C, Away 16 °C, Eco 18 °C, Night 17 °C and Comfort 21 °C. For a thermostat used for cooling, the defaults are made for cooling: Frost protection 30 °C, Away 28 °C, Eco 26 °C, Night 25 °C and Comfort 24 °C.
- **Active schedule**: the weekly schedule this thermostat follows.
- **End of manual mode**: when you change the temperature by hand, how long before the schedule takes over again. "At the next schedule slot" (the default, as Tado and Netatmo do) or "After a fixed duration" in minutes. Without a schedule, a manual change stays until you change it again, like on a classic thermostat.

## Weekly schedules

In the "Schedules" tab, click "New schedule".

![The schedules of the house, with a view of the week and the thermostats following each of them](../../static/img/docs/en/configuration/thermostat/thermostat-schedules.webp)

A schedule belongs to a **house**: with two houses, each has its own schedules, and two houses can each have their own "Week". For each day, add time slots ("Add time slot") with a start, an end and a preset. A slot can cross midnight: a night from 22:30 to 06:30 is a single slot, marked "+1d".

![The schedule editor: a coloured bar per day, and the slots of Monday](../../static/img/docs/en/configuration/thermostat/thermostat-schedule-editor.webp)

A few rules make editing easy:

- **"Copy to..."** copies a day onto other days: write Monday, copy it to the whole week.
- **Adding a slot never fails**: the slot you add takes its place, and shortens or splits the slots it overlaps.
- **Deleting a slot extends the previous one**: it never cuts the heating. To stop the heating over a period, use the **Off** preset.
- **A day without its own slot keeps the last preset of the previous day.** A schedule whose only point is Friday evening "Away" stays on Away all weekend. The bars of the editor show it exactly as it will be applied.

Under "Thermostats following this schedule", add the thermostats of the house that should follow it. A thermostat follows one schedule at a time: adding it to a schedule takes it off the one it followed.

Times are those of your house, in the timezone set in `Settings / System`.

## The dashboard widget

On your dashboard, add a "Thermostat" widget and choose the thermostat.

![The thermostat widget: the room temperature, the setpoint, the current slot and the presets](../../static/img/docs/en/configuration/thermostat/thermostat-widget.webp)

The widget shows the room temperature (and the humidity), the setpoint in large, and a glow when the device is heating. You can:

- turn the dial or use **+** and **−** to change the setpoint: it's a manual change, which lasts until the end you configured;
- pick a **preset** in the bar at the bottom: Off, Frost protection, Away, Eco, Night or Comfort. On a thermostat following a schedule, the preset applies until the next slot, then the schedule takes over again;
- read what the thermostat is doing in the banner: "Comfort until 22:30" when it follows its schedule, "Manual mode" for a temperature set by hand, "Window open — heating suspended" when a window is open. The ✕ of the banner cancels the manual mode.

The widget of a "Pilot-wire heater" thermostat has no dial, since such a heater does not take a setpoint in degrees: it shows the room temperature and the order being sent ("Order: Comfort").

## In your scenes

A thermostat created by this integration is a device like any other, with a **setpoint**, a **preset** and a **mode**. With the "Set device value" action, a scene can:

- choose a **preset**, for example "Away" when the house is empty, or "Comfort" when the first person comes home. Choosing the "Schedule" value hands the thermostat back to its schedule;
- write a **setpoint**, which acts as a manual change;
- **stop** the thermostat (mode Off) and start it again.

The same features are visible to the AI, to MQTT, to Gladys Plus and to the voice assistants, so "set the living room to Eco" works everywhere.

## Good to know

- Gladys regulates every minute. An opening sensor cuts the heating once its delay has run out (60 seconds by default), and the heating resumes as soon as the window closes.
- A thermostat cannot drive another thermostat of this integration: the feature pickers only offer the devices of other integrations.
- **Pilot wire** heaters have their own thermostat type, see [the section above](#pilot-wire-heater) and [the pilot wire page](/docs/integrations/pilot-wire).
- A reversible thermostat (heating and cooling) is driven on one setpoint: create two thermostats if you want to programme both.
