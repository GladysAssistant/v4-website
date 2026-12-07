---
id: energy-consumption
title: "Energy consumption widget"
description: "Show the cost and the consumption of your electricity meters on the Gladys Assistant dashboard, by day, month or year, with the billing period of your supplier."
sidebar_label: Energy consumption
---

The "Energy Consumption" widget shows what your electricity costs, or how many kWh you used, as a bar chart you can browse by day, month or year.

![The energy consumption widget on the dashboard](../../static/img/docs/en/configuration/energy-monitoring/dashboard-energy-widget.png)

It shows:

- three buttons, "Year", "Month" and "Day", to choose the scale of the chart;
- arrows and a calendar to move to the previous or next period, or to jump to a date;
- a switch between "Cost (€)" and "Consumption (kWh)";
- the total of the period ("Total Consumption Cost" or "Total Consumption");
- one stacked bar series per selected device, with its tooltip.

The widget is available since Gladys 5.2.

## Prerequisites

The widget reads the cost computed by the Energy Monitoring integration: you need at least one device with its consumption and an energy contract on its meter. Follow the [energy monitoring guide](/docs/integrations/energy-monitoring) first (contracts, then recalculation of the history).

## Configuration

Go to the dashboard, and click "Edit". Then add an "Energy Consumption" widget (see [the dashboard](/docs/dashboard/intro) for the general editing flow). The editor offers:

| Option | What it does |
| --- | --- |
| "Widget Name (optional)" | A title displayed on top of the widget ("Name displayed on the dashboard"). Empty: no title. |
| "Select an energy consumption device" | One or several devices to display. Only the devices that have a 30-minute consumption cost are listed. Several devices are stacked in the same chart. |
| A color per device | "Select the color of chart" with one device, "Select color for ..." with several. |
| "Billing period start day" | The day of the month your billing period starts (from 1 to 31, 1 by default). The monthly and yearly views then run from this day to the same day of the next period (from the 5th to the 5th), so you can compare them with your bill. If a month is shorter than this day, the period starts on the last day of the month. When the day is not the 1st, the exact range is displayed under the calendar. |
| "Show subscription prices" | Adds the monthly subscription cost of the meter's contract to the chart, as a grey series, next to the consumption. |

A preview of the widget is displayed at the bottom of the editor. Click "Save" when you are done.

## Limits

- Without a selected device, or without data for the displayed period, the widget shows "No energy consumption data available for this period". On a loading problem: "Error loading energy consumption data".
- When the widget shows costs, the subscription added is the one of a single meter: the meter of the first device selected. With several meters, create one widget per meter.
- The period (day, month, year), the date and the "Cost" or "Consumption" mode are not saved: the widget opens on the current month, in cost.
- The price at the moment is displayed by the [electricity price widget](/docs/dashboard/energy-price).
