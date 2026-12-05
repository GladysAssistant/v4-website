---
id: user-presence
title: "User presence widget"
description: "Show on the Gladys Assistant dashboard who is at home and who has left, and set each user's presence from scenes using any presence source."
sidebar_label: User presence
---

The "User presence" widget shows which users are at home and which are away.

![User presence dashboard](../../static/img/docs/en/scenes/user-presence/dashboard-box.png)

For each user, the widget shows the avatar, the first name and a badge:

- **At Home** (green): the user is at home.
- **Left (2 hours ago)** (red): the user left, and when.
- **Never Seen At Home** (red): Gladys never saw this user at home.

The badges update live when a presence changes.

## Configuration

Go to the dashboard, enter edit mode and add the "User presence" widget. The generic editing flow is described in [the dashboard page](/docs/dashboard/intro).

The widget has one option: the **users** to display. Pick one or several users in the list. Without a selection, the widget shows "There are no users selected. You can edit this box to select the users to display."

Click "Save" to apply.

## Define the presence of a user

Gladys does not detect presence by itself: the presence of a user is set by scenes. You can do it in two ways:

- Manually, by launching the scene when you leave or arrive home (useful, but perhaps a bit restrictive, automation is preferred!).
- Or automate presence detection: a button at the entrance, motion detection if you're home alone, a Tasker app that sends an MQTT message when you're connected to home Wi-Fi, or a Nut tracker. The choice is yours!

We have tutorials for [Bluetooth detection](/docs/integrations/bluetooth/) and [network scan](/docs/integrations/lan-manager/).

### Define the user as "present at home" in a scene

The goal of this action is to tell Gladys, "The user has been detected at home."

With this information, Gladys will be able to:

- Trigger a "return home" event if the user was previously marked as away.
- Do nothing if the user was already at home.

To set this up, add the "User seen at home" action to a scene, then choose the **User** and the **House**:

![User seen at home](../../static/img/docs/en/scenes/user-presence/user-seen-at-home.png)

### Define the user as "away from home" in a scene

The goal of this action is to inform Gladys, "The user is not in this house."

With this information, Gladys will be able to:

- Trigger a "leaving home" event if the user was previously marked as present at home.
- Do nothing if the user was not marked as present, or if they were marked as away from **this** house.

To configure this, add the "User left home" action to a scene, then choose the **User** and the **House**:

![User left home](../../static/img/docs/en/scenes/user-presence/user-left-home.png)

The "Check user presence" action does it for you: it marks a user as "left home" when none of the selected devices was seen at home during the last minutes you choose.
