---
id: houses-and-rooms
title: "Houses and rooms"
description: "Create houses and rooms in Gladys, set the location of your house for weather and sunrise, and configure the alarm code and arming delay of each house."
sidebar_label: Houses and rooms
---

A **house** contains **rooms**, and every device belongs to a room. Houses and rooms organize your devices on the [Devices](/docs/using-gladys/devices) and [Activity](/docs/using-gladys/activity) pages, in dashboards and in scenes. The location of the house is also used for the weather, for sunrise and sunset, and to know when you are at home.

You find them in `Settings / Houses`.

![The houses in the settings, with a house open](../../static/img/docs/en/using-gladys/houses-and-rooms/houses-settings.webp)

## The list of houses

The page lists your houses, with for each one the number of rooms, whether it has a location and whether an alarm code is set. Use "Search houses" to filter the list. Click "New" ("Create a house") to add one. Click a house to open it.

If you have no house yet, the page invites you to create the first one.

## Edit a house

A house has several sections.

**Identity**

- The "Name" of the house, between 1 and 40 characters. Two houses cannot have the same name.

**Location** (optional)

- Search for your address, or click on the map to place the house. The address search uses OpenStreetMap (Nominatim): the address you type is sent to this third-party service.
- On a phone, "Use my current location" asks your browser for your position, which only works over HTTPS (for example through [Gladys Plus](/docs/plus/intro)). You can also place the house on the map from a full-screen map.

**Rooms**

- Type a name and click "Add" to add a room. On a phone, a list of common rooms (living room, kitchen, bedroom...) lets you add rooms with one tap.
- Each room name is between 1 and 40 characters. A room name must be unique across your whole Gladys instance, not only in its house: if you have several houses, add the house name to tell two "Kitchen" apart.
- Click the remove button next to a room to delete it. The room is deleted when you save the house. Its devices are kept, without a room.

**Alarm**

- The "Alarm Code" that disarms the alarm: a numeric code of 4 to 8 digits. Leave it empty if you do not use the alarm. A button shows or hides the code.
- The "Delay before arming the alarm": "No delay", 5, 10, 15, 30 seconds or 1 minute. It only applies when the alarm is armed by hand, not from a scene.

See the [Alarm widget](/docs/dashboard/alarm) to use the alarm from the dashboard.

Click "Save house" to save your changes. On a phone, an "Unsaved changes" marker shows in the list when a house has changes you did not save.

## Delete a house

Click "Delete house", then "Confirm house deletion". The house and all its rooms are deleted, and this cannot be undone.

## Related pages

- [Devices](/docs/using-gladys/devices)
- [Map and zones](/docs/using-gladys/map)
- [Alarm widget](/docs/dashboard/alarm)
