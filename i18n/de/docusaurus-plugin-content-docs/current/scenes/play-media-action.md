---
id: play-media-action
title: Musik auf einem Lautsprecher abspielen
description: "Nutze die Aktion „Musik auf einem Lautsprecher abspielen“ in einer Szene von Gladys Assistant, um Titel, Album, Playlist oder Radio aus dem Katalog zu starten."
sidebar_label: Musik abspielen
---

Diese Aktion startet einen Titel, ein Album, eine Playlist oder einen Radiosender auf einem Musik-Player. Das Medium wählst du mit derselben Suche wie im Musik-Widget des Dashboards. Sie ist seit Gladys 5.3 verfügbar.

Du findest sie in der Aktionsauswahl in der Kategorie „Nachrichten & Benachrichtigungen“ unter dem Namen „Musik auf einem Lautsprecher abspielen“.

![Eine Szene, die die Kaffeemaschine einschaltet, auf dem Lautsprecher guten Morgen sagt und dann eine Playlist startet](../../../../../static/img/articles/gladys-assistant-5-3/04-scene-play-media-de.webp)

## Voraussetzungen

Ein Musik-Player einer **externen Integration**, die einen Katalog bereitstellt (mit dem du seine Musik durchsuchen kannst), zum Beispiel eine Sonos- oder Spotify-Integration der Community. Siehe [Musik-Player-Widget](/de/docs/dashboard/music).

Die in Gladys eingebauten Integrationen Sonos, Google Cast und AirPlay haben keinen Katalog: Ihre Player sind mit dieser Aktion nicht nutzbar. Damit sie sprechen, verwende [Auf einem Lautsprecher sprechen](/de/docs/scenes/play-notification-action).

## Felder

- **Player** (Pflichtfeld): der Musik-Player.
- **Abzuspielendes Medium** (Pflichtfeld): Nach der Wahl des Players durchsuchst du seinen Katalog und wählst ein Medium: einen Titel, ein Album, eine Playlist oder einen Radiosender. Das gewählte Medium wird mit seinem Typ angezeigt, mit „Ändern“ wählst du ein anderes. Hat der Player keinen Katalog, meldet der Editor: „Dieser Player bietet keinen Katalog: wählen Sie einen anderen Player.“
- **Modus**: nur sichtbar, wenn der Player eine Warteschlange verwaltet.
  - „Jetzt abspielen (ersetzt die aktuelle Wiedergabe)“ (Standard).
  - „Als Nächstes abspielen“: direkt nach dem aktuellen Titel.
  - „Ans Ende der Warteschlange anhängen“.

Ein Wechsel des Players löscht das gewählte Medium: Ein Medium ergibt nur beim Anbieter seines Players Sinn.

## Erzeugte Variablen

Die Aktion erzeugt keine Variable.

## Beispiel: eine Playlist am Morgen

1. Auslöser: jeden Wochentag um 7:00 Uhr.
2. Füge eine Aktion „Schalter einschalten“ für die Kaffeemaschine hinzu.
3. Füge eine Aktion „Auf einem Lautsprecher sprechen“ hinzu: „Guten Morgen“. Siehe [Auf einem Lautsprecher sprechen](/de/docs/scenes/play-notification-action).
4. Füge eine Aktion „Musik auf einem Lautsprecher abspielen“ auf dem Küchen-Player hinzu, mit deiner Morgen-Playlist im Modus „Jetzt abspielen“.

## Grenzen

- Das Medium wird mit der von der Integration vergebenen Kennung gespeichert. Ist die Integration gestoppt oder lehnt sie die Anfrage ab, schlägt die Aktion fehl und die Szene stoppt.
- Migrierst du einen Lautsprecher zu einer anderen Integration, behalten die Szenen das Medium des alten Anbieters: Es funktioniert nur, wenn die neue Integration denselben Musikanbieter nutzt.
