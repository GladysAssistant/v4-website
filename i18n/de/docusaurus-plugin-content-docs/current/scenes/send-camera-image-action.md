---
id: send-camera-image-action
title: Kameraaufnahme senden
description: "Sende das aktuelle Bild einer Kamera mit einem Text aus einer Szene an einen Gladys-Benutzer, zum Beispiel wenn eine Tür geöffnet wird oder ein Bewegungsmelder auslöst."
sidebar_label: Kameraaufnahme senden
---

Diese Aktion nimmt beim Ausführen der Szene mit einer deiner Kameras ein Bild auf und sendet es zusammen mit einem Text an einen Benutzer. Typische Einsatzzwecke: sehen, wer geklingelt hat, ein Bild erhalten, wenn ein Bewegungsmelder in deiner Abwesenheit auslöst.

In der Aktionsauswahl findest du sie in der Kategorie „Nachrichten & Benachrichtigungen“ unter dem Namen „Kameraaufnahme senden“.

## Voraussetzungen

- Eine zu Gladys hinzugefügte Kamera, siehe [Kamera-Integration](/de/docs/integrations/camera).
- Um das Bild außerhalb der Gladys-Konversation zu erhalten, eine für den Benutzer konfigurierte Messaging-Integration (zum Beispiel Telegram).

## Felder

- **Benutzer** (Pflichtfeld): der Benutzer, der die Nachricht erhält. Standardmäßig ist der erste Benutzer der Liste ausgewählt.
- **Kamera** (Pflichtfeld): die Kamera, die das Bild aufnimmt. Standardmäßig ist die erste Kamera ausgewählt.
- **Senden über**: wo die Nachricht zugestellt wird. „Alle konfigurierten Dienste“ (Standard) sendet sie an alle vom Benutzer konfigurierten Nachrichtendienste. „Nur Gladys-Konversation“ behält sie in der Gladys-Konversation. Du kannst auch einen einzelnen Nachrichtendienst wählen. Die Nachricht bleibt immer in der Gladys-Konversation.
- **Nachricht** (Pflichtfeld): der Text, der mit dem Bild gesendet wird. Mit `{{` fügst du [Variablen](/de/docs/scenes/variables) des Auslösers oder vorheriger Aktionen ein.

Die Aktion erzeugt keine Variable.

## Beispiel

Eine Szene „Haustür geöffnet“, ausgelöst durch die Zustandsänderung eines Türsensors, mit einer Aktion „Kameraaufnahme senden“: Benutzer „Alice“, Kamera „Eingang“, Nachricht „Die Haustür wurde gerade geöffnet“.

## Grenzen

- Das Bild ist das Live-Bild der Kamera im Moment der Ausführung: Es ist keine Aufzeichnung dessen, was vorher passiert ist.
- Für eine reine Textnachricht ohne Bild nutze [Eine Nachricht senden](/de/docs/scenes/send-a-message-action).
