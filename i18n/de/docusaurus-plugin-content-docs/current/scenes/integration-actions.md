---
id: integration-actions
title: Von Integrationen bereitgestellte Aktionen
description: "Nutze die Szenen-Aktionen, die Community-Integrationen zu Gladys Assistant hinzufügen: wo du sie findest, wie ihre Felder funktionieren und wie du ihre Ergebnisse verwendest."
sidebar_label: Integrations-Aktionen
---

Community-Integrationen können dem Szeneneditor eigene Aktionen hinzufügen, zum Beispiel „Schnappschuss aufnehmen“ für eine Kamera-Integration oder „Diese Räume reinigen“ für einen Saugroboter. Sie funktionieren wie die eingebauten Aktionen und sind seit Gladys 5.1 verfügbar.

## Wo du sie findest

In der Aktionsauswahl werden die Aktionen installierter Integrationen in einer Kategorie „Integrationen“ neben den eingebauten Kategorien aufgeführt. Die Kategorie erscheint nur, wenn mindestens eine installierte Integration eine Aktion bereitstellt. Sie wird in den Bedingungen eines „Wenn… Dann… Sonst“-Blocks oder einer Schleife nicht angeboten, da diese nur eingebaute Bedingungen akzeptieren.

Um weitere Aktionen zu erhalten, installiere eine Integration aus dem [Katalog der Community-Integrationen](/de/docs/integrations/community-integrations). Zu den Auslösern, die sie bereitstellen, siehe [Von Integrationen bereitgestellte Auslöser](/de/docs/scenes/integration-triggers).

## Felder

Die Felder werden von der Integration deklariert und unterscheiden sich daher von Aktion zu Aktion. Sie werden mit den Beschriftungen und Hilfetexten der Integration angezeigt, in deiner Sprache, wenn sie übersetzt ist. Pflichtfelder sind mit einem Stern markiert.

- **Textfelder** akzeptieren [Variablen](/de/docs/scenes/variables): Tippe `{{`, um Informationen des Auslösers oder Ergebnisse vorheriger Aktionen einzufügen.
- **Auswahllisten** können die Geräte der Integration oder die Häuser von Gladys anbieten.
- Zahlen, Schalter und andere Auswahlen funktionieren wie in den Einstellungen einer Integration.

Bleibt ein Pflichtfeld leer, kann die Szene nicht gespeichert werden: Gladys nennt das Feld und die Aktion.

## Ergebnisse

Manche Aktionen liefern Werte. Sie stehen unter der Aktion als „Ergebnisse, die in den folgenden Schritten verwendbar sind“, und du kannst sie in den nächsten Aktionen wie jede andere [Variable](/de/docs/scenes/variables) verwenden: Tippe `{{` und wähle sie aus. Läuft die Aktion in derselben Szene erneut (zum Beispiel in einer Schleife), werden ihre Ergebnisse ersetzt, nie zusammengeführt.

## Was passiert, wenn die Szene läuft

Gladys sendet die Aktion mit den Werten ihrer Felder an die Integration und wartet auf die Antwort. Antwortet die Integration nicht rechtzeitig oder meldet einen Fehler, schlägt nur diese Aktion fehl.

## Wenn die Integration entfernt oder gestoppt wird

Die Szene behält die Aktion, aber:

- Integration nicht mehr installiert: Die Aktion wird markiert mit „Diese Aktion stammt von einer Integration, die nicht mehr installiert ist. Sie schlägt fehl, bis die Integration erneut installiert wird.“;
- Integration gestoppt: „Die Integration ist gestoppt: diese Aktion schlägt fehl, bis sie läuft.“;
- die installierte Version stellt die Aktion nicht mehr bereit: „Diese Aktion wird von der installierten Version der Integration nicht mehr deklariert. Sie schlägt beim Ausführen der Szene fehl.“

In allen drei Fällen schlägt die Aktion beim Ausführen der Szene fehl. Installiere oder starte die Integration oder ersetze die Aktion.

## Grenzen

- Felder und Ergebnisse hängen von der Integration ab: Lies ihre Seite für Details.
- Ergebnisse sind einfache Werte (eine Kennung, eine Zahl, ein kurzer Text), nie ein Bild oder eine Datei.
