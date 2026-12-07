---
id: play-notification-action
title: Auf einem Lautsprecher sprechen
description: "Nutze die Aktion „Auf einem Lautsprecher sprechen“ in einer Szene von Gladys Assistant, damit Gladys einen Text laut vorliest, mit fester oder berechneter Lautstärke."
sidebar_label: Auf einem Lautsprecher sprechen
---

Diese Aktion lässt Gladys auf einem Lautsprecher sprechen: Der von dir geschriebene Text wird in Sprache umgewandelt und auf dem gewählten Lautsprecher abgespielt. Sie ist nützlich für Durchsagen, zum Beispiel „Die Waschmaschine ist fertig“ oder die Termine des Tages.

Du findest sie in der Aktionsauswahl in der Kategorie „Nachrichten & Benachrichtigungen“ unter dem Namen „Auf einem Lautsprecher sprechen“.

## Voraussetzungen

- **Ein Lautsprecher**, der in Gladys eingebunden ist und Durchsagen abspielen kann: [AirPlay](/de/docs/integrations/airplay), [Sonos](/de/docs/integrations/external/sonos), [Google Cast](/de/docs/integrations/external/google-cast) oder eine andere Lautsprecher-Integration, die Durchsagen unterstützt. In der Liste „Lautsprecher“ erscheinen nur Lautsprecher, die Durchsagen abspielen können.
- **Eine Stimme**, die den Text in Sprache umwandelt. Standardmäßig nutzt Gladys die Stimme von [Gladys Plus](/de/docs/plus/intro), die ein Abonnement benötigt. Seit Gladys 5.3 kannst du stattdessen eine Text-to-Speech-Integration installieren und sie unter `Integrationen / Künstliche Intelligenz` als Stimme deiner Instanz wählen. Der Editor der Aktion zeigt einen Link zu dieser Einstellung.

Die Durchsage wird in deinem lokalen Netzwerk bereitgestellt: Der Lautsprecher muss dein Gladys erreichen können.

## Felder

- **Lautsprecher** (Pflichtfeld): der Lautsprecher, der die Durchsage abspielt.
- **Volumen** (Pflichtfeld): die Lautstärke der Durchsage, von 0 bis 100 %.
  - **Einfach**: eine feste Lautstärke, per Schieberegler eingestellt. Berührst du den Regler nie, wird keine Lautstärke gesendet und der Lautsprecher behält seinen Standardwert.
  - **Berechnet**: eine Berechnung auf Basis von Szenenvariablen, zum Beispiel um nachts leiser zu sprechen. Das Ergebnis wird gerundet und zwischen 0 und 100 gehalten. Drücke `{{`, um eine Variable einzufügen, und siehe die [mathematischen Funktionen](/de/docs/scenes/math-functions).
- **Nachricht zum Sprechen auf dem Lautsprecher** (Pflichtfeld): der vorzulesende Text. Drücke `{{`, um Variablen einzufügen, die von einer Aktion vor dieser oder vom Auslöser der Szene stammen. Siehe [Szenenvariablen](/de/docs/scenes/variables).

## Erzeugte Variablen

Die Aktion erzeugt keine Variable.

## Beispiel: die Termine des Tages ansagen

1. Auslöser: jeden Wochentag um 7:30 Uhr.
2. Füge eine Aktion „Kalenderereignisse abrufen“ für „Heute“ hinzu. Siehe [Kalenderereignisse abrufen](/de/docs/scenes/calendar-events-action).
3. Füge eine Aktion „Auf einem Lautsprecher sprechen“ auf dem Küchenlautsprecher hinzu, mit einem Text aus „Heute:“ und der Variable „Satz mit der Zusammenfassung der Ereignisse“. Wähle das Volumen „Berechnet“ mit einer Berechnung, wenn du früh am Morgen eine geringere Lautstärke möchtest.

## Grenzen

- Ist der Lautsprecher oder die Stimme nicht erreichbar, schlägt die Aktion fehl und die Szene stoppt.
- Mit der Stimme von Gladys Plus schlägt die Durchsage fehl, wenn das Abonnement nicht aktiv ist. Du kannst in der Integration Künstliche Intelligenz eine andere Stimme wählen.
- Ein „Berechnet“-Volumen, das keine Zahl ergibt, stoppt die Szene mit einem Fehler.
- Zum Abspielen eines Titels, Albums, einer Playlist oder eines Radiosenders siehe [Musik auf einem Lautsprecher abspielen](/de/docs/scenes/play-media-action).
