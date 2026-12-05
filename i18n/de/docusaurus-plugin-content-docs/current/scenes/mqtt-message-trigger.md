---
id: mqtt-message-trigger
title: Auslöser „MQTT-Message empfangen“
description: "Starte eine Gladys-Assistant-Szene, wenn eine Message auf einem MQTT-Topic eintrifft, mit optionaler erwarteter Message und den Platzhaltern + und #."
sidebar_label: MQTT-Message empfangen
---

Der Auslöser „MQTT-Message empfangen“ startet eine Szene, wenn eine Message auf einem MQTT-Topic eintrifft. So kann ein selbstgebautes Gerät, ein Skript oder ein anderes System eine Szene in Gladys starten, indem es einfach eine Message veröffentlicht.

Du findest ihn in der Kategorie „Erweitert“ der Auslöser-Auswahl.

## Voraussetzungen

Die [MQTT-Integration](/de/docs/integrations/mqtt) muss installiert und mit deinem MQTT-Broker verbunden sein. Gladys hört über diese Verbindung auf das Topic des Auslösers.

## Einstellungen

- **Topic**: das MQTT-Topic, auf das gehört wird. Es kann MQTT-Platzhalter enthalten:
  - `+` steht für genau eine Ebene: `home/+/button` passt auf `home/kitchen/button` und `home/garage/button`.
  - `#` steht für alle übrigen Ebenen und darf nur die letzte Ebene sein: `home/#` passt auf `home/kitchen/button` und `home/garage/door/state`.
- **Message**: die Message, auf die die Szene wartet. Die Message muss exakt mit der eingegebenen übereinstimmen. Lasse das Feld leer, damit die Szene unabhängig von der Message läuft.

## Beispiel

Ein mit einem ESP8266 gebauter Taster veröffentlicht `pressed` auf dem Topic `home/doorbell`. So erhältst du dann eine Benachrichtigung in Gladys:

1. Erstelle eine Szene und füge einen Auslöser „MQTT-Message empfangen“ hinzu.
2. Gib das Topic `home/doorbell` und die Message `pressed` ein.
3. Füge eine Aktion hinzu, zum Beispiel [Nachricht senden](/de/docs/scenes/send-a-message-action).

Um in die andere Richtung, aus einer Szene heraus, eine Message zu veröffentlichen, siehe [MQTT-Nachricht senden](/de/docs/scenes/send-mqtt-message-action).

:::note
Die Szene muss aktiviert sein, damit sie läuft.
:::
