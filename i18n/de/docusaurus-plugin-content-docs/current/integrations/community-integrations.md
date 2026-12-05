---
id: community-integrations
title: "Community-Integrationen installieren und verwalten"
description: "Community-Integrationen in Gladys Assistant installieren, aktualisieren und deinstallieren: angeforderte Berechtigungen, Updates mit einem Klick, Tabs Überwachung und Protokolle."
sidebar_label: Community-Integrationen
keywords:
  - Gladys Community-Integrationen
  - externe Integration installieren
  - Integration aktualisieren
---

Community-Integrationen werden von Gladys-Nutzern außerhalb des Gladys-Kerns veröffentlicht. Jede ist ein kleines Programm in einem Docker-Container, den Gladys in einer isolierten Sandbox ausführt. Die Liste findest du unter [Alle Integrationen](/de/docs/integrations/), und du verwaltest sie im Bildschirm **Integrationen** von Gladys. Wenn du selbst eine bauen möchtest, lies den [Entwicklerleitfaden](/de/docs/dev/external-integrations/).

Nur ein Administrator kann Integrationen installieren, aktualisieren und deinstallieren.

## Eine Integration installieren

1. Öffne **Integrationen**, such die Integration im Katalog (Community-Integrationen tragen ein Community-Badge) und klicke auf ihre Karte.
2. Lies den Installationsbildschirm: Er zeigt alles, was die Integration deklariert und was du bestätigst (siehe nächster Abschnitt).
3. Klicke auf „Installieren“. Gladys lädt das Docker-Image, startet den Container und erzeugt die Oberfläche der Integration: ihre Tabs für Geräte, Erkennung und Konfiguration. Die Dokumentation der Integration erreichst du über den Link „Dokumentation“.

Um eine Integration zu installieren, die noch nicht im Katalog ist, klicke auf die Karte „Von GitHub installieren“, füge die „GitHub-Repository-URL“ ein und klicke auf „Installieren“. Gladys liest das Manifest des Repositorys und installiert es. Ist das Manifest ungültig, werden die genauen Fehler aufgelistet.

Wirkt eine Integration wie eine weitere Instanz einer bereits installierten, warnt dich Gladys: Zwei Instanzen können um dasselbe Cloud-Konto oder dieselben Geräte konkurrieren.

:::warning

Eine Community-Integration wird nicht vom Gladys-Team gepflegt und nicht geprüft. Sie läuft in einem isolierten Container, kann aber trotzdem auf das Netzwerk zugreifen: Installiere nur Integrationen, denen du vertraust. Sterne, Alter und letztes Update des Repositorys siehst du auf dem Installationsbildschirm.

:::

## Bei der Installation angeforderte Berechtigungen

Der Installationsbildschirm listet auf, was die Integration anfordert. Deklarierte Berechtigungen werden vor der Installation angezeigt, nie danach:

- **Zusätzliche Container**: Manche Integrationen starten weitere Container (eine Datenbank, eine Bridge ...). Der Bildschirm listet ihr Image, ihre Limits und die Ports, die sie auf deinem Rechner veröffentlichen.
- **Hardware**: Zugriff auf Hardware deines Rechners, etwa Coral-Beschleuniger, eine GPU oder Videogeräte. Für jede zeigt der Bildschirm, ob sie „Erkannt“ oder „Nicht erkannt“ ist, und du erlaubst oder verweigerst jeden Zugriff. Du kannst das später im Tab „Überwachung“ mit „Hardware speichern“ ändern: Gladys erstellt die betroffenen Container neu.
- **Anfragen zur Netzwerkerkennung**: die Netzwerkankündigungen (mDNS, SSDP ...), die Gladys im Namen der Integration mitschneidet. Alles andere kann sie nicht mitschneiden.
- **Wake-on-LAN-Zugriff**: die Berechtigung, Wake-on-LAN-Pakete in deinem lokalen Netzwerk zu senden.
- **Standort**: Zugriff auf die Koordinaten (Breiten- und Längengrad) der in Gladys konfigurierten Häuser.
- **Internet-Webhooks (Gladys Plus)**: Die Integration empfängt Ereignisse aus dem Internet über das Gladys-Plus-Relay. Das erfordert ein Gladys-Plus-Abonnement und einen Open-API-Schlüssel, den du in der Integration einträgst.

Je nach Typ zeigt der Bildschirm auch, was die Integration zu Gladys hinzufügt: Dashboard-Widgets, Szenen-Auslöser und -Aktionen, Energieverträge, einen Wetter-, Kalender- oder Sprachanbieter, einen Messaging-Kanal.

