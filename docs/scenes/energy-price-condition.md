---
id: energy-price-condition
title: Condition on electricity price
description: "Continue a Gladys Assistant scene only when the current price per kWh of your electricity contract is below, above or equal to a threshold you set."
sidebar_label: Electricity price condition
---

This condition compares the current price per kWh of your electricity with a threshold. If the comparison is true, the scene continues. Otherwise, it stops at this action. Typical use: start the dishwasher or charge the car only when electricity is cheap (off-peak hours, a cheap day colour, a low spot price).

![A scene that starts the dishwasher as soon as the price drops below 0.15 per kWh](../../static/img/articles/gladys-assistant-5-2/06-energy-scene-en.webp)

In the action picker, it is in the "Conditions" category under the name "Condition on electricity price".

## What you need

An energy contract on your electric meter, created in the [Energy Monitoring integration](/docs/integrations/energy-monitoring) ("Contracts" tab). The price comes from the contract that is active on the meter at the moment the action runs. Without any contract, the editor shows "No energy contract yet: create one in the Energy Monitoring integration."

To run a scene when the price changes, use the [electricity price trigger](/docs/scenes/energy-price-trigger). The same price is shown on the [energy price dashboard widget](/docs/dashboard/energy-price).

## Fields

- **Electric meter**: the meter whose price is read. "Main meter" (the default) follows your main meter, so a tariff change (a new contract on the meter) needs no change in the scene. With several meters, each one is listed with the name of its active contract.
- **Continue if the price is**: the operator: "equal to", "different from", "greater than", "greater than or equal to", "lower than" (the default) or "lower than or equal to".
- **Threshold (per kWh)**: the price to compare with, a number such as `0.20`. The currency shown next to the field is the one of the contract.

## What happens when the scene runs

Gladys reads the current unit price of the meter and compares it with the threshold. The scene stops if:

- the condition is not met;
- the meter has no active contract at this moment;
- the current price is unknown;
- the meter or the contract cannot be read (deleted, integration stopped);
- the threshold is not a number.

The condition does not produce any [variable](/docs/scenes/variables).

## Example

Run the washing machine in cheap hours: trigger "Electricity price changed" (or a [scheduled trigger](/docs/scenes/scheduled-trigger)), condition on electricity price "lower than" `0.15`, then a "Turn on the switches" action on the washing machine plug.

## Limits

- The price is compared per kWh, in the currency of the contract. If you change currency, update the threshold.
- Only the current price is compared, not the next one.
