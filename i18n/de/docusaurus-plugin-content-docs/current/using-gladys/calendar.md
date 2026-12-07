---
id: calendar
title: "Kalender"
description: "Die Seite Kalender zeigt die Ereignisse der mit Gladys verbundenen Kalender in der Monats-, Wochen-, Tages- oder Agendaansicht. So verbindest und nutzt du einen Kalender."
sidebar_label: Kalender
---

Die Seite **Kalender** zeigt in Gladys die Ereignisse deiner Kalender (Familienkalender, Schulferien, Müllabfuhr ...). Szenen können dann auf diese Ereignisse reagieren.

Du findest sie im Hauptmenü: `Kalender`.

![Die Seite Kalender in der Wochenansicht](../../../../../static/img/docs/de/using-gladys/calendar/calendar-page.webp)

## Einen Kalender verbinden

Gladys hat keine eigenen Kalender: Sie kommen über Integrationen vom Typ „Kalender“, etwa die [CalDAV-Integration](/de/docs/integrations/external/caldav) (Google, iCloud, Nextcloud, Fastmail ...) oder einen ICS-Feed. So siehst du deine Ereignisse:

1. Installiere eine Kalender-Integration aus dem Integrationskatalog (siehe [Community-Integrationen](/de/docs/integrations/community-integrations)).
2. Öffne sie und aktiviere sie im Abschnitt „Meine Kalender“ für dein Konto.

Jeder Benutzer aktiviert sein eigenes Konto. Ein anderes Mitglied des Haushalts kann auch einen seiner Kalender teilen: Er erscheint dann auf deiner Seite.

Solange kein Kalender verbunden ist, erklärt oben auf der Seite die Meldung „Noch kein Kalender verbunden“ den nächsten Schritt, mit einem Link zu den bereits installierten Kalender-Integrationen oder, für Administratoren, zum Katalog. Ein Benutzer ohne Administratorrechte wird gebeten, einen Administrator um die Installation zu bitten.

## Deine Ereignisse durchblättern

- Wechsle mit den Schaltflächen oben zwischen „Monat“, „Woche“, „Tag“ und „Agenda“. Gladys merkt sich die zuletzt benutzte Ansicht.
- Mit „Zurück“, „Weiter“ und „Heute“ bewegst du dich durch die Zeit.
- Jedes Ereignis hat die Farbe seines Kalenders. In der Monatsansicht zeigt ein Klick auf den Link „+N more“ alle Ereignisse eines vollen Tages.
- Die Seite aktualisiert sich von selbst, wenn ein Kalender synchronisiert wird.

Die Seite Kalender dient nur der Ansicht: Ereignisse erstellst und bearbeitest du im Kalenderdienst selbst (Google Kalender, Nextcloud ...), danach werden sie synchronisiert.

## Kalenderereignisse in Szenen nutzen

- [Eine Szene auslösen, wenn ein Kalenderereignis bevorsteht](/de/docs/scenes/calendar-event-is-coming-trigger)
- [Bedingung in einer Szene für ein Kalenderereignis](/de/docs/scenes/calendar-event-is-running-condition)
- [Aktion Kalenderereignisse](/de/docs/scenes/calendar-events-action)
