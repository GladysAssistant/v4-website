---
id: system-settings
title: "Systemeinstellungen"
description: "Die Seite System: Status und Updates von Gladys, Uhrenprüfung, Zeitzone, Aufbewahrung des Verlaufs, Datenbankreinigung, DuckDB-Migration, Logs, Systemnachrichten und Neustart."
sidebar_label: Systemeinstellungen
---

Die Seite **System** zeigt den Zustand der Maschine, auf der Gladys läuft, und fasst die Einstellungen zusammen, die die ganze Instanz betreffen. Nur Administratoren können sie öffnen.

Du findest sie unter `Einstellungen / System`.

![Der Reiter System der Einstellungen](../../../../../static/img/docs/de/using-gladys/system-settings/system-settings.webp)

## Status und Updates

Oben zeigt die Seite die Verbindung zu Gladys, die Festplattennutzung, die IP-Adresse des Hosts, die Betriebszeit, die Gladys-Version und, wenn die Maschine sie bereitstellt, die CPU-Temperatur.

Im Abschnitt „Operatives“:

- Gladys sucht selbst nach neuen Versionen. „Nach Updates suchen“ prüft sofort.
- Ist eine neue Version verfügbar, startet „Jetzt aktualisieren“ das Update über Watchtower: Nur der Gladys-Container wird aktualisiert, die anderen Container der Maschine bleiben unberührt. Gladys startet neu und ist einige Minuten nicht verfügbar. Die „Messages von Watchtower“ zeigen den Fortschritt.
- Wurde dein Container aus einem Image erstellt, das auf eine feste Version zeigt, kann sich Gladys nicht selbst aktualisieren: Die Seite sagt dir, welches Image du zum Neuerstellen des Containers verwenden sollst. Deine Daten liegen nicht im Container.
- Ist Gladys nicht mit Docker verbunden, weist die Seite darauf hin, dass Gladys mit dem Docker-Socket-Volume gestartet werden muss (siehe [Docker-Installation](/de/docs/installation/docker)).

Der Abschnitt „Container“ listet die Docker-Container der Maschine mit ihrem Status.

## Uhr

Gladys verlässt sich für geplante Szenen, Verlauf und Energie auf die Uhr der Maschine, auf der es läuft. Ist diese Uhr falsch, laufen geplante Szenen zur falschen Zeit, und Werte werden mit falschem Datum gespeichert.

Seit Gladys 5.3.3 vergleicht Gladys seine Uhr mit der Uhr des Geräts, das du benutzt. Ab 20 Sekunden Abweichung erscheint im Menü die Warnung „Die Uhrzeit von Gladys ist falsch“ mit einer Schaltfläche „Uhr prüfen“, und die Karte „Uhr“ dieser Seite zeigt die gemessene Abweichung und den Zustand der Zeitsynchronisation der Maschine. Gladys kontaktiert für diese Prüfung keinen externen Dienst.

- Ist die automatische Zeitsynchronisation der Maschine ausgeschaltet, klicke auf „Automatische Zeitsynchronisation aktivieren“: Die Uhr sollte innerhalb weniger Minuten korrigiert werden.
- Ist die Maschine bereits synchronisiert, geht wahrscheinlich die Uhr deines Geräts falsch.
- Bei einem Container (zum Beispiel LXC) ist es die Uhr der Host-Maschine: Prüfe dort die Zeitsynchronisation.

Starte Gladys nach der Korrektur der Uhr neu, damit geplante Szenen mit der richtigen Zeit neu berechnet werden. Mit „Erneut prüfen“ misst du die Abweichung erneut.

## Zeit und Netzwerk

- **Zeitzone**: wird von geplanten Szenen verwendet.
- **Lokale Adresse (mDNS)**: Gladys meldet sich im lokalen Netzwerk unter einem Namen an, und die Seite zeigt die Adresse, unter der Gladys erreichbar ist. Ändere den Namen, wenn mehrere Gladys-Instanzen in deinem Netzwerk laufen. Verwende nur Kleinbuchstaben, Ziffern und Bindestriche, höchstens 63 Zeichen. Die Änderung gilt sofort.

## Benachrichtigungen

- **Kanal für Systemnachrichten**: Gladys sendet eigene Nachrichten an Administratoren (Gladys-Update, fehlgeschlagene Sicherung, schwache Batterien, Gladys-Plus-Abonnement, wöchentliche KI-Zusammenfassung). Wähle, welcher Nachrichtenkanal sie erhält. Sie bleiben immer in der Gladys-Unterhaltung sichtbar, siehe [Chat](/de/docs/using-gladys/chat). Verfügbar seit Gladys 5.2.
- **Batteriestandswarnung**: Jeden Samstag um 9:00 Uhr sendet Gladys eine Nachricht an alle Administratoren, wenn der Batteriestand eines Geräts unter den gewählten Schwellenwert in Prozent fällt. Du kannst die Warnung ein- oder ausschalten.

## Verlauf und Daten

- **Gerätestatusverlauf behalten**: wie lange Gladys die Werte deiner Geräte aufbewahrt: 1 Woche, 1 Monat, 3 Monate, 6 Monate, 1 Jahr, 2 Jahre oder für immer. Ältere Werte werden gelöscht. Dieser Verlauf speist die Diagramme, die Seite [Aktivität](/de/docs/using-gladys/activity) und den [CSV-Export](/de/docs/using-gladys/devices).
- **Zeit bis zum Ablauf eines Zustands**: Anzahl der Stunden, nach denen der Zustand eines Sensors als „abgelaufen“ gilt und nicht mehr im Dashboard angezeigt wird.
- **SQLite-Datenbankreinigung**: „Datenbankreinigung starten“ entfernt alte gelöschte Daten physisch aus der SQLite-Datenbank, um Speicherplatz freizugeben. Es werden keine Daten gelöscht, aber Gladys ist bis zum Ende der Reinigung nicht verfügbar.

### Migration zu DuckDB

Die Werte deiner Sensoren liegen in einer eigenen Datenbank, DuckDB, die für den Verlauf schneller ist. Gladys migriert deine alten Daten automatisch und löscht sie nicht aus SQLite, um Verluste zu vermeiden. Die Karte „Migration zu DuckDB“ zeigt den Fortschritt mit der Anzahl der Werte in SQLite und in DuckDB. „Migration neu starten“ startet sie erneut, und „SQLite-Zustände löschen“ löscht die Werte aus SQLite, sobald die Migration abgeschlossen ist: Starte danach eine Datenbankreinigung, um Speicherplatz freizugeben. Die Migration, die Bereinigung verwaister Werte und andere lange Aufgaben erscheinen unter [Hintergrundaufgaben](/de/docs/using-gladys/background-jobs).

## Wartung

- **Logs herunterladen**: lädt eine Datei mit den letzten Logs des Gladys-Containers herunter (die letzten 20 MB), nützlich für eine Support-Anfrage. Siehe [Logs](/de/docs/installation/logs).
- **Host neu starten / herunterfahren**: startet die Maschine, die Gladys hostet, neu oder fährt sie herunter. Nach dem Herunterfahren stehen Gladys und alle Automatisierungen still, bis die Maschine wieder eingeschaltet wird. Es wird zuerst bestätigt. Das ist nicht auf jeder Installation verfügbar: Die Schaltflächen sind deaktiviert, wenn der Host es nicht erlaubt.

## Verwandte Seiten

- [Hintergrundaufgaben](/de/docs/using-gladys/background-jobs)
- [Backups](/de/docs/using-gladys/backups)
- [Fehlerbehebung](/de/docs/installation/troubleshooting)
