---
id: chart
title: Display a chart on the dashboard
description: "Add a chart widget to your Gladys Assistant dashboard to visualize sensor data: line, bar, area or binary charts with custom time grouping."
sidebar_label: Chart
---

## Prerequisites

You must have configured at least one sensor sending data to Gladys.

## Configuration

Open the dashboard and [add a widget](/docs/dashboard/intro#edit-the-dashboard).

Add a "Chart" widget:

![Edit dashboard](../../static/img/docs/en/dashboard/chart/add-chart.png)

Select the devices you want to display, then configure the rest of the widget:

- **Name**: Will be displayed at the top of the widget on the dashboard
- **Chart type**: It's possible to display several types of charts in Gladys (Line, Bar, Area, Straight line, Binary)
- **Display axes**: We offer two types of display, a more design-oriented display without axes and one with axes
- **Display variation**: If selected, the chart will display the relative variation between the first and last value over the selected interval

![Configure chart](../../static/img/docs/en/dashboard/chart/configure-chart.png)

If you want to group data by time interval, you can modify this option in the advanced settings:

![Group by time interval](../../static/img/docs/en/dashboard/chart/group-by.png)

## Browse the period

Under the chart, a toolbar sets the period shown:

- The period menu (for example "Last 24 hours") offers "Last hour", "Last 12 hours", "Last 24 hours", "Last 3 days", "Last 7 days", "Last 30 days", "Last 3 months" and "Last year". A binary chart stops at "Last 24 hours".
- The arrows "Previous period" and "Next period" move back and forth in time, one period at a time.
- "Live" means you are looking at the current period. When you browse the past, it is replaced by the dates shown. Click them to go "Back to now".

## Enlarge a chart

Since Gladys 5.3.7, a chart can be enlarged to read it closely. Click the "Enlarge the chart" button in the title row of the widget. On a phone the chart opens in a sheet, on a computer in a large window.

The enlarged view shows:

- the last value and its variation, if you enabled "Display variation?";
- the same period toolbar as the widget. The period is shared: the view opens on the period of the widget, and a period chosen in the view stays on the widget once closed;
- the chart, with its axes always displayed;
- a table of the series, which also acts as the legend: for each series, its color, its name, and its "Min", "Avg", "Max" and "Last" values over the displayed period. Click or tap a row to hide or show a series (the last visible series cannot be hidden). A binary chart has no table.

To zoom, drag a selection on the chart with a mouse, or pinch it with two fingers on a touchscreen. The table follows the zoom. "Reset zoom" goes back to the full period. The mouse wheel does not zoom: it scrolls the page.

When the series have different units, the headline value uses the first visible series only, with its own unit.

## Chart examples

Let's say you want to display the energy consumption of one of your devices, the "bar" chart is particularly suitable for this:

![Bar display](../../static/img/docs/en/dashboard/chart/bar.jpg)

You can also display this data as an "area" curve, without axes for a more design-oriented display:

![Area display without axes](../../static/img/docs/en/dashboard/chart/area-without-axes.jpg)

Or with axes for better readability:

![Area display with axes](../../static/img/docs/en/dashboard/chart/area-with-axes.jpg)

The possibilities are endless!
