---
id: sun
title: "Sun widget"
description: "Show sunrise, sunset, dawn, solar noon, dusk and the position of the sun over your home on the Gladys Assistant dashboard, drawn as a horizon curve."
sidebar_label: Sun
---

The "Sun" widget shows the position of the sun over your day, for one of your houses. It is computed by Gladys from the latitude and longitude of the house: no weather integration and no internet service are needed.

![The sun widget next to the weather widget on a dashboard](../../static/img/articles/gladys-4-86-biggest-release/02-weather-sun-widgets-en.png)

Since Gladys 4.86, it shows:

- "Sunrise" and "Sunset" times, in large;
- a curve of the elevation of the sun over the day, drawn around the horizon, with a sun marking the current position;
- "Dawn", "Solar noon" and "Dusk" times;
- the current "Azimuth" and "Elevation" of the sun, in degrees.

The widget refreshes every minute.

## Prerequisites

Your house must have a location. Open the house in the settings and place it on the map, so that it has coordinates (see [the weather widget](/docs/dashboard/weather) which needs the same thing).

## Configuration

Go to the dashboard, and click "Edit". Then add a "Sun" widget (see [the dashboard](/docs/dashboard/intro) for the general editing flow).

The widget has a single option: "Select a house. I will use its latitude/longitude to compute the sun position.". Pick your house in the list, then click "Save".

## Limits

- Without a selected house, the widget shows "Please select a house in the box settings.".
- If the house has no coordinates: "This house has no coordinates. Please configure the house location first.".
- On another error: "An error occurred while getting the sun data. Please retry.".
- In a polar region, when the sun never crosses the horizon on a given day, the times that cannot be computed are displayed as "--:--".
