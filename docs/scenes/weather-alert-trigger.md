---
id: weather-alert-trigger
title: Weather alert triggers
description: "Run a Gladys Assistant scene when a weather alert is raised or ends for your home: wind, rain, storm, heat wave, with a minimal severity filter."
sidebar_label: Weather alert
---

Two triggers let a scene react to weather alerts (storm, strong wind, heat wave…) for your home:

- **Weather alert raised**: when a weather alert starts or gets worse.
- **Weather alert ended**: when a weather alert ends.

You find them in the "Weather" category of the trigger picker.

## Prerequisites

- A weather integration installed and configured, which provides alerts. See the [weather widget](/docs/dashboard/weather).
- Your house must have a location (latitude and longitude). Gladys only checks the alerts of houses that have one.

## Settings

- **House**: the house whose weather alerts you want to follow.
- **Alert type**: "Any alert type", or one of: "Strong wind", "Heavy rain", "Flood", "Thunderstorms", "Snow and ice", "Heat wave", "Extreme cold", "Avalanches", "Coastal event", "Fog".
- **Minimal severity**: the scene only runs for alerts at least as severe as this level: "Minor (blue)", "Moderate (yellow)", "Severe (orange)" or "Extreme (red)". The default is "Minor (blue)", so every alert matches.

## When does it run?

Gladys checks the weather of your houses every 30 minutes, or as soon as the weather integration signals a change.

- "Weather alert raised" runs when a new alert appears, or when an existing alert becomes more severe.
- "Weather alert ended" runs when an alert is no longer in the weather.
- When an alert only becomes less severe without disappearing, nothing runs.

Good to know:

- The first check after Gladys starts only records the current alerts. If Gladys restarts during an ongoing alert, the scene is not run again.
- If no weather integration is available, or if it is down, nothing runs and the previous state is kept.
- Gladys does not query the weather for alerts unless at least one active scene uses one of these triggers.

## Example

To turn the shutters down when a severe wind alert starts, create a scene with a "Weather alert raised" trigger, choose your house, "Strong wind" and "Severe (orange)", then add the actions that close the shutters. A second scene with a "Weather alert ended" trigger can open them again.
