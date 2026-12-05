---
id: plans
title: "Gladys-Plus-Tarife: Lite und Plus"
description: "Gladys Plus gibt es in zwei Tarifen, Lite und Plus. Hier siehst du, was jeder Tarif enthält und was Gladys tut, wenn eine Plus-Funktion abgelehnt oder das Abo ausgesetzt wird."
sidebar_label: Tarife (Lite und Plus)
---

Gladys Plus gibt es in zwei Tarifen: **Lite** und **Plus**. Plus enthält alles aus Lite und fügt die Funktionen hinzu, die auf unserer Seite mehr Ressourcen brauchen (Backups, KI, Kameras...). Die Preise hängen von deiner Region ab, du findest sie auf der [Gladys-Plus-Seite](/de/plus/).

## Was jeder Tarif enthält

### Lite

- [Ende-zu-Ende-verschlüsselter Fernzugriff](/de/docs/plus/intro).
- Eine E-Mail-Benachrichtigung, wenn dein Gladys offline ist.
- [Google Home](/de/docs/integrations/google-home) und Amazon Alexa.
- Die [Open API](/de/docs/plus/open-api).
- Der [MCP-Server](/de/docs/integrations/mcp).
- Konten für die ganze Familie: [lade die Menschen in deinem Zuhause ein](/de/docs/plus/account).

### Plus

Alles aus Lite, und zusätzlich:

- [Tägliche verschlüsselte Backups](/de/docs/plus/backups).
- Kamera-Streaming aus der Ferne.
- Die [KI](/de/docs/integrations/openai) von Gladys Plus: der Chat, der Sprachassistent und die wöchentliche Zusammenfassung.
- Sprachausgabe (die Stimme von Gladys Plus) und Spracherkennung.
- Die Enedis-Integration (Stromverbrauch, Frankreich).

Eine KI- oder Sprachausgabe-Integration aus dem Integrationskatalog läuft lokal: Sie braucht kein Gladys-Plus-Abo.

## Wenn eine Plus-Funktion aufgerufen wird

Jede Plus-Funktion wird auf der Seite von Gladys Plus geprüft. Es gibt zwei verschiedene Ablehnungen:

- **Dein Konto ist im Lite-Tarif**: Die Funktion gehört einfach nicht zu deinem Tarif. Gladys Plus lehnt die Anfrage mit einem Fehler 403 ab. Nichts wird ausgesetzt, und deine Lite-Funktionen laufen weiter. Um sie zu nutzen, brauchst du den Plus-Tarif: siehe die [Gladys-Plus-Seite](/de/plus/).
- **Dein Plus-Abo ist nicht aktiv** (Zahlung fehlgeschlagen, Abo gekündigt): Gladys Plus antwortet mit einem Fehler 402, „Zahlung erforderlich“. Konten in einer Testphase gelten als aktiv.

## Was in Gladys passiert, wenn das Abo ausgesetzt ist

Wenn Gladys Plus auf eine Plus-Funktion mit 402 antwortet, markiert deine Instanz das Abo als ausgesetzt und merkt sich, seit wann (die Systemvariable `GLADYS_GATEWAY_PAYMENT_REQUIRED_SINCE`). Ab dann gilt:

- Gladys lehnt die Plus-Aufrufe lokal mit einem Fehler 402 ab, ohne Gladys Plus erneut zu kontaktieren. Zum Beispiel zeigen die Spracheingabe im Chat und das Widget Sprachassistent: „Dein Gladys-Plus-Abonnement ist ausgesetzt: Eine Zahlung ist erforderlich. Der Sprachassistent ist bis zur Zahlung pausiert.“
- Backups, die Enedis-Synchronisierung und die KI-Funktionen sind pausiert. Nichts geht verloren.
- Ein Hinweis „Gladys Plus ausgesetzt“ wird angezeigt, mit den Schaltflächen „Zahlungsmethode aktualisieren“ und „Abonnement prüfen“. Die Administratoren deines Gladys erhalten außerdem eine Nachricht.

Die Sperre wird automatisch aufgehoben: Deine Instanz prüft einmal am Tag erneut, und du kannst selbst auf „Erneut prüfen“ (oder „Abonnement prüfen“) klicken. Nach dem Zahlungseingang kann es einige Minuten dauern, bis er berücksichtigt wird. Sobald das Abo wieder aktiv ist, werden die Administratoren benachrichtigt und alles läuft weiter.

Wenn es ein Zahlungsproblem gibt, siehe [Konto und Abonnement](/de/docs/plus/account).
