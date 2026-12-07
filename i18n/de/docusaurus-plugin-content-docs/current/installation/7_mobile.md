---
id: phone
title: "Gladys Assistant auf deinem Smartphone: Installation auf iPhone & Android"
description: "Nutze Gladys Assistant als App auf deinem Smartphone: Installiere die PWA auf iPhone und Android, mit sicherem Fernzugriff über Gladys Plus, Ende-zu-Ende-verschlüsselt."
sidebar_label: Auf deinem Smartphone
keywords:
  - gladys app
  - smart home app
  - hausautomation app
  - gladys ios
  - gladys android
  - fernzugriff smart home
---

import JsonLd from '@site/src/components/seo/JsonLd';

Gladys Assistant ist eine PWA ([Progressive Web App](https://en.wikipedia.org/wiki/Progressive_web_application)), also eine Webanwendung, die sich auf jedem Gerät installieren lässt: unter iOS, Android, macOS, Windows und Linux.

Da Gladys in deinem Heimnetzwerk läuft, ist Gladys standardmäßig nur erreichbar, wenn du dich in deinem lokalen Netzwerk befindest.

Wir bieten [Gladys Plus](/de/plus) an, einen Dienst, der den Datenverkehr von [plus.gladysassistant.com](https://plus.gladysassistant.com/) in dein lokales Netzwerk weiterleitet – vollständig Ende-zu-Ende-verschlüsselt für maximale Privatsphäre und ganz ohne Konfiguration.

Wenn du Gladys nur lokal oder mit deiner eigenen Domain nutzen möchtest, kannst du dieser Anleitung mit der Adresse deiner Gladys-Instanz folgen.

So sieht Gladys auf einem Smartphone aus: die Anmeldeseite von Gladys Plus und danach dein Dashboard, sobald Gladys als App installiert ist.

![Die Anmeldeseite von Gladys Plus und das Gladys-Dashboard auf einem Smartphone](../../../../../static/img/docs/en/installation/phone/gladys-plus-on-phone.jpg)

## Unter Android

Gladys auf einem Android-Smartphone oder -Tablet zu installieren ist super einfach.

1. Öffne [plus.gladysassistant.com](https://plus.gladysassistant.com/) in Chrome und melde dich mit deinem Gladys-Plus-Konto an.
2. Chrome bietet dir eventuell unten auf dem Bildschirm ein Banner an, um Gladys zu installieren: Tippe darauf.
3. Falls kein Banner erscheint, tippe oben rechts auf die drei Punkte, dann auf „App installieren“ (oder „Zum Startbildschirm hinzufügen“, je nach Chrome-Version) und bestätige.

Geschafft! Gladys hat jetzt ein eigenes Symbol auf deinem Startbildschirm und öffnet sich im Vollbild, wie eine native App.

## Unter iOS

Gladys auf einem iOS-Gerät (iPhone/iPad) zu installieren ist super einfach.

1. Öffne [plus.gladysassistant.com](https://plus.gladysassistant.com/) in Safari und melde dich mit deinem Gladys-Plus-Konto an.
2. Tippe auf die Teilen-Schaltfläche. In neueren iOS-Versionen findest du sie im Menü „⋯“ neben der Adressleiste.
3. Tippe auf „Zum Home-Bildschirm“.
4. Gib der App einen Namen und tippe auf „Hinzufügen“.

Geschafft! Gladys Plus befindet sich jetzt auf deinem Home-Bildschirm.

## Gladys auf dem Handy nutzen

Unter 768 Pixel Breite (oder auf einem Handy im Querformat) wechselt Gladys zu einem Layout für den Finger: große Touch-Flächen, Felder, bei denen das iPhone nicht hineinzoomt, nichts, was seitlich scrollt, nichts, was mit einem einzigen Tipp gelöscht wird, und eine Rückfrage, bevor du ungespeicherte Änderungen verlierst, auch bei der Zurück-Geste des Handys. Am Computer ändert sich nichts.

### Dashboard

Seit Gladys 5.3.6 ändert sich der Inhalt eines Dashboards direkt auf dem Dashboard, und jede Änderung wird sofort gespeichert, mit „Rückgängig“.

- Ein langer Druck auf ein Widget öffnet sein Menü: Geräte hinzufügen, umbenennen und neu ordnen, das Widget verschieben oder entfernen, das Layout bearbeiten.
- Das „+“ am unteren Bildschirmrand fügt ein Gerät oder ein Widget hinzu.
- Auf der Seite eines Geräts lässt dich „Zu einem Dashboard hinzufügen“ das Dashboard wählen.

Der Layout-Editor bleibt für das Layout: Eine Schaltfläche „Verschieben nach …“ verschiebt ein Widget in eine beliebige Spalte eines beliebigen Abschnitts, und „Neu ordnen“ klappt die Widgets zusammen, um ein langes Dashboard schnell umzubauen (seit Gladys 5.3.3). Bedienfelder fahren vom unteren Bildschirmrand hoch. Siehe [Dashboard](/de/docs/dashboard/intro).

### Szenen

Die Szenenliste hat eine Suche, Tag-Chips und eine Zeile pro Szene mit ihrem letzten Lauf und einer Schaltfläche zum Starten. Wische eine Szene nach links, um sie zu deaktivieren oder zu duplizieren. Der Editor ist eine nummerierte Zeitleiste („Wenn“, dann „Dann“), und jeder Auslöser, jede Aktion und jede Bedingung öffnet sich in einem Bedienfeld mit demselben Formular wie am Computer. Siehe [Szenen](/de/docs/scenes/intro).

### Geräte, Zuhause und Zonen

- Die Seite [Geräte](/de/docs/using-gladys/devices), die Geräteseiten und die Tabs „Geräte“ und „Erkennung“ der Integrationen zeigen eine Zeile pro Gerät. Ein Tipp öffnet das Gerät in einem Bedienfeld.
- [Zuhause und Räume](/de/docs/using-gladys/houses-and-rooms): Räume fügst du mit Vorschlägen üblicher Räume hinzu, „Meinen aktuellen Standort verwenden“ setzt das Zuhause, und den Alarmcode tippst du auf einem Ziffernblock.
- [Karten und Zonen](/de/docs/using-gladys/map): Die Karte füllt den Bildschirm. Tippe, um eine Zone zu setzen, ziehe sie zum Verschieben, ziehe ihren Griff zum Ändern der Größe. Zwei Schaltflächen setzen sie an deine Position oder auf dein Haus.

### Einstellungen

[Sitzungen](/de/docs/using-gladys/sessions), [Backups](/de/docs/using-gladys/backups), [Hintergrundaufgaben](/de/docs/using-gladys/background-jobs), [Systemeinstellungen](/de/docs/using-gladys/system-settings), Dienste und Open-API-Schlüssel sind Listen aus Zeilen. Eine Sitzung widerrufen, ein Backup wiederherstellen, den Host neu starten oder herunterfahren fragt vorher nach einer Bestätigung. Auch die Ersteinrichtung ist fürs Handy gemacht: fünf Vollbild-Schritte mit Fortschrittsbalken.

## Häufig gestellte Fragen

### Gibt es eine Gladys-App für iPhone und Android?

Gladys ist eine Progressive Web App. Du installierst sie also direkt aus deinem Browser statt aus einem App Store. Sobald sie auf deinem iPhone oder Android-Gerät zum Startbildschirm hinzugefügt ist, sieht sie aus und verhält sich wie eine native App – mit eigenem Symbol und Vollbildansicht.

### Kann ich von unterwegs mit meinem Smartphone auf Gladys zugreifen?

Ja, mit Gladys Plus. Standardmäßig antwortet Gladys nur in deinem lokalen Netzwerk, aber Gladys Plus leitet die Verbindung sicher weiter, sodass du dein Zuhause von überall steuern kannst – Ende-zu-Ende-verschlüsselt, ohne Portweiterleitung und ohne Konfiguration.

### Funktioniert Gladys sowohl unter iOS als auch unter Android?

Ja. Dieselbe Web-App lässt sich auf iPhone, iPad sowie Android-Smartphones und -Tablets installieren, aber auch unter macOS, Windows und Linux.

<JsonLd
  data={{
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Gibt es eine Gladys-App für iPhone und Android?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Gladys ist eine Progressive Web App. Du installierst sie also direkt aus deinem Browser statt aus einem App Store. Sobald sie auf deinem iPhone oder Android-Gerät zum Startbildschirm hinzugefügt ist, sieht sie aus und verhält sich wie eine native App – mit eigenem Symbol und Vollbildansicht.",
        },
      },
      {
        "@type": "Question",
        name: "Kann ich von unterwegs mit meinem Smartphone auf Gladys zugreifen?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ja, mit Gladys Plus. Standardmäßig antwortet Gladys nur in deinem lokalen Netzwerk, aber Gladys Plus leitet die Verbindung sicher weiter, sodass du dein Zuhause von überall steuern kannst – Ende-zu-Ende-verschlüsselt, ohne Portweiterleitung und ohne Konfiguration.",
        },
      },
      {
        "@type": "Question",
        name: "Funktioniert Gladys sowohl unter iOS als auch unter Android?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ja. Dieselbe Web-App lässt sich auf iPhone, iPad sowie Android-Smartphones und -Tablets installieren, aber auch unter macOS, Windows und Linux.",
        },
      },
    ],
  }}
/>
