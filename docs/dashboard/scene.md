---
id: scene
title: "Scene widget"
description: "Add a scene widget to your Gladys Assistant dashboard to start scenes in one tap, stop them while they run, and show a live device state under each button."
sidebar_label: Scene
---

The "Scene" widget displays a list of scenes on the dashboard. Each row shows the scene icon and name, with a "Start" button to run it.

While a scene is running, the "Start" button is replaced by a stop button showing the elapsed time. Click it to stop the scene. A scene already running cannot be started a second time.

Under the name of each scene, the widget can also display the live state of a device, for example the position of a shutter or the status of a vacuum cleaner. Since Gladys 5.0.

![A Scene widget with four scenes and their state](../../static/img/docs/en/dashboard/scene/scene-widget.webp)

## Prerequisites

You must have created at least one scene. See [the scenes page](/docs/scenes/intro).

## Configuration

Go to the dashboard, enter edit mode and add the "Scene" widget. The generic editing flow is described in [the dashboard page](/docs/dashboard/intro).

The widget has these options:

- **Widget Name (optional)**: a title displayed above the list.
- **Select the scene you want to display here.**: pick one or several scenes. They are displayed in the widget.
- **Live status under each button (optional)**: once scenes are selected, you can pick, for each scene, a device feature. Its current value is displayed under the scene name and updates live.

Click "Save" to apply.
