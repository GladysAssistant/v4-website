---
id: music
title: "Music player widget"
description: "Control a speaker from the Gladys Assistant dashboard: artwork, title, progress bar, play, shuffle, repeat, volume, queue and search, for the players of your integrations."
sidebar_label: Music
---

The "Music" widget is the player of one speaker or music device: you see what is playing and you control it, without leaving the dashboard.

![The music widget: the artwork, the track, the progress and the controls](../../static/img/articles/gladys-assistant-5-3/01-music-player-en.webp)

Since Gladys 5.3, it shows:

- the artwork, the title, the artist and the album of the current track;
- a progress bar you can drag to seek. A live radio shows a "Live" badge instead;
- play / pause, previous and next;
- shuffle and repeat (off, all or one);
- the volume, and a mute button;
- the queue and a search, in a panel that opens over the dashboard (from the bottom of the screen on a phone).

A control is displayed only when the player offers it: a player that only has play, pause and volume shows only these.

## Prerequisites

You need a device in the music category, created by an integration. Music players are published by the community: for example [Sonos](/docs/integrations/external/sonos/), [Google Cast](/docs/integrations/external/google-cast/), Spotify, Jellyfin, Plex, Volumio, MPD, Lyrion or Yamaha MusicCast. See the [community integrations](/docs/integrations/community-integrations).

The built-in Sonos and Google Cast integrations are deprecated: install their community replacement and migrate your speakers, see [deprecated integrations](/docs/integrations/deprecated-integrations).

Only players that can be told to play are listed in the widget editor. A device that only plays notifications is not: this is the case of the built-in [AirPlay](/docs/integrations/airplay) integration, which only plays announcements (the "[Talk on a speaker](/docs/scenes/play-notification-action)" action of scenes).

## Configuration

Go to the dashboard, and click "Edit". Then add a "Music" widget (see [the dashboard](/docs/dashboard/intro) for the general editing flow).

The widget has a single option: "Select device to control". Pick the player, then click "Save".

## Use the player

Two buttons at the end of the volume row open a panel that never changes the size of the card:

- "Queue": the tracks to come, with the current one highlighted. Tap a track to jump to it.

![The queue of the player](../../static/img/articles/gladys-assistant-5-3/02-music-queue-en.webp)

- "Search" (or "Browse"): type an artist, an album, a playlist or a radio in "Songs, artists, playlists…", tap a result to play it, or use the "+" button to add it to the queue. An album or a playlist can be opened, or played whole.

![Searching the catalog of the player](../../static/img/articles/gladys-assistant-5-3/03-music-search-en.webp)

These panels appear only if the integration of the player supports them. If the integration is stopped, the widget shows "The integration is unavailable. The last known state is shown."

## Limits

- If the player refuses a command, the widget shows "The player could not run this command.". If it does not answer in time: "The player did not respond.".
- The player only reports its position when something happens (pause, seek, new track): the progress bar is computed by the dashboard between two reports.
- No history is kept for the states of a player, so a music device cannot be charted.

To start a playlist from a scene, see the "Play music on a speaker" action in [the scenes](/docs/scenes/play-media-action).
