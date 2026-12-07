---
id: background-jobs
title: "Hintergrundaufgaben"
description: "Die Seite Aufgaben listet, was Gladys im Hintergrund ausführt (Backups, Datenbereinigung, Migrationen, Energieberechnungen), mit Status, Fortschritt und Fehlern, um nachzuvollziehen, was passiert ist."
sidebar_label: Hintergrundaufgaben
---

Die Seite **Hintergrundaufgaben** listet, was Gladys selbst im Hintergrund ausführt: Backups, Datenbankreinigung, Geräte-Migrationen, Berechnung der Energiekosten ... Sie ist etwas technischer als der Rest von Gladys. Komm hierher, wenn etwas nicht stimmt und du wissen willst, was passiert ist.

Du findest sie unter `Einstellungen / Aufgaben`. Nur Administratoren können sie öffnen.

![Die Hintergrundaufgaben in den Einstellungen](../../../../../static/img/docs/de/using-gladys/background-jobs/background-tasks-settings.webp)

## Die Liste

Die Aufgaben sind nach Aktualität sortiert, die neueste zuerst, 15 pro Seite: Mit „Zurück“ und „Weiter“ blätterst du. Jede Zeile zeigt:

- den „Typ“ der Aufgabe, zum Beispiel „Gladys-Plus-Backup“, „Datenbank reinigen“, „DuckDB migration“, „Geräte-Migration“ oder die Enedis-Synchronisation;
- Details, wenn die Aufgabe welche hat: das betroffene Gerät, die Anzahl verschobener oder gelöschter Werte, die Dauer, den aktuellen Schritt einer Migration;
- den „Status“: ein grünes „Erfolgreich“, ein rotes „Fehlgeschlagen“ oder den Fortschritt in Prozent, solange die Aufgabe läuft.

Eine fehlgeschlagene Aufgabe zeigt ihre Fehlermeldung. Eine Aufgabe, die mit der Meldung „Gladys Assistant wurde neu gestartet, während diese Aufgabe noch lief“ gelöscht wurde, ist nicht unbedingt fehlgeschlagen: Sie wurde durch einen Neustart unterbrochen, was normal ist.

## Was du hier siehst

- **Gladys-Plus-Backups**: eine Aufgabe pro Versuch, mit dem Fehler eines fehlgeschlagenen Backups. Siehe [Backups](/de/docs/using-gladys/backups).
- **Bereinigung und Aggregation der Gerätewerte**: die stündliche, tägliche und monatliche Aggregation der Sensoren, das Löschen von Werten, die älter sind als die in den [Systemeinstellungen](/de/docs/using-gladys/system-settings) eingestellte Aufbewahrungsdauer, und die Bereinigung verwaister Werte.
- **Datenbankaufgaben**: die SQLite-Reinigung, die DuckDB-Migration und das Löschen der SQLite-Werte, gestartet über die [Systemeinstellungen](/de/docs/using-gladys/system-settings).
- **Geräte-Migration**: der Fortschritt einer [Geräte-Migration](/de/docs/using-gladys/devices), Schritt für Schritt. Bricht deine Verbindung während einer Migration ab, läuft sie weiter: Verfolge sie hier.
- **Energie**: die Berechnung von Energiekosten, Verbrauch und Erzeugung.
- **Integrationen**: zum Beispiel die Zigbee2MQTT- und Matter-Backups, die Installation von Zigbee2MQTT oder die Enedis-Synchronisation.

## Verwandte Seiten

- [Systemeinstellungen](/de/docs/using-gladys/system-settings)
- [Backups](/de/docs/using-gladys/backups)
- [Geräte](/de/docs/using-gladys/devices)
