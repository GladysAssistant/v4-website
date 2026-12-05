---
id: backups
title: "Gladys-Plus-Backups"
description: "So funktionieren die Gladys-Plus-Backups: tägliche verschlüsselte Backups, Inhalt, Backup-Schlüssel, Warnungen, Aufbewahrungsdauer und Wiederherstellung."
sidebar_label: Backups
---

Mit dem Tarif **Plus** (siehe [Gladys-Plus-Tarife](/de/docs/plus/plans)) sichert Gladys deine Instanz jeden Tag und speichert das Backup verschlüsselt bei Gladys Plus. Wenn deine Festplatte ausfällt oder du den Rechner wechselst, stellst du es mit wenigen Klicks wieder her.

## Wann Backups laufen

- Gladys erstellt **ein Backup pro Kalendertag**, in deiner Zeitzone. Jede Nacht läuft eine Prüfung (sie beginnt zwischen 2 und 4 Uhr) und startet das Backup nach einer zufälligen Verzögerung, damit nicht alle Instanzen gleichzeitig hochladen.
- Die Prüfung läuft außerdem einmal tagsüber und einige Minuten nach jedem Start: Ein aus irgendeinem Grund verpasster Tag (Stromausfall, kein Internet) wird nachgeholt.
- Du kannst selbst ein Backup starten: Gehe zu **Einstellungen > Backups** und klicke auf **„Jetzt sichern“**.

Backups laufen nur, wenn deine Instanz [mit Gladys Plus verbunden](/de/docs/plus/connect-gladys-plus) und dein Abo aktiv ist. Ist es ausgesetzt, sind die Backups bis zur Zahlung pausiert, siehe [Gladys-Plus-Tarife](/de/docs/plus/plans).

## Was ein Backup enthält

- **Die SQLite-Datenbank**: Benutzer, Häuser und Räume, Geräte, Szenen, Dashboards, Einstellungen der Integrationen...
- **Der Sensorverlauf**, aus DuckDB als Parquet-Dateien exportiert (mit ZSTD komprimiert).

Beides wird in einem einzigen Archiv zusammengefasst, das **mit deinem Backup-Schlüssel verschlüsselt** wird, bevor es dein Gladys verlässt. Gladys Plus speichert nur die verschlüsselte Datei: Es kann sie nicht lesen.

Nicht im Backup enthalten: Dateien, die außerhalb der Gladys-Datenbank liegen, etwa deine Node-RED-Flows oder die Daten von Matterbridge. Die Liste findest du unter [Gladys auf einen neuen Rechner umziehen](/de/docs/installation/migrate).

## Der Backup-Schlüssel

Die Backups werden mit einem Schlüssel verschlüsselt, den du in deinem Gladys speicherst: **Einstellungen > Gladys Plus**, Abschnitt **„Backup-Schlüssel“**. Gladys Plus kennt diesen Schlüssel nicht. **Ohne ihn lässt sich ein Backup nicht wiederherstellen**: Notiere ihn außerhalb von Gladys, zum Beispiel in einem Passwort-Manager.

Wenn du Gladys Plus von deiner Instanz trennst, wird der Schlüssel von der Instanz gelöscht: Speichere ihn vorher.

## Backup-Zustand und Warnungen

Wenn kein Backup gelingt, zeigt **Einstellungen > Backups** die Meldung **„Deine Backups schlagen fehl“**, mit dem Datum des letzten erfolgreichen Backups und dem letzten Fehler.

- Gladys versucht es jede Nacht und einige Minuten nach jedem Start erneut.
- Die Administratoren werden ab der **zweiten fehlgeschlagenen Nacht** im Gladys-Chat gewarnt, danach einmal pro Woche, solange es fehlschlägt.
- Einmal gewarnt, erfahren sie es, sobald ein Backup wieder gelingt.

Mehr Details findest du im Tab **„Aufgaben“** der Einstellungen.

## Wie lange Backups aufbewahrt werden

Gladys Plus bewahrt nicht jedes Backup für immer auf: Die **3 neuesten Backups** werden immer behalten, danach ein Backup pro Monat für die letzten 6 Monate. Ältere werden gelöscht.

## Maximale Größe

Das verschlüsselte Backup hat eine maximale Größe: Gladys Plus lehnt den Upload einer zu großen Datei ab. Das Backup schlägt dann fehl, und es gelten die oben beschriebenen Warnungen.

## Ein Backup wiederherstellen

Öffne in einer mit Gladys Plus verbundenen Instanz **Einstellungen > Backups**, klicke beim gewünschten Backup auf **„Backup wiederherstellen“** und auf **„Bestätigen“**. Gladys kehrt zum Stand dieses Backups zurück und startet neu: Alles, was sich seitdem geändert hat, geht verloren.

Klicke bei einer Neuinstallation auf dem Startbildschirm auf **„Gladys-Plus-Backup wiederherstellen“**, melde dich mit deinem Gladys-Plus-Konto an, gib deinen Backup-Schlüssel ein und wähle ein Backup. Das vollständige Vorgehen steht unter [Gladys auf einen neuen Rechner umziehen](/de/docs/installation/migrate).

Bei einer Wiederherstellung ersetzt Gladys die SQLite-Datenbank und baut dann den Sensorverlauf aus den Parquet-Dateien neu auf (die Wiederherstellung dieses Schritts wurde in Gladys 5.3.7 korrigiert).

Wenn die Wiederherstellung fehlschlägt, prüfe, ob der Backup-Schlüssel der ist, der beim Erstellen des Backups verwendet wurde: Du kannst ihn unter **Einstellungen > Gladys Plus** ändern.
