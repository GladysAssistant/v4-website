---
id: backups
title: "Backups-Seite deiner Instanz"
description: "Die Seite Backups listet die verschlüsselten Gladys-Plus-Backups deiner Instanz: sofort sichern, mit einem Klick wiederherstellen und sehen, warum Backups fehlschlagen."
sidebar_label: Backups
---

Auf der Seite **Backups** der Einstellungen siehst du die Backups deiner Instanz und stellst eines wieder her. Gladys-Backups sind eine Funktion von [Gladys Plus](/de/docs/plus/intro): Diese Seite ist die Instanz-Seite davon. Zu Tarifen, Aufbewahrung und Speicherung der Backups siehe [Gladys-Plus-Backups](/de/docs/plus/backups).

Du findest sie unter `Einstellungen / Backups`. Nur Administratoren können sie öffnen.

![Die Liste der Backups in den Einstellungen](../../../../../static/img/docs/de/using-gladys/backups/backups-settings.webp)

## Bevor du anfängst

- Gladys Plus muss auf deiner Instanz eingerichtet sein (siehe [Gladys Plus verbinden](/de/docs/plus/connect-gladys-plus)). Sonst fordert dich die Seite auf, es im Tab „Gladys Plus“ einzurichten.
- Backups müssen in deinem Gladys-Plus-Tarif enthalten sein. Sonst fordert dich die Seite auf, auf einen höheren Tarif zu wechseln.

## Was Gladys sichert

Gladys erstellt alle 24 Stunden ein verschlüsseltes Backup deiner Instanz. Nur du kannst Backups entschlüsseln, mit dem Backup-Schlüssel aus dem Tab „Gladys Plus“ der Einstellungen. Bewahre diesen Schlüssel sicher auf: Ohne denselben Schlüssel lässt sich ein Backup nicht wiederherstellen.

## Die Liste der Backups

Die Seite listet jedes Backup mit Datum und Größe.

- „Jetzt sichern“ startet sofort ein Backup, ohne auf das nächste zu warten.
- Auf dem Handy ist jedes Backup eine Zeile: Tippe darauf, um es wiederherzustellen.

## Ein Backup wiederherstellen

1. Klicke beim gewünschten Backup auf „Backup wiederherstellen“ und dann auf „Bestätigen“. „Abbrechen“ bricht ab.
2. Gladys stellt es wieder her und startet neu: „Wiederherstellung des Backups läuft …“, dann „Gladys Assistant startet neu …“ wird angezeigt. Gladys kehrt zum Zustand des Backup-Datums zurück, und alles, was sich seitdem geändert hat, geht verloren.

Die Wiederherstellung funktioniert auf dieser Installation oder auf jeder neuen: Installiere Gladys, verbinde es mit demselben Gladys-Plus-Konto und stelle dann wieder her. Schlägt die Wiederherstellung fehl, prüfe, ob du denselben Backup-Schlüssel wie beim Backup verwendest, und lege den richtigen im Tab „Gladys Plus“ fest.

## Wenn Backups fehlschlagen

Ist seit einiger Zeit kein Backup mehr gelungen, zeigt die Seite „Deine Backups schlagen fehl“, mit dem Datum, seit dem kein Backup gelungen ist, dem Datum des letzten erfolgreichen Backups und dem letzten Fehler. Gladys versucht es jede Nacht und einige Minuten nach jedem Start erneut. Administratoren werden ab der zweiten fehlgeschlagenen Nacht im [Chat](/de/docs/using-gladys/chat) gewarnt, danach einmal pro Woche, solange es fehlschlägt, und erfahren es, sobald wieder ein Backup gelingt. Details zu jedem Versuch stehen unter [Hintergrundaufgaben](/de/docs/using-gladys/background-jobs).

## Verwandte Seiten

- [Gladys-Plus-Backups](/de/docs/plus/backups)
- [Gladys Plus verbinden](/de/docs/plus/connect-gladys-plus)
- [Systemeinstellungen](/de/docs/using-gladys/system-settings)
