---
id: devices
title: "Geräteseite: Geräte auflisten, exportieren und migrieren"
description: "Die Seite Geräte listet alle Geräte deiner Gladys-Instanz an einem Ort: suchen, filtern, sehr aktive Geräte erkennen, Verlauf als CSV exportieren und ein Gerät migrieren."
sidebar_label: Geräte
---

Die Seite **Geräte** listet **alle Geräte deiner Instanz** an einem Ort, unabhängig von ihrer Integration. Sie wurde in Gladys 4.86 hinzugefügt. Davor musstest du jede Integration einzeln durchgehen, um ihre Geräte zu sehen.

Du findest sie im Hauptmenü: `Geräte`.

![Die Seite Geräte mit der Geräteliste](../../../../../static/img/docs/de/using-gladys/devices/devices-page.webp)

## Ein Gerät finden

Jede Zeile zeigt den Gerätenamen und seinen Selektor, seinen Raum, seine Integration und ein Symbol pro Funktion. Die Anzahl der angezeigten Geräte steht unter dem Titel.

- **Suche**: Tippe einen Teil des Namens in „Geräte suchen“.
- **Raum**: Wähle einen Raum, „Alle Räume“ oder „Kein Raum“, um Geräte zu finden, die noch keinem Raum zugeordnet sind (siehe [Zuhause und Räume](/de/docs/using-gladys/houses-and-rooms)).
- **Integration**: Wähle eine Integration oder lass „Alle Integrationen“ stehen. Die Liste trennt „Native Integrationen“ und „Community-Integrationen“.
- **Sortierung**: „A - Z“ oder „Z - A“. „Aktivste zuerst“ wird zusätzlich angeboten, wenn Gladys die Statistiken hat (siehe unten).

## Ein Gerät bearbeiten

Klicke auf den Gerätenamen, um es in seiner Integration zu öffnen (bei Integrationen, die dafür eine Seite haben). Dort kannst du es umbenennen, seinen Raum, seine Funktionen oder seine Einstellungen ändern. Jede Integration hat ihre eigene Geräteansicht: siehe die Seite deiner [Integration](/de/docs/integrations/).

## Sehr aktive Geräte erkennen

Jeder im Verlauf gespeicherte Wert vergrößert die Datenbank. Wenn manche Geräte sehr viele Werte speichern, zeigt ein Banner, wie viele es sind und welchen Anteil des Verlaufs sie in den letzten Stunden ausmachen: Ein Gerät wird als „Sehr aktiv“ markiert, wenn eine seiner Funktionen in kurzer Zeit sehr viele Werte speichert. Mit „Nur diese Geräte anzeigen“ listest du sie auf, mit „Alle Geräte anzeigen“ kehrst du zurück.

Wenn du den Verlauf eines solchen Geräts nicht brauchst, deaktiviere ihn auf der Geräteseite in seiner Integration: Die Datenbank bleibt schlanker. Zur automatischen Bereinigung des Verlaufs siehe die [Systemeinstellungen](/de/docs/using-gladys/system-settings).

## Den Verlauf als CSV exportieren

Bei jedem Gerät, das einen Verlauf speichert, öffnet die Schaltfläche „Als CSV exportieren“ einen Dialog, um den Verlauf herunterzuladen und in einer Tabellenkalkulation auszuwerten.

1. Wähle die „Zu exportierende Funktionen“. Standardmäßig sind alle ausgewählt.
2. Wähle den „Zeitraum“, von „Von“ bis „Bis“. Standardmäßig die letzten 30 Tage. Das Enddatum ist eingeschlossen.
3. Klicke auf „Exportieren“. Ein Zähler zeigt, wie viele Werte exportiert wurden. Du kannst jederzeit abbrechen.

Ein Gerät, bei dem keine Funktion einen Verlauf speichert, hat keine Export-Schaltfläche.

## Ein Gerät zu einer anderen Integration migrieren

Mehrere eingebaute Integrationen sind [veraltet](/de/docs/integrations/deprecated-integrations), zugunsten einer [Community-Integration](/de/docs/integrations/community-integrations) oder eines anderen Anbindungswegs (MQTT, Zigbee2MQTT, Matter ...). Wenn du deine Geräte in der neuen Integration neu anlegst, verlierst du den Verlauf, die Szenen und die Dashboards, die sie verwenden. Die Schaltfläche **Migrieren** verschiebt all das mit einem Klick auf das neue Gerät.

Die Schaltfläche befindet sich an den Geräten der veralteten Integrationen, auf der Seite der Integration. So migrierst du ein Gerät:

1. Lege zuerst das Zielgerät in seiner neuen Integration an und lass es eine Weile laufen.
2. Klicke beim alten Gerät auf „Migrieren“ und wähle das „Zielgerät“: Jedes Gerät einer anderen Integration kommt infrage, gruppiert nach Integration und Raum.
3. Prüfe die „Zuordnung der Funktionen“: Gladys schlägt eine Zuordnung zwischen den Funktionen der beiden Geräte vor (gleiche Kategorie, gleicher Typ, gleiche Einheit). Passe eine Zeile an oder wähle „Nicht migrieren“, um eine Funktion auszulassen. Warnungen weisen darauf hin, wenn Typen oder Einheiten abweichen (die Werte werden ohne Umrechnung verschoben), wenn eine Funktion keine Zuordnung hat (ihr Verlauf wird gelöscht, und die Szenen und Dashboards, die sie verwenden, werden nicht aktualisiert) und wenn eine Szene, die auf dem alten Gerät Benachrichtigungen oder Musik abspielt, auf dem neuen möglicherweise nicht funktioniert.
4. Klicke auf „Migrieren und altes Gerät löschen“.

Gladys dann:

- verschiebt den Verlauf der zugeordneten Funktionen auf das Zielgerät. Haben beide Geräte im selben Zeitraum Werte aufgezeichnet, wird nur der Verlauf verschoben, der älter ist als der erste Wert des Zielgeräts, damit nichts doppelt gezählt wird;
- schreibt die Szenen und Dashboards aller Benutzer um, die das alte Gerät verwendet haben, ebenso die Energieverträge und Thermostat-Einstellungen, die darauf verwiesen;
- gibt dem Zielgerät den Raum des alten Geräts, falls das Zielgerät keinen hatte;
- löscht das alte Gerät.

Ein Bericht nennt die Anzahl der verschobenen Werte sowie der aktualisierten Szenen und Dashboards. Ein großer Verlauf kann dauern: Den Fortschritt siehst du unter [Hintergrundaufgaben](/de/docs/using-gladys/background-jobs). Bricht die Verbindung während der Migration ab, läuft sie auf dem Server weiter: Prüfe die Aufgabenseite und die Geräteliste, bevor du es erneut versuchst. Ein erneuter Lauf verschiebt nur, was noch übrig ist. Nur ein Administrator kann ein Gerät migrieren.

## Verwandte Seiten

- [Aktivität](/de/docs/using-gladys/activity)
- [Zuhause und Räume](/de/docs/using-gladys/houses-and-rooms)
- [Veraltete Integrationen](/de/docs/integrations/deprecated-integrations)
