---
id: intro
title: Szenen in Gladys Assistant
description: "Erstelle leistungsstarke Szenen in Gladys Assistant: Verkette Aktionen, starte sie manuell oder über Auslöser und automatisiere dein Smart Home ganz nach deinen Wünschen."
sidebar_label: Einführung
---

In Gladys Assistant kannst du **Szenen** erstellen. Eine Szene ist eine Abfolge von **Aktionen**, die nacheinander oder gleichzeitig ausgeführt werden.

Szenen sind vollständig anpassbar: Du stellst deine eigenen Aktionsabläufe im Szenen-Editor von Gladys zusammen.

Eine Szene kann manuell, automatisch über einen **Auslöser** oder aus einer anderen Szene heraus gestartet werden.

Einige Beispiele:

- Eine Szene „Das ganze Haus ausschalten“, die alle Lichter im Haus ausschaltet. Du kannst sie auch manuell starten, um aus der Ferne alles auszuschalten.
- Eine Szene „Einbruchalarm“, die eine Telegram-Nachricht an den Benutzer sendet. Diese Szene wird so konfiguriert, dass sie nach dem Auslöser „Bewegung erkannt“ läuft.

## Die Szenenliste

Der Tab „Szenen“ listet alle deine Szenen auf. Jede Szene hat einen Button „Bearbeiten“ und einen Button „Starten“.

- **Suche**: Gib im Feld „Szene suchen“ einen Text ein, um eine Szene anhand ihres Namens zu finden.
- **Nach Tags filtern**: „Nach Tags filtern“ zeigt nur die Szenen mit einem oder mehreren Tags. „Alle Tags abwählen“ hebt den Filter auf.
- **Laufende Szenen**: Solange eine Szene läuft, wird ihr Button „Starten“ durch einen Button „Läuft“ mit der verstrichenen Zeit ersetzt (und einem Zähler wie `2×`, wenn die Szene mehrfach gleichzeitig läuft). Fahre mit der Maus darüber, um „Stoppen“ zu sehen, und klicke, um die Szene zu stoppen. Auf einem Touchscreen zeigt das erste Tippen „Stoppen“ an, das zweite Tippen stoppt die Szene. Derselbe Button erscheint im Editor.

## Eine Szene erstellen

Klicke im Tab „Szenen“ auf den Button „Neu“. Wähle einen Namen für deine Szene, dann gelangst du in den Editor. Das Symbol wird nur in der Gladys-Oberfläche verwendet. Auf dem Smartphone fragt der Button „+“ nur nach einem Namen: Gladys wählt anhand dieses Namens ein Symbol (später änderbar) und öffnet den Editor direkt bei der Auswahl des Auslösers.

## Der Szenen-Editor

Der Editor ist ein vertikaler Ablauf in zwei Blöcken:

![Der Szenen-Editor mit seinen Blöcken Wenn und Dann](../../../../../static/img/articles/gladys-assistant-5/07-scene-editor-en.webp)

- **Wenn**: die Auslöser. Die Szene startet, sobald eines dieser Ereignisse eintritt. Mehrere Auslöser bedeuten also „wenn dies passiert ODER wenn das passiert“. Auslöser sind optional: Eine Szene ohne Auslöser kann weiterhin manuell gestartet werden. Mit „Auslöser hinzufügen“ fügst du einen hinzu.
- **Dann**: die Schritte, die der Reihe nach ausgeführt werden. Gladys wartet, bis ein Schritt beendet ist, bevor der nächste beginnt. Innerhalb eines Schritts fügt „Parallele Aktion hinzufügen“ eine Aktion hinzu, die gleichzeitig mit den anderen Aktionen dieses Schritts läuft. So kannst du Abfolgen und parallele Aktionen kombinieren. Der Button „Hier einen Schritt einfügen“ zwischen zwei Schritten fügt dort einen neuen Schritt ein. Jeder Schritt lässt sich einklappen, und während eine Szene läuft, wird der gerade ausgeführte Schritt hervorgehoben.

Buttons am unteren Rand des Editors:

