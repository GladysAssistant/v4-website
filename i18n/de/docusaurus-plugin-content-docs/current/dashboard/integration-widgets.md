---
id: integration-widgets
title: "Widgets von Integrationen"
description: "Community-Integrationen können eigene Widgets zum Gladys Assistant Dashboard hinzufügen: in der Widget-Auswahl finden, einrichten und häufige Fehler beheben."
sidebar_label: Integrations-Widgets
---

Seit Gladys 5.1 kann eine [Community-Integration](/de/docs/integrations/community-integrations) zusätzlich zu ihren Geräten eigene Widgets bereitstellen: eine Prognose der Solarerzeugung, die Reinigungskarte eines Saugroboters, das heutige Pollenrisiko... Diese Widgets werden wie die eingebauten zum Dashboard hinzugefügt.

![Vier von Community-Integrationen veröffentlichte Widgets auf einem Gladys-Dashboard](../../../../../static/img/articles/gladys-assistant-5-1/01-integration-widgets-en.webp)

Die Integration beschreibt nur, was angezeigt werden soll (Titel, Werte, Anzeigen, Statuslisten, ein Diagramm, Bilder, Buttons). Gladys übernimmt die Darstellung: Diese Widgets folgen daher wie jedes andere Widget dem Theme, dem Dunkelmodus, dem mobilen Layout und deiner Sprache. Eine Integration kann kein HTML und keine Skripte in dein Dashboard einschleusen.

Je nach Integration kann ein Widget Buttons haben. Manche führen eine Aktion direkt aus, andere fragen zuerst nach einer Bestätigung („... ausführen?“) oder öffnen ein kleines Formular, das du ausfüllst und mit „Senden“ abschickst.

## Voraussetzungen

Installiere eine Integration, die Widgets bereitstellt, und stelle sicher, dass sie läuft. Auf der Seite der Integration siehst du, welche Widgets sie anbietet.

## Konfiguration

Öffne das Dashboard und wechsle in den Bearbeitungsmodus. In der Widget-Auswahl werden die Widgets der installierten Integrationen in einem eigenen Abschnitt „Integrations-Widgets“ aufgelistet, mit dem Namen der Integration, die sie bereitstellt. Der allgemeine Ablauf der Bearbeitung ist auf [der Dashboard-Seite](/de/docs/dashboard/intro) beschrieben.

Wähle das Widget aus. Sein Editor zeigt Name, Symbol und Beschreibung des Widgets, die bereitstellende Integration (mit ihrem Status, falls sie nicht läuft) und dann:

- **Widget-Name (optional)**: der Titel der Karte. Standardmäßig der Name des Widgets.
- **Widget-Einstellungen**: die von der Integration deklarierten Einstellungen, falls sie welche hat (zum Beispiel welches Gerät, welches Haus, welche Region oder welcher Zeitraum). Das Formular wird von Gladys aus der Deklaration der Integration erzeugt. Lasse ein Feld leer, um seinen Standardwert zu verwenden.

Klicke auf „Speichern“, um zu übernehmen.

## Was das Widget bei Problemen anzeigt

- **„Diese Integration ist nicht mehr installiert.“**: Die Integration wurde deinstalliert. Das Widget bleibt im Dashboard: Bearbeite das Dashboard, um es zu entfernen, oder installiere die Integration erneut, um es unverändert zurückzubekommen.
- **„Die Integration ist gestoppt.“**: Starte die Integration. Ein Button „Integration öffnen“ führt zu ihrer Seite.
- **„Die Widget-Daten sind nicht verfügbar.“**: Die Integration hat nicht geantwortet. Nutze „Erneut versuchen“.
- **„Prüfen Sie die Einstellungen dieses Widgets.“**: Eine Einstellung ist ungültig, zum Beispiel nach einem Update der Integration. Bearbeite das Dashboard, um die Einstellungen zu korrigieren.
- **„Dieses Widget benötigt eine neuere Gladys-Version.“**: Aktualisiere Gladys.
- **„Derzeit nichts anzuzeigen.“**: Die Integration hat keinen Inhalt geliefert.

## Grenzen

- Eine Integration kann höchstens 5 Widgets bereitstellen.
- Die Größe eines Widgets ist begrenzt: höchstens 8 Komponenten, eine einzige Hauptkomponente (ein Diagramm, eine Liste oder ein Bild), 6 Wertekacheln und 4 Buttons. Gladys bestimmt die Reihenfolge der Anzeige.
- Die Einstellungen eines Widgets werden im Dashboard gespeichert und sind daher für alle Nutzer eines öffentlichen Dashboards sichtbar. Passwörter oder Tokens können keine Widget-Einstellungen sein.
