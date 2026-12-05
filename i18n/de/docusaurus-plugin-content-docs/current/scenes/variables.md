---
id: variables
title: Szenenvariablen
description: "Verwende Variablen in Gladys-Assistant-Szenen: welche Schritte sie liefern, wie du sie in Nachrichten oder Berechnungen einfügst und welche Details ein Auslöser weitergibt."
sidebar_label: Variablen
---

Eine **Variable** ist ein Wert, den eine Szene von einer Stelle zur anderen mitnimmt: die von einem ersten Schritt gelesene Temperatur, der Name des Geräts, das die Szene gestartet hat, die Antwort der KI … Du kannst sie in den Text eines späteren Schritts einfügen oder in einer Bedingung oder Berechnung verwenden.

## Welche Schritte liefern Variablen?

Ein Schritt stellt seine Variablen **den Schritten nach ihm** zur Verfügung, nie denen davor:

- [Letzten Gerätestatus abrufen](/de/docs/scenes/get-last-device-state-action): „Letzter Gerätewert“.
- [Variable setzen](/de/docs/scenes/set-variable-action): die Variable, die du benannt hast.
- [Aktuelles Datum und Uhrzeit](/de/docs/scenes/current-date-time-action): „Aktuelles Datum und Uhrzeit“, „Aktuelles Datum“, „Aktuelle Uhrzeit“ und „Aktueller Zeitstempel“ (in Sekunden, in einer Berechnung verwendbar).
- [Kalenderereignisse](/de/docs/scenes/calendar-events-action): ein Zusammenfassungssatz, eine detaillierte Liste, die Anzahl der Ereignisse …
- [Die KI fragen](/de/docs/scenes/ask-ai-action): „AI Antwort“.
- [HTTP-Anfrage](/de/docs/scenes/http-request): der `status` der Antwort und die Schlüssel der JSON-Antwort.
- [Kalenderereignis läuft](/de/docs/scenes/calendar-event-is-running-condition): Name, Ort, Beschreibung, Beginn und Ende des Ereignisses.
- [Aktionen von Integrationen](/de/docs/scenes/integration-actions): die von der Integration deklarierten Ergebnisse.

Auch ein Auslöser kann Informationen weitergeben, siehe unten.

## Eine Variable einfügen

Tippe in einem Textfeld eines Schritts (Nachricht, SMS, HTTP-Anfrage, MQTT-Nachricht, Aktion „Die KI fragen“ …) `{{`. Die Liste der an diesem Schritt verfügbaren Variablen öffnet sich: Wähle eine aus. Sie erscheint dann unter ihrem Namen im Text und wird beim Ausführen der Szene durch ihren Wert ersetzt.

![Eine Variable in eine Nachricht einfügen](../../../../../static/img/docs/en/scenes/send-a-message-action/inject-variable-demo.png)

Variablen lassen sich auch in den Berechnungen der [Bedingung auf Variablen](/de/docs/scenes/continue-only-if-action) und der [Aktion Warten](/de/docs/scenes/wait-action) verwenden, siehe [mathematische Funktionen](/de/docs/scenes/math-functions).

## Vom Auslöser weitergegebene Variablen

Manche Auslöser geben Informationen an die Schritte der Szene weiter. Sie stehen in derselben `{{`-Liste, nummeriert nach dem Auslöser.

### Änderung des Gerätestatus

Seit Gladys 5.3.7 hat eine durch eine [Änderung des Gerätestatus](/de/docs/scenes/device-state-changed-trigger) gestartete Szene vier Variablen:

| Name in der Liste | Was sie enthält | Schreibweise |
| --- | --- | --- |
| Name des auslösenden Geräts | der Name des Geräts, dessen Funktion sich geändert hat | `{{triggerEvent.device.name}}` |
| Name der auslösenden Funktion | der Name dieser Funktion | `{{triggerEvent.deviceFeature.name}}` |
| Neuer Wert des Auslösers | der Wert, der die Szene ausgelöst hat | `{{triggerEvent.last_value}}` |
| Vorheriger Wert des Auslösers | der Wert unmittelbar davor | `{{triggerEvent.previous_value}}` |

So kann eine einzige Szene mehrere Türen überwachen und „Garagentor wurde gerade geöffnet“ senden, statt einer Szene pro Tür.

![Die Auslöser-Variablen in der Nachricht einer Szene](../../../../../static/img/articles/gladys-assistant-5-3-7/02-scene-variables-de.webp)

Gut zu wissen:

- Hat der Auslöser eine Dauer, startet die Szene, wenn der Timer abläuft: Der neue Wert ist der Wert zu diesem Zeitpunkt, der vorherige Wert der, der den Timer gestartet hat.
- Eine auf andere Weise gestartete Szene (der Button „Start“, ein anderer Auslöser) hat keine Auslöser-Variablen: Sie werden durch einen leeren Text ersetzt, und die Szene wird nicht gestoppt.
- Eine von einer anderen Szene gestartete Szene liest die Auslöser-Variablen der Szene, die sie gestartet hat.

### Weitere Auslöser

- [Kalenderereignis steht bevor](/de/docs/scenes/calendar-event-is-coming-trigger): Name, Ort, Beschreibung, Beginn und Ende des Ereignisses.
- [Auslöser von Integrationen](/de/docs/scenes/integration-triggers): die von der Integration deklarierten Details.
