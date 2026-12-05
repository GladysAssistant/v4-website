---
id: thermostat-schedule-action
title: Change the thermostats' schedule
description: "Switch one or more thermostats to another weekly schedule from a Gladys Assistant scene, for example from the school term to the school holidays."
sidebar_label: Change the schedule of thermostats
---

This action makes thermostats follow another weekly schedule. The typical example: switch the house from the school-term schedule to the school-holidays one when you leave, then back when you return. It is available since Gladys 5.3.1.

![The "Change the thermostats' schedule" action in a scene](../../static/img/articles/gladys-assistant-5-3-1/03-switch-schedule-en.webp)

## What you need

Thermostats and schedules created in the [Thermostat integration](/docs/integrations/thermostat). The action is in the "Devices & lights" category of the action picker, under the name "Change the thermostats' schedule".

## Fields

- **Schedule** (required): the schedule the thermostats must follow. With several houses, the name of the house is shown after the name of each schedule.
- **Thermostats** (required): the thermostats to switch. The list is empty until a schedule is chosen, and only offers the thermostats of the house the schedule belongs to. If you change the schedule to one of another house, the thermostats of the first house are removed from the action.

## What happens when the scene runs

- Each selected thermostat follows the new schedule right away.
- A manual setpoint in progress is cancelled, but a thermostat stopped by hand stays stopped.
- A thermostat follows one schedule at a time: the previous one is replaced.
- If one thermostat fails (deleted, moved to another house), the others are still switched, and the scene continues.
- If the Thermostat integration is not running, nothing is changed and a warning is written in the logs.

The action does not produce any [variable](/docs/scenes/variables).

## Example

Holidays: a scene triggered by a [calendar event](/docs/scenes/calendar-event-is-coming-trigger) named "School holidays" runs "Change the thermostats' schedule" with the schedule "School holidays" and your living room and bedroom thermostats. A second scene does the opposite when the holidays end.

## Limits

- It changes which schedule is followed, it does not edit the schedule itself: create and edit schedules in the Thermostat integration.
- To set a temperature or a preset right now, use the [Set device value](/docs/scenes/set-device-value-action) action on the thermostat.