## Installierte Integrationen finden

Unter **Integrationen** listet der Menüeintrag „Installiert“ die auf deiner Instanz installierten Community-Integrationen mit ihrem Status. In den anderen Ansichten erscheint das Status-Badge nur, wenn etwas auffällt (Fehler, gestoppt ...).

## Eine Integration aktualisieren

Gladys aktualisiert nie von selbst: Du entscheidest, wann. Der Katalog wird stündlich neu erstellt und bis zu 30 Minuten zwischengespeichert, eine neue Version kann also bis zu 1 Std. 30 Min. brauchen, bis sie angeboten wird.

Ist ein Update verfügbar:

- erscheint im Header neben **Integrationen** ein Zähler und im Menü des Katalogs der Eintrag „Zu aktualisieren“;
- zeigt die Karte der Integration die installierte und die angebotene Version sowie eine Schaltfläche „Aktualisieren“. Das Update läuft an Ort und Stelle, und die Karte zeigt das Ergebnis;
- zeigt der Tab „Überwachung“ der Integration einen Hinweis mit der angebotenen Version.

Jede Versionsnummer verlinkt auf das Changelog der Integration auf GitHub.

Um alles mit einem Klick zu aktualisieren, öffne „Zu aktualisieren“ und klicke auf „Alle aktualisieren“. Die Integrationen werden nacheinander aktualisiert: Jeder Container startet mit seiner neuen Version neu. Lass den Katalog bis zum Ende geöffnet (du kannst die Ansicht wechseln, aber wenn du den Katalog verlässt, werden die restlichen Updates abgebrochen). Schlägt ein Update fehl, laufen die anderen weiter, und die fehlgeschlagenen werden aufgelistet, damit du sie öffnen und ihre Logs lesen kannst.

Verlangt die neue Version ein neueres Gladys, steht auf der Karte „benötigt Gladys“ mit der Version, und es gibt keine Schaltfläche „Aktualisieren“: Aktualisiere zuerst Gladys. Kann ein Update die neueste Version nicht installieren (ungültiges Manifest, Image noch nicht veröffentlicht), sagt dir Gladys, welche Version übersprungen wurde und warum.

### Update erzwingen

Weißt du, dass eine Version veröffentlicht ist, sie aber noch nicht angeboten wird, öffne den Tab „Überwachung“ und klicke auf „Update erzwingen“. Gladys prüft die neueste veröffentlichte Version, lädt das Docker-Image erneut und erstellt den Container neu. Das hilft auch, einen defekten Container wieder flottzumachen: Gibt es keine neuere Version, wird das Image der installierten Version erneut geladen.

## Tab Überwachung

Der Tab „Überwachung“ einer Integration (nur für Administratoren) zeigt:

- den Status des Containers und den von der Integration gemeldeten Verbindungsstatus;
- die installierte Version, das Docker-Image, das Repository und seit wann der Container läuft;
- die Schaltflächen „Starten“, „Stoppen“ und „Neu starten“;
- bei Integrationen mit zusätzlichen Containern: den Zustand jedes Containers, einen Link „Öffnen“ für jeden veröffentlichten Port und den Abschnitt „Hardware“;
- „Aktualisieren“ oder „Update erzwingen“ und „Deinstallieren“.

## Tab Protokolle

Jede Integration läuft in ihrem eigenen Container und hat eigene Logs, im Tab „Protokolle“: Klicke auf „Aktualisieren“, um sie neu zu laden, und wähle mit der Auswahl „Container“ die Logs eines zusätzlichen Containers. Um sie für Hilfe weiterzugeben, lies [Gladys Assistant Logs herunterladen](/de/docs/installation/logs/).

## Eine Integration deinstallieren

Öffne den Tab „Überwachung“, klicke auf „Deinstallieren“ und bestätige mit „Ja, deinstallieren“. Der Container und die Konfiguration der Integration werden entfernt. Die von ihr erstellten Geräte bleiben in Gladys, bis du sie löschst.

Gladys warnt dich, wenn die Deinstallation weitere Folgen hat: Die von einer Kalender-Integration erstellten Kalender werden gelöscht, von der Integration berechnete Energieverträge werden nicht mehr berechnet (ihre bisherigen Kosten bleiben erhalten), und der Assistent wechselt zurück zu Gladys Plus, wenn die Integration sein KI-Anbieter war.
