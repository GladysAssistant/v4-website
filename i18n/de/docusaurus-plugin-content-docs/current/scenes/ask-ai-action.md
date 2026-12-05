---
id: ask-ai-action
title: Frage die KI
description: "Nutze die Aktion „Frage die KI“ in einer Szene von Gladys Assistant, um eine Frage mit optionalem Kamerabild an die KI zu senden und ihre Antwort weiterzuverwenden."
sidebar_label: Frage die KI
---

Diese Aktion sendet eine Frage an die KI von Gladys und antwortet einem Benutzer mit der Antwort als Nachricht. Hängst du ein Kamerabild an, kann die KI sehen, was darauf zu sehen ist, und sogar entsprechend handeln. Die Antwort steht außerdem als Variable für die nächsten Aktionen der Szene bereit.

Du findest sie in der Aktionsauswahl in der Kategorie „Erweitert“ unter dem Namen „Frage die KI“.

## Voraussetzungen

Die Aktion nutzt den KI-Anbieter deiner Gladys-Instanz:

- **[Gladys Plus](/de/docs/plus/intro)** (Standard) oder
- eine **Integration als KI-Anbieter** (seit Gladys 5.3), ausgewählt unter `Integrationen / Künstliche Intelligenz` im Abschnitt „KI-Anbieter“. Mit einem eigenen Anbieter funktioniert die Aktion ohne Gladys-Plus-Abonnement.

Details findest du unter [Künstliche Intelligenz](/de/docs/integrations/openai). Ist kein Anbieter verfügbar, zeigt der Editor eine Einladung zum Abo von Gladys Plus.

## Felder

- **Meine Frage an die KI** (Pflichtfeld): der Text, der an die KI gesendet wird. Du kannst Variablen einfügen: Drücke `{{` im Feld, um eine Variable einzufügen, die von einer Aktion vor dieser oder vom Auslöser der Szene stammt.
- **Gladys wird antworten an** (Pflichtfeld): der Benutzer, der die Antwort erhält. Standardmäßig der erste Benutzer der Liste.
- **Senden über**: wohin die Antwort geliefert wird. Die Antwort bleibt immer in der Gladys-Konversation. „Alle konfigurierten Dienste“ (Standard) sendet sie zusätzlich an jeden vom Benutzer eingerichteten Nachrichtendienst, „Nur Gladys-Konversation“ behält sie in Gladys, oder du wählst einen einzelnen Nachrichtendienst.
- **Ein Kamerabild anhängen (optional)**: eine Kamera, deren neuestes Bild zusammen mit der Frage gesendet wird. Die KI kann es analysieren.

## Erzeugte Variable

| Variable | Inhalt |
| --- | --- |
| AI Antwort | Der Text der Antwort der KI |

Verwende sie in den nächsten Aktionen der Szene, zum Beispiel in „Nachricht senden“, „Auf einem Lautsprecher sprechen“ oder „Nur fortsetzen, wenn“. Siehe [Szenenvariablen](/de/docs/scenes/variables).

## Beispiel: die Kamera an der Haustür prüfen

1. Auslöser: Der Sensor der Haustür öffnet sich.
2. Füge eine Aktion „Frage die KI“ mit der Frage „Steht jemand an der Tür? Antworte in einem kurzen Satz.“ hinzu und hänge die Kamera der Haustür an.
3. Füge eine Aktion „Auf einem Lautsprecher sprechen“ mit der Variable „AI Antwort“ als Text hinzu, um die Antwort im Wohnzimmer zu hören. Siehe [Auf einem Lautsprecher sprechen](/de/docs/scenes/play-notification-action).

## Grenzen

- Die Szene übergibt der KI nur die Frage und das Bild, nicht die anderen Variablen der Szene. Schreibe alles, was sie wissen muss, mithilfe von Variablen in die Frage.
- Schlägt die Anfrage fehl (Anbieter nicht erreichbar, Zeitüberschreitung, keine verwertbare Antwort), stoppt die Szene nach der Aktion.
- Mit Gladys Plus sind Anfragen auf 3.000 Textanfragen und 500 Bildanfragen pro Monat und Konto begrenzt. Deinen Verbrauch siehst du auf der Seite der Integration Künstliche Intelligenz.
- Bei einem externen KI-Anbieter sieht der Anbieter die Frage und das Bild. Wähle ihn sorgfältig.
