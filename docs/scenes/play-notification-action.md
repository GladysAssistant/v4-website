---
id: play-notification-action
title: Talk on a speaker
description: "Use the Talk on a speaker action in a Gladys Assistant scene to make Gladys read a text out loud on a speaker, with a fixed or computed volume."
sidebar_label: Talk on a speaker
---

This action makes Gladys speak on a speaker: the text you write is turned into speech and played on the speaker you choose. It is useful for announcements, for example "the washing machine is done" or the events of the day.

You can find it in the action picker, in the "Messages & notifications" category, under the name "Talk on a speaker".

## What you need

- **A speaker** integrated in Gladys, that can play announcements: [AirPlay](/docs/integrations/airplay), [Sonos](/docs/integrations/external/sonos), [Google Cast](/docs/integrations/external/google-cast), or another speaker integration that supports announcements. Only the speakers that can play announcements appear in the "Speaker" list.
- **A voice** to turn the text into speech. By default, Gladys uses the voice of [Gladys Plus](/docs/plus/intro), which needs a subscription. Since Gladys 5.3, you can install a text-to-speech integration instead and choose it as the voice of your instance in `Integrations / Artificial Intelligence`. The editor of the action shows a link to this setting.

The announcement is served on your local network: the speaker must be able to reach your Gladys.

## Fields

- **Speaker** (required): the speaker that plays the announcement.
- **Volume** (required): the volume of the announcement, from 0 to 100 %.
  - **Simple**: a fixed volume, set with a slider. If you never touch the slider, no volume is sent and the speaker keeps its own default.
  - **Computed**: a calculation based on scene variables, for example to speak quieter at night. The result is rounded and kept between 0 and 100. Press `{{` to insert a variable, and see the [math functions](/docs/scenes/math-functions).
- **Message to speak on the speaker** (required): the text to read. Press `{{` to insert variables, produced by an action placed before this one or by the trigger of the scene. See [scene variables](/docs/scenes/variables).

## Variables produced

The action produces no variable.

## Example: announce the events of the day

1. Trigger: every weekday at 7:30.
2. Add a "Get calendar events" action for "Today". See [Get calendar events](/docs/scenes/calendar-events-action).
3. Add a "Talk on a speaker" action on the kitchen speaker, with a text made of "Today:" and the "Events summary sentence" variable. Choose the "Computed" volume with a calculation if you want a lower volume early in the morning.

## Limits

- If the speaker or the voice cannot be reached, the action fails and the scene stops.
- With the voice of Gladys Plus, the announcement fails when the subscription is not active. You can choose another voice in the Artificial Intelligence integration.
- A "Computed" volume that does not give a number stops the scene with an error.
- To play a track, an album, a playlist or a radio, see [Play music on a speaker](/docs/scenes/play-media-action).
