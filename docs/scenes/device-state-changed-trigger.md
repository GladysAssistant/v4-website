---
id: device-state-changed-trigger
title: Trigger a scene when a device state changes
description: "Trigger a Gladys Assistant scene when a device state changes, such as a temperature drop or a light turning on, with custom conditions."
sidebar_label: Device state change
---

Say you want to build a scene that performs a specific action when the temperature in a specif room drops below 20°C.

For this you need a "device state change" trigger.

Click on "New trigger", then select "Device state change":

![Trigger a scene when a device's state changes](../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-1.jpg)

Select the feature of the device that you want to "monitor".

For example, in our case, we will select a temperature sensor in the kitchen:

![Trigger a scene when a device's state changes](../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-2.jpg)

Add under which condition this trigger should run the scene.

In our case, we want the scene to be executed if "The temperature is less than 20°C":

![Trigger a scene when a device's state changes](../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-3.jpg)

Depending on the type of device you select in this trigger, the interface adapts. For example, if you want to run a "when the kitchen light comes on" scene, your interface will look like this:

![Trigger a scene when a device's state changes](../../static/img/docs/en/scenes/device-state-changed-trigger/device-state-changed-trigger-4.jpg)

## Watch several devices

You can select several features of the same type in the same trigger: the scene starts as soon as one of them matches the condition. For example, one trigger can watch all the door sensors of the house.

To know which device started the scene, use the trigger variables (device name, feature name, new value, previous value): see [scene variables](/docs/scenes/variables).

## React to any change

Instead of a condition on the value, you can check "Start the scene on any state change, whatever the value". The scene then starts when the device reports its first value, or a value different from the previous one, including small variations of a sensor. This option is not offered for features that already behave like an event, such as a button click or a doorbell ring.

## Wait before running the scene

Check "Run the scene after the condition has been valid for:" and enter a duration in seconds or minutes. The scene only runs if the condition stays valid for the whole duration. For example: run the scene if the door has been open for 30 seconds. This option is not available together with "any state change".
