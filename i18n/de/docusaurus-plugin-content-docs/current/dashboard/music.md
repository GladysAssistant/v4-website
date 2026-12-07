---
id: music
title: "Musik-Player-Widget"
description: "Steuere einen Lautsprecher im Gladys-Assistant-Dashboard: Cover, Titel, Fortschritt, Wiedergabe, Zufall, Wiederholen, Lautstärke, Warteschlange und Suche."
sidebar_label: Musik
---

Das Widget „Musik“ ist der Player eines Lautsprechers oder Musikgeräts: Du siehst, was gerade läuft, und steuerst es, ohne das Dashboard zu verlassen.

![Das Musik-Widget: Cover, Titel, Fortschritt und Bedienelemente](../../../../../static/img/articles/gladys-assistant-5-3/01-music-player-de.webp)

Seit Gladys 5.3 zeigt es:

- das Cover, den Titel, den Künstler und das Album des aktuellen Titels;
- eine Fortschrittsleiste, die du ziehen kannst, um zu spulen. Ein Live-Radio zeigt stattdessen ein „Live“-Abzeichen;
- Wiedergabe / Pause, zurück und weiter;
- Zufallswiedergabe und Wiederholen (aus, alle oder einen Titel);
- die Lautstärke und eine Stummschalttaste;
- die Warteschlange und eine Suche, in einem Bereich, der sich über dem Dashboard öffnet (auf dem Handy vom unteren Bildschirmrand aus).

Ein Bedienelement wird nur angezeigt, wenn der Player es anbietet: Ein Player, der nur Wiedergabe, Pause und Lautstärke kennt, zeigt nur diese.

## Voraussetzungen

Du brauchst ein Gerät der Kategorie Musik, das von einer Integration erstellt wurde. Musik-Player werden von der Community veröffentlicht: zum Beispiel [Sonos](/de/docs/integrations/external/sonos/), [Google Cast](/de/docs/integrations/external/google-cast/), Spotify, Jellyfin, Plex, Volumio, MPD, Lyrion oder Yamaha MusicCast. Siehe die [Community-Integrationen](/de/docs/integrations/community-integrations).

Die eingebauten Integrationen Sonos und Google Cast sind veraltet: Installiere ihren Ersatz aus der Community und migriere deine Lautsprecher, siehe [veraltete Integrationen](/de/docs/integrations/deprecated-integrations).

Im Editor des Widgets werden nur Player angeboten, denen man das Abspielen befehlen kann. Ein Gerät, das nur Benachrichtigungen abspielt, erscheint dort nicht: Das gilt für die eingebaute Integration [AirPlay](/de/docs/integrations/airplay), die nur Durchsagen abspielt (die Aktion „[Auf einem Lautsprecher sprechen](/de/docs/scenes/play-notification-action)“ der Szenen).

## Konfiguration

Öffne das Dashboard und klicke auf „Bearbeiten“. Füge dann ein Widget „Musik“ hinzu (den allgemeinen Ablauf der Bearbeitung findest du unter [Dashboard](/de/docs/dashboard/intro)).

Das Widget hat nur eine Option: „Wähle das zu steuernde Gerät aus“. Wähle den Player und klicke auf „Sichern“.

## Den Player benutzen

Zwei Tasten am Ende der Lautstärkezeile öffnen einen Bereich, der die Größe der Karte nie ändert:

- „Warteschlange“: die kommenden Titel, der aktuelle ist hervorgehoben. Tippe auf einen Titel, um dorthin zu springen.

![Die Warteschlange des Players](../../../../../static/img/articles/gladys-assistant-5-3/02-music-queue-de.webp)

- „Suchen“ (oder „Durchsuchen“): Gib einen Künstler, ein Album, eine Playlist oder ein Radio bei „Titel, Künstler, Playlists…“ ein, tippe auf ein Ergebnis, um es abzuspielen, oder auf „+“, um es der Warteschlange hinzuzufügen. Ein Album oder eine Playlist kann geöffnet oder ganz abgespielt werden.

![Den Katalog des Players durchsuchen](../../../../../static/img/articles/gladys-assistant-5-3/03-music-search-de.webp)

Diese Bereiche erscheinen nur, wenn die Integration des Players sie unterstützt. Ist die Integration gestoppt, zeigt das Widget „Die Integration ist nicht verfügbar. Der letzte bekannte Zustand wird angezeigt.“

## Einschränkungen

- Lehnt der Player einen Befehl ab, zeigt das Widget „Der Player konnte den Befehl nicht ausführen.“ Antwortet er nicht rechtzeitig: „Der Player hat nicht geantwortet.“
- Der Player meldet seine Position nur, wenn etwas passiert (Pause, Spulen, neuer Titel): Zwischen zwei Meldungen berechnet das Dashboard die Fortschrittsleiste.
- Für die Zustände eines Players wird kein Verlauf gespeichert, ein Musikgerät lässt sich daher nicht in einem Diagramm darstellen.

Um eine Playlist aus einer Szene zu starten, siehe die Aktion „Musik auf einem Lautsprecher abspielen“ unter [Szenen](/de/docs/scenes/play-media-action).
