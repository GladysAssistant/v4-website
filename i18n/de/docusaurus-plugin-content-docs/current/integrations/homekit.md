---
id: homekit
title: Gladys mit HomeKit verbinden und Siri nutzen
description: "Verbinde Gladys Assistant mit Apple HomeKit und steuere deine Geräte mit Siri: QR-Code scannen, Gladys als HomeKit-Bridge hinzufügen und deine Geräte importieren."
sidebar_label: HomeKit
---

## Auf Gladys-Seite

Um deine Gladys-Instanz mit HomeKit zu verbinden, öffne das Menü `Integrationen` und klicke auf `HomeKit`.

Dort findest du einen QR-Code, mit dem die Apple-Home-App Gladys als HomeKit-Bridge hinzufügen kann.

## Home-App

Öffne auf deinem iPhone, iPad oder iPod touch die App **Home**.

1. Tippe oben rechts auf das `+` und wähle dann `Gerät hinzufügen`.
2. Scanne den **QR-Code**, der auf der HomeKit-Integrationsseite in Gladys angezeigt wird.
3. Die App erkennt Gladys als **HomeKit-Bridge** und importiert automatisch alle kompatiblen Geräte.

Bei dieser Ersteinrichtung fragt dich die App, welchem Raum jedes Gerät zugeordnet werden soll. Du kannst einen bestehenden Raum auswählen oder einen neuen anlegen.

Jetzt kannst du **deine Geräte über die Home-App oder per Sprachbefehl mit Siri steuern** 🗣️✨

## Unterstützte Geräte

Gladys stellt jedes Gerät bereit, das mindestens eine für HomeKit bekannte Funktion hat:

- 💡 Glühbirnen (Ein/Aus, Helligkeit, Farbe, Farbtemperatur)
- 🔌 Steckdosen und Schalter (Ein/Aus) sowie Sirenen (als Schalter angezeigt)
- 🌡️ Temperatur-, Feuchtigkeits- und Helligkeitssensoren
- 🚪 Tür-/Fenster-, Bewegungs-, Anwesenheits-, Leckage-, Rauch-, Kohlenmonoxid- und Kohlendioxidsensoren
- 🌬️ Luftqualität: Der Luftqualitätsindex und die Dichten von PM2.5, PM10, NO2, O3 und SO2 werden in einem HomeKit-Luftqualitätssensor zusammengefasst
- 🔒 Schlösser
- 🔥 Thermostate (Zieltemperatur, Modus, Betriebszustand) und Klimaanlagen (Ein/Aus, Modus, Zieltemperatur)
- 🌀 Ventilatoren (Geschwindigkeit, Ein/Aus, Schwenken, Richtung)
- 🪟 Rollläden und Vorhänge
- 🔘 Tasten (einfacher, doppelter und langer Druck)
- 🔋 Batteriestand und Warnung bei schwacher Batterie
- 🚨 Der Alarm jedes Hauses (scharf, teilweise scharf, deaktiviert)

Funktionen eines Geräts, die HomeKit nicht kennt, werden ignoriert, der Rest des Geräts wird bereitgestellt. Ein Thermostat mit Temperatursensor zeigt die Temperatur im selben HomeKit-Zubehör an.

Wir ergänzen regelmäßig neue Gerätetypen auf Basis des Community-Feedbacks. Schlag deine gerne im [Gladys-Forum](https://community.gladysassistant.com/) vor!

## Neue Geräte nach der Erstkopplung hinzufügen

Wenn du in Gladys ein neues Gerät hinzufügst, nachdem du Gladys bereits mit HomeKit verknüpft hast:

- Ist das Gerät **kompatibel**, wird es automatisch in einem **Standardraum** zu HomeKit hinzugefügt. Du kannst es anschließend manuell in den richtigen Raum verschieben.
- **Erscheint** das neue Gerät **nicht**, starte die HomeKit-Integration über den Button `Neu laden` neu und warte ein paar Sekunden, bis die Bridge neu geladen ist.

## Auswählen, welche Geräte bereitgestellt werden

Standardmäßig stellt Gladys alle kompatiblen Geräte bereit. Um auszuwählen, welche in der Home-App erscheinen, wähle auf der HomeKit-Seite „Nur die ausgewählten Geräte bereitstellen“, wähle die Geräte in der Liste aus und klicke auf „Bereitgestellte Geräte speichern“. Der Alarm jedes Hauses steht in derselben Liste, mit dem Zusatz „Alarm“. Die HomeKit-Bridge startet automatisch neu, deine Kopplung bleibt erhalten.

Wähle „Alle kompatiblen Geräte bereitstellen“, um zum Standardverhalten zurückzukehren.

## Die Home-App findet Gladys nicht

Findet die Home-App die Gladys-Bridge nur schwer, kommt dein lokales Netzwerk möglicherweise schlecht mit der Art klar, wie sie angekündigt wird (mDNS). Ändere auf der HomeKit-Seite den mDNS-Advertiser: Zur Wahl stehen `avahi`, `bonjour-hap` (Standard), `ciao` und `resolved`. Klicke auf „Speichern“, warte einige Sekunden, bis der HomeKit-Dienst neu gestartet ist, und füge Gladys dann erneut in der Home-App hinzu.

## Die Bridge zurücksetzen

Besteht das Problem weiter, klicke auf der HomeKit-Seite auf „Zurücksetzen“. Gladys setzt die Bridge zurück: Du musst **die Gladys-Bridge aus der Home-App entfernen und erneut hinzufügen**, indem du den QR-Code scannst.

🛠️ Brauchst du Hilfe? Komm ins [Gladys-Community-Forum](https://community.gladysassistant.com/), wir helfen dir gerne weiter!
