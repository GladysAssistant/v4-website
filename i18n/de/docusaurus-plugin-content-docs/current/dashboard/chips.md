---
id: chips
title: "Status-Chips-Widget"
description: "Zeige im Gladys Assistant Dashboard eine kompakte Leiste mit Status-Chips an: einen Gerätewert, offene Türen und Fenster, den Alarmstatus oder den nächsten Kalendertermin."
sidebar_label: Status-Chips
---

Das Widget „Status-Chips“ ist eine kompakte Leiste aus Chips, zum Beispiel oben im Dashboard platziert. Jeder Chip zeigt eine Information auf einen Blick, und die Chips brechen auf kleinen Bildschirmen um, statt überzulaufen. Seit Gladys 5.0.

Ein Chip kann Folgendes zeigen:

- **Einen Gerätestatus**: den aktuellen Wert einer Gerätefunktion (eine Temperatur, die Solarerzeugung, ein Licht...), live aktualisiert. Die Beschriftung ist standardmäßig der Gerätename.
- **Übersicht der Öffnungen (Türen/Fenster)**: „Alles geschlossen“ oder die Anzahl offener Türen und Fenster (der Chip wird dann als Warnung hervorgehoben). Er zählt die Öffnungssensoren des gewählten Bereichs und aktualisiert sich live.
- **Alarmstatus**: den Alarmmodus eines Hauses: „Deaktiviert“, „Aktiviert“, „Teilweise aktiviert“ oder „Panik“.
- **Nächsten Kalendertermin**: den nächsten anstehenden Termin mit Datum innerhalb der nächsten 60 Tage. Gibt es keinen, zeigt der Chip „Kein anstehender Termin“.

![Ein Status-Chips-Widget oben auf einem Dashboard](../../../../../static/img/docs/de/dashboard/chips/chips-widget.webp)

## Voraussetzungen

Ein Chip braucht das, was er anzeigt: ein Gerät für einen Gerätestatus, Öffnungssensoren für die Öffnungsübersicht, einen in einem Haus konfigurierten Alarm für den Alarmstatus, einen Kalender mit Terminen für den nächsten Termin.

## Konfiguration

Öffne das Dashboard, wechsle in den Bearbeitungsmodus und füge das Widget „Status-Chips“ hinzu. Der allgemeine Ablauf der Bearbeitung ist auf [der Dashboard-Seite](/de/docs/dashboard/intro) beschrieben.

Klicke für jeden Chip auf „Chip hinzufügen“. Jeder Chip hat:

- **Was soll dieser Chip anzeigen?**: den Typ des Chips (siehe oben).
- Bei „Ein Gerätestatus“: die anzuzeigende **Gerätefunktion**.
- Bei „Übersicht der Öffnungen (Türen/Fenster)“:
  - **Haus**: beschränkt die Zählung auf die Räume dieses Hauses.
  - **Raum (optional, zur Eingrenzung)**: beschränkt die Zählung auf einen einzelnen Raum. Ohne Haus und Raum werden alle Öffnungssensoren deines Zuhauses gezählt.
- Bei „Alarmstatus“: das **Haus**, dessen Alarm angezeigt wird. Ein Haus ist erforderlich.
- Bei „Nächster Kalendertermin“:
  - **Kalender**: ein Kalender oder „Alle Kalender“.
  - **Nur Termine mit (optional)**: nur Termine, deren Name diesen Text enthält, werden berücksichtigt (zum Beispiel „Müll“).
- **Beschriftung (optional)**: der Text neben dem Wert. Beim nächsten Kalendertermin ersetzt die Beschriftung vorne den Terminnamen, und der Name wird dann zusammen mit dem Datum angezeigt.

Mit dem Papierkorb-Button eines Chips entfernst du ihn. Klicke auf „Speichern“, um zu übernehmen.

## Grenzen

Ein Widget fasst höchstens 20 Chips. Danach bittet dich der Editor, einen zu entfernen, bevor du einen neuen hinzufügst.
