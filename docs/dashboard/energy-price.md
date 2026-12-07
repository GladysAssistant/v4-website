---
id: energy-price
title: "Electricity price widget"
description: "Show the current price per kWh of your electricity contract on the Gladys Assistant dashboard: current tier, end of the tier, next price and today's consumption."
sidebar_label: Electricity price
---

The "Electricity price" widget shows the price of your electricity right now, following the energy contract of your meter.

![The electricity price widget: the current price, until when it applies, and the next one](../../static/img/articles/gladys-assistant-5-2/05-energy-price-widget-en.webp)

It shows:

- the current price per kWh, with the currency of the contract (for example 0.1609 €/kWh);
- a badge with the current tier, when the contract has one (for example "Blue peak");
- "Until ..." the time the price changes, followed by the next price and its tier. If the change is not today, the day is shown too;
- "Today: ... kWh", the consumption of the meter since the beginning of the day.

It works with every contract, whatever the supplier or the country, and refreshes every 5 minutes (and right after a tier change). The widget is available since Gladys 5.2.

## Prerequisites

You need an electricity meter with an energy contract, created in the Energy Monitoring integration. Follow the [energy monitoring guide](/docs/integrations/energy-monitoring) (step "Create your energy contract"). Without any contract, the widget says "No electricity contract yet." and the editor links to the integration.

## Configuration

Go to the dashboard, and click "Edit". Then add an "Electricity price" widget (see [the dashboard](/docs/dashboard/intro) for the general editing flow). The editor offers:

| Option | What it does |
| --- | --- |
| "Widget name (optional)" | The title of the widget ("Name displayed on the dashboard"). Empty: the widget takes the name of the contract, else the name of the meter. |
| "Electric meter" | The meter to follow. By default, "Main meter". The widget shows the price of the contract active on this meter: when your tariff changes, create the new contract and the widget follows it, nothing to reconfigure. |

A preview is displayed at the bottom of the editor. Click "Save" when you are done.

## Limits

- If the meter has no contract covering the current date, the widget shows "No active contract on ... right now." and a "Manage the contracts" link. It never shows the price of an expired contract.
- "Price unknown" is displayed when the contract cannot give a price at this moment.
- If the meter or its contracts were deleted, the widget shows "Unable to load the electricity price. Check that the meter and its contracts still exist."
- With several meters, create one widget per meter.

The price can also start a scene: see the [trigger](/docs/scenes/energy-price-trigger) "Electricity price changed" and the [condition](/docs/scenes/energy-price-condition) "Condition on electricity price". To see what you spent, use the [energy consumption widget](/docs/dashboard/energy-consumption).
