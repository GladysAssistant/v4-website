---
id: play-media-action
title: Play music on a speaker
description: "Use the Play music on a speaker action in a Gladys Assistant scene to start a track, an album, a playlist or a radio on a player from its catalog."
sidebar_label: Play music
---

This action starts a track, an album, a playlist or a radio on a music player. You pick the media with the same search as in the dashboard music widget. It is available since Gladys 5.3.

You can find it in the action picker, in the "Messages & notifications" category, under the name "Play music on a speaker".

![A scene that turns the coffee machine on, says good morning on the speaker, then starts a playlist](../../static/img/articles/gladys-assistant-5-3/04-scene-play-media-en.webp)

## What you need

A music player provided by an **external integration** that exposes a catalog (it lets you browse or search its music), for example a Sonos or Spotify integration from the community. See [Music player widget](/docs/dashboard/music).

The built-in Sonos, Google Cast and AirPlay integrations have no catalog: their players are not usable with this action. To make them speak, use [Talk on a speaker](/docs/scenes/play-notification-action).

## Fields

- **Player** (required): the music player.
- **Media to play** (required): once a player is chosen, browse or search its catalog and pick a media: a track, an album, a playlist or a radio. The selected media is shown with its type, and the "Change" button lets you pick another one. If the player has no catalog, the editor says "This player exposes no catalog: pick another player."
- **Mode**: only shown when the player can manage a queue.
  - "Play now (replaces the current playback)" (the default).
  - "Play next": right after the current track.
  - "Add to the end of the queue".

Changing the player clears the selected media: a media only makes sense on the provider of its player.

## Variables produced

The action produces no variable.

## Example: a morning playlist

1. Trigger: every weekday at 7:00.
2. Add a "Turn On the Switches" action on the coffee machine.
3. Add a "Talk on a speaker" action: "Good morning". See [Talk on a speaker](/docs/scenes/play-notification-action).
4. Add a "Play music on a speaker" action on the kitchen player, with your morning playlist, in "Play now" mode.

## Limits

- The media is stored with the identifier given by the integration. If the integration is stopped or refuses the request, the action fails and the scene stops.
- If you migrate a speaker to another integration, scenes keep the media of the old provider: it only works if the new integration uses the same music provider.
