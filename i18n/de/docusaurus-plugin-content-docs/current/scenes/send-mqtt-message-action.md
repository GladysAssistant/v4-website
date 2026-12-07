---
id: send-mqtt-message-action
title: MQTT-Message senden
description: "Veröffentliche aus einer Gladys-Assistant-Szene eine MQTT-Message auf einem Topic, mit Variablen im Inhalt, um jedes Gerät oder Tool zu steuern, das auf deinen Broker hört."
sidebar_label: MQTT-Message senden
---

Diese Aktion veröffentlicht beim Ausführen der Szene eine Message auf einem MQTT-Topic. Nutze sie, um ein Gerät oder Tool zu steuern, das auf deinen MQTT-Broker hört und kein Gladys-Gerät ist. In der Aktionsauswahl findest du sie in der Kategorie „Erweitert“ unter dem Namen „MQTT-Message senden“.

## Voraussetzungen

Die [MQTT-Integration](/de/docs/integrations/mqtt) ist konfiguriert und läuft: Die Message geht über ihre Broker-Verbindung. Ist die Integration nicht verfügbar, tut die Aktion nichts und die Szene läuft weiter.

## Felder

- **Topic** (Pflichtfeld): das Topic, auf dem veröffentlicht wird, zum Beispiel `gladys/mein-topic`.
- **Message**: der Inhalt. Mit `{{` fügst du [Variablen](/de/docs/scenes/variables) des Auslösers oder vorheriger Aktionen ein. Die Message kann einfacher Text oder JSON sein.

Die Aktion erzeugt keine Variable.

## Beispiel

Die Temperatur eines Raums an ein anderes System senden: Füge eine Aktion „Gerätewert abrufen“ für den Sensor hinzu, danach eine Aktion „MQTT-Message senden“ mit dem Topic `home/living-room/temperature` und der Variable des Sensors als Message.

## Grenzen

- Beginnt die Message mit `{`, erwartet Gladys JSON. Ist es kein gültiges JSON, wird die Message trotzdem gesendet und eine Warnung ins Protokoll geschrieben: Meist deutet das auf eine Variable hin, die nicht aufgelöst werden konnte.
- Um auf eine auf einem Topic empfangene Message zu reagieren, nutze den [MQTT-Message-Auslöser](/de/docs/scenes/mqtt-message-trigger).
