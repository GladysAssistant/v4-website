---
id: energy-price-trigger
title: Electricity price changed trigger
description: "Run a Gladys Assistant scene when the price per kWh or the tariff tier of an electric meter changes, for example at the start of peak or off-peak hours."
sidebar_label: Electricity price changed
---

The "Electricity price changed" trigger runs a scene when the current price per kWh (or the tariff tier, such as peak or off-peak hours) of an electric meter changes.

It is useful to start a heavy appliance when the price drops, or to cut non-essential loads when it rises.

You find it in the "Energy" category of the trigger picker.

## Prerequisites

Your electric meter and its energy contract must be set up in [Energy monitoring](/docs/integrations/energy-monitoring). The price Gladys follows is the one of the contract that is active on the meter.

## Settings

- **Electric meter**: the meter to watch. Choose "Any meter" to run the scene for any of your meters.

The trigger follows the active contract of the meter: if your tariff changes, the scene keeps working without any change.

## When does it run?

Gladys compares the current price and tariff tier of each meter with the last values it saw. The scene runs when one of them differs.

- The check runs every 30 minutes, and at quarter hours for the contracts whose tariff changes at those times.
- The first value seen for a meter is only recorded. Restarting Gladys never runs the scene.

See also the [electricity price condition](/docs/scenes/energy-price-condition), to check the price in the middle of a scene, and the [electricity price widget](/docs/dashboard/energy-price).