- „Start“ führt die Schritte der Szene zum Testen aus. Die Auslöser werden dabei ignoriert.
- „Sichern“ speichert die Szene. Der Editor zeigt „Nicht gespeicherte Änderungen“ an, wenn es welche gibt.
- „Duplizieren“ erstellt eine Kopie der Szene, siehe unten.
- „Löschen“ löscht die Szene nach einer Bestätigung.

Der Schalter neben dem Szenennamen aktiviert oder deaktiviert die Szene. Eine deaktivierte Szene wird nicht von ihren Auslösern gestartet.

### Die Kategorieauswahl

Wenn du einen Auslöser oder eine Aktion hinzufügst, öffnet sich eine Auswahl mit einem Suchfeld („Auslöser suchen…“, „Aktion suchen…“) und den nach Kategorien gruppierten Einträgen.

Auslöser:

- **Geräte & Sensoren**: [Änderung des Gerätestatus](/de/docs/scenes/device-state-changed-trigger).
- **Zeit & Kalender**: [zeitabhängiger Auslöser](/de/docs/scenes/scheduled-trigger), [Sonnenaufgang und Sonnenuntergang](/de/docs/scenes/sunset-sunrise), [Kalenderereignis steht bevor](/de/docs/scenes/calendar-event-is-coming-trigger).
- **Anwesenheit**: [Benutzer ist zurück zu Hause](/de/docs/scenes/back-at-home), [Benutzer hat das Zuhause verlassen](/de/docs/scenes/left-home), [das Zuhause ist leer](/de/docs/scenes/house-empty), [das Zuhause ist nicht mehr leer](/de/docs/scenes/house-no-longer-empty), [Benutzer betritt oder verlässt eine Zone](/de/docs/scenes/zone).
- **Alarmanlage**: [Ereignisse der Alarmanlage](/de/docs/scenes/alarm-trigger).
- **Wetter**: [Wetterwarnung ausgelöst oder beendet](/de/docs/scenes/weather-alert-trigger).
- **Energie**: [Strompreis geändert](/de/docs/scenes/energy-price-trigger).
- **Erweitert**: [Gladys startet](/de/docs/scenes/gladys-started-trigger), [MQTT-Nachricht empfangen](/de/docs/scenes/mqtt-message-trigger).
- **Integrationen**: [Auslöser von Integrationen](/de/docs/scenes/integration-triggers).

Aktionen:

- **Geräte & Lichter**: [Lichter ein-/ausschalten](/de/docs/scenes/turn-on-off-the-lights-action), [Steckdosen ein-/ausschalten](/de/docs/scenes/turn-on-off-the-switches-action), [letzten Gerätestatus abrufen](/de/docs/scenes/get-last-device-state-action), [ein Gerät steuern](/de/docs/scenes/set-device-value-action), [Thermostat-Zeitplan](/de/docs/scenes/thermostat-schedule-action).
- **Nachrichten & Benachrichtigungen**: [Nachricht senden](/de/docs/scenes/send-a-message-action), [Kamerabild senden](/de/docs/scenes/send-camera-image-action), [Benachrichtigung abspielen](/de/docs/scenes/play-notification-action), [Medien abspielen](/de/docs/scenes/play-media-action).
- **Bedingungen**: [Wenn / Dann / Sonst](/de/docs/scenes/if-then-else-action), [Bedingung auf Variablen](/de/docs/scenes/continue-only-if-action), [While-Schleife](/de/docs/scenes/while-loop-action), [Uhrzeit](/de/docs/scenes/time-condition), [innerhalb eines Zeitfensters](/de/docs/scenes/time-range-condition), [Ecowatt](/de/docs/scenes/ecowatt-condition), [Strompreis](/de/docs/scenes/energy-price-condition), [EDF Tempo](/de/docs/scenes/edf-tempo), [Kalenderereignis läuft](/de/docs/scenes/calendar-event-is-running-condition), [Anwesenheit eines Benutzers](/de/docs/dashboard/user-presence).
- **Ablauf**: [warten](/de/docs/scenes/wait-action), [eine andere Szene starten](/de/docs/scenes/chain-action).
- **Zuhause & Sicherheit**: [Alarmanlagen-Aktionen](/de/docs/scenes/alarm-actions).
- **Erweitert**: [HTTP-Anfrage](/de/docs/scenes/http-request), [Kalenderereignisse](/de/docs/scenes/calendar-events-action), [MQTT-Nachricht senden](/de/docs/scenes/send-mqtt-message-action), [Zigbee2MQTT-Nachricht senden](/de/docs/scenes/send-a-zigbee2mqtt-message-action), [die KI fragen](/de/docs/scenes/ask-ai-action), [Variable setzen](/de/docs/scenes/set-variable-action), [aktuelles Datum und Uhrzeit](/de/docs/scenes/current-date-time-action).
- **Integrationen**: [Aktionen von Integrationen](/de/docs/scenes/integration-actions).

