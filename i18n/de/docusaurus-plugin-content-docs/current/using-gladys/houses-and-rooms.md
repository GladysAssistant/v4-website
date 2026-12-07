---
id: houses-and-rooms
title: "Zuhause und Räume"
description: "Lege in Gladys Zuhause und Räume an, setze den Standort deines Zuhauses für Wetter und Sonnenaufgang und stelle Alarmcode und Scharfschaltverzögerung ein."
sidebar_label: Zuhause und Räume
---

Ein **Zuhause** enthält **Räume**, und jedes Gerät gehört zu einem Raum. Zuhause und Räume ordnen deine Geräte auf den Seiten [Geräte](/de/docs/using-gladys/devices) und [Aktivität](/de/docs/using-gladys/activity), in Dashboards und in Szenen. Der Standort des Zuhauses wird außerdem für das Wetter, für Sonnenaufgang und Sonnenuntergang und zur Erkennung genutzt, ob du zu Hause bist.

Du findest sie unter `Einstellungen / Zuhause`.

![Die Zuhause in den Einstellungen, mit einem geöffneten Zuhause](../../../../../static/img/docs/de/using-gladys/houses-and-rooms/houses-settings.webp)

## Die Liste der Zuhause

Die Seite listet deine Zuhause, mit der Anzahl der Räume, ob ein Standort gesetzt ist und ob ein Alarmcode festgelegt ist. Mit „Zuhause durchsuchen“ filterst du die Liste. Klicke auf „Neu“ („Zuhause erstellen“), um eines hinzuzufügen. Klicke auf ein Zuhause, um es zu öffnen.

Hast du noch kein Zuhause, lädt dich die Seite ein, das erste anzulegen.

## Ein Zuhause bearbeiten

Ein Zuhause hat mehrere Abschnitte.

**Identität**

- Der „Name“ des Zuhauses, 1 bis 40 Zeichen. Zwei Zuhause können nicht denselben Namen haben.

**Standort** (optional)

- Suche deine Adresse oder klicke auf die Karte, um das Zuhause zu platzieren. Die Adresssuche verwendet OpenStreetMap (Nominatim): Die eingegebene Adresse wird an diesen Drittanbieter gesendet.
- Auf dem Handy fragt „Meinen aktuellen Standort verwenden“ deinen Browser nach deiner Position, was nur über HTTPS funktioniert (zum Beispiel über [Gladys Plus](/de/docs/plus/intro)). Du kannst das Zuhause auch auf einer Vollbildkarte platzieren.

**Räume**

- Tippe einen Namen und klicke auf „Hinzufügen“, um einen Raum hinzuzufügen. Auf dem Handy kannst du aus einer Liste üblicher Räume (Wohnzimmer, Küche, Schlafzimmer ...) mit einem Tipp Räume hinzufügen.
- Ein Raumname ist 1 bis 40 Zeichen lang. Er muss in deiner gesamten Gladys-Instanz eindeutig sein, nicht nur in seinem Zuhause: Hast du mehrere Zuhause, hänge den Namen des Zuhauses an, um zwei „Küche“ zu unterscheiden.
- Klicke auf die Löschen-Schaltfläche neben einem Raum, um ihn zu entfernen. Der Raum wird gelöscht, wenn du das Zuhause speicherst. Seine Geräte bleiben erhalten, ohne Raum.

**Alarm**

- Der „Deaktivierungscode“, der den Alarm ausschaltet: ein numerischer Code mit 4 bis 8 Ziffern. Lass ihn leer, wenn du den Alarm nicht nutzt. Eine Schaltfläche zeigt oder verbirgt den Code.
- Die „Verzögerung vor Scharfschaltung des Alarms“: „Keine Verzögerung“, 5, 10, 15, 30 Sekunden oder 1 Minute. Sie gilt nur, wenn der Alarm von Hand scharf geschaltet wird, nicht aus einer Szene.

Wie du den Alarm im Dashboard nutzt, siehst du im [Alarm-Widget](/de/docs/dashboard/alarm).

Klicke auf „Zuhause speichern“, um deine Änderungen zu sichern. Auf dem Handy zeigt die Liste die Markierung „Nicht gespeicherte Änderungen“, wenn ein Zuhause ungespeicherte Änderungen hat.

## Ein Zuhause löschen

Klicke auf „Zuhause löschen“ und dann auf „Löschen des Zuhauses bestätigen“. Das Zuhause und alle seine Räume werden gelöscht, und das lässt sich nicht rückgängig machen.

## Verwandte Seiten

- [Geräte](/de/docs/using-gladys/devices)
- [Karten und Zonen](/de/docs/using-gladys/map)
- [Alarm-Widget](/de/docs/dashboard/alarm)