Manche Schritte liefern Werte, die du später in der Szene wiederverwenden kannst: siehe [Szenenvariablen](/de/docs/scenes/variables).

### Einstellungen: Name, Beschreibung, Tags und Symbol

Der Button „Einstellungen“ oben rechts im Editor öffnet die Einstellungen der Szene:

- „Name der Szene“
- „Beschreibung“: wird im Editor unter dem Szenennamen angezeigt.
- „Tags“: Gib einen Tag ein und wähle „Tag erstellen“, um ihn hinzuzufügen, oder wähle einen vorhandenen. Nach Tags wird in der Szenenliste gefiltert.
- „Symbol“

Auf dem Smartphone öffnest du das Menü „•••“ des Editors und wählst „Name, Symbol und Tags“.

## Eine Szene duplizieren

Um von einer bestehenden Szene auszugehen, klicke im Editor auf „Duplizieren“ (auf dem Smartphone im Menü „•••“ oder indem du die Szene in der Liste wischst). Gladys fragt nach einem Namen und einem Symbol für die Kopie und erstellt sie dann. Zwei Szenen können nicht denselben Namen tragen.

## Szenen auf dem Smartphone

Unter 768 Pixeln Breite (oder bei einem quer gehaltenen Smartphone) zeigt Gladys seit Gladys 5.3.3 ein Layout, das für das Smartphone gemacht ist.

![Die Szenenliste und der Szenen-Editor auf dem Smartphone](../../../../../static/img/articles/gladys-assistant-5-3-3/03-scene-sheets-de.webp)

- **Die Liste**: ein Suchfeld, Tag-Chips und eine Zeile pro Szene mit ihrer letzten Ausführung und einem Button zum Starten. Wische eine Szene nach links, um sie zu deaktivieren (oder zu aktivieren) oder zu duplizieren.
- **Der Editor**: eine nummerierte Zeitleiste, „Wenn“ und dann „Dann“. Tippe auf einen Auslöser oder einen Schritt, um ihn in einem Panel zu bearbeiten, das vom unteren Bildschirmrand hochfährt. Die untere Leiste zeigt „Szene ausführen“ oder, wenn es Änderungen gibt, deren Anzahl mit „Testen“ und „Sichern“. Das Menü „•••“ bietet „Name, Symbol und Tags“, „Schritte neu anordnen“, „Duplizieren“ und „Szene löschen“.

## Keine Änderungen mehr verlieren

Der Editor warnt dich, wenn du ihn mit ungespeicherten Änderungen verlässt: „Speichern und verlassen“, „Ohne Speichern verlassen“ oder weiter bearbeiten. Gladys behält außerdem einen Entwurf deiner Änderungen im Browser. Wurde die Seite geschlossen oder die App vom Smartphone beendet, bevor du gespeichert hast, zeigt die Szene beim nächsten Öffnen ein Banner „Ungespeicherte Änderungen gefunden“ mit zwei Buttons: „Wiederherstellen“, um sie zurückzuholen, „Verwerfen“, um sie aufzugeben. Der Entwurf wird nur angeboten, wenn die Szene in der Zwischenzeit nicht anderswo gespeichert wurde.
