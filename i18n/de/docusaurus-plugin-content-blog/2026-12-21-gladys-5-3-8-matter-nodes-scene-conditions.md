---
title: "Gladys Assistant 5.3.8: Matter-Geräte mit lesbaren Namen und Szenen, die zeigen, was sie prüfen"
description: "Gladys 5.3.8 gibt Matter-Geräten lesbare Namen, einen Steckbrief pro Gerät mit Netzwerk, Controllern und Geräten, und einen Status „Nicht verfügbar“, wenn ein Gerät offline geht. Im mobilen Szenen-Editor zeigt ein Wenn / Dann / Sonst-Block jetzt, was seine Bedingungen prüfen, und die Tarifstufen der Energie erscheinen in deiner Sprache."
authors: cicoub13
image: /img/presentation/gladys-assistant-5-3-8-de.jpg
slug: gladys-5-3-8-matter-nodes-scene-conditions
---

Hallo zusammen!

Heute gibt es eine neue Gladys-Version, die 5.3.8 🎉

Das große Thema dieses Releases ist **Matter**: Geräte bekommen beim Koppeln jetzt **lesbare Namen**, jedes Matter-Gerät hat **seinen eigenen Steckbrief** (Netzwerk, Signal, Controller, Geräte), und Gladys zeigt endlich an, wenn ein Gerät **nicht verfügbar** ist.

Im mobilen Szenen-Editor **zeigt ein Wenn / Dann / Sonst-Block jetzt, was seine Bedingungen prüfen**, und der Strompreis zeigt **die Tarifstufen in deiner Sprache**. Dazu kommt eine ganze Reihe kleiner optischer Korrekturen auf dem Smartphone.

![Der Steckbrief einer Matter-Bridge, ein Wenn / Dann / Sonst-Block, der seine Bedingungen anzeigt, und der Strompreis an einem roten Tempo-Tag, auf dem Smartphone](../../../static/img/articles/gladys-assistant-5-3-8/00-hero-de.webp)

{/* truncate */}

## Matter: lesbare Namen, ein Steckbrief pro Gerät und ein Status „Nicht verfügbar“

### Lesbare Namen

Bisher hieß ein frisch gekoppeltes Matter-Gerät so etwas wie `OnOff - 1`. Gladys schlägt jetzt einen Namen vor, der aus dem Produkt und der Rolle jedes Teils gebildet wird, in deiner Sprache: „Wohnzimmer-Steckdosenleiste – Steckdose 2“, „Bürosensor – Luftfeuchtigkeit“ oder einfach „Flurlampe“, wenn das Produkt nur ein Gerät enthält. Ein Gerät hinter einer Bridge bekommt seine eigene Bezeichnung.

**Aktualisieren** und **Vorhandenes Gerät aktualisieren** behalten auch die Namen der Funktionen, die schon in Gladys sind, statt sie zu überschreiben. Bestehende Geräte werden nie umbenannt.

### Deine Matter-Geräte, so wie du sie kennst

Der Tab **Einstellungen** von Matter listet die gekoppelten Geräte (die „Knoten“) jetzt als Zeilen auf: ihr Netzwerk, Name, Marke und Produkt, Firmware, die Anzahl der Gladys-Geräte, die sie enthalten, und ob sie verbunden oder offline sind.

![Die Matter-Knoten in den Einstellungen: eine Steckdosenleiste und ein Sensor über Thread, eine Hue Bridge über Ethernet und ein WLAN-Zwischenstecker, der offline ist](../../../static/img/articles/gladys-assistant-5-3-8/01-matter-nodes-de.webp)

Ein Klick auf eine Zeile öffnet ihren Steckbrief:

- **Status und letzter Kontakt**, aktualisiert, solange der Steckbrief offen ist.
- **Das Gerät**: Hersteller, Produkt, Firmware, Hardwareversion, Seriennummer.
- **Das Netzwerk**: WLAN, Thread oder Ethernet, Signalqualität, Thread-Rolle und -Kanal, Stromversorgung, IP-Adressen.
- **Die Controller mit Zugriff**: Gladys und die anderen Apps, mit denen das Gerät geteilt ist (Apple Home, Google Home…).
- **Seine Geräte** mit ihrer Verfügbarkeit, und bei einer Bridge **die Geräte dahinter**, erreichbar oder nicht.

Unten im Steckbrief gibt es drei Aktionen: **Identifizieren** (das Gerät blinkt oder piept 15 Sekunden lang, praktisch, um herauszufinden, welcher Stecker welcher ist), **Mit einer anderen App teilen** (ein 15-minütiges Kopplungsfenster mit QR-Code und manuellem Code, um das Gerät zu Apple Home, Google Home, Alexa oder SmartThings hinzuzufügen, während Gladys es weiter steuert) und **Diesen Knoten entfernen**.

Der Baum der Endpunkte und Cluster sowie der JSON-Export sind für Neugierige weiterhin da: hinter einem Schalter **Expertenmodus**.

![Der Steckbrief einer Thread-Steckdosenleiste mit Signal, Thread-Rolle und Controllern, und der Steckbrief einer Bridge mit einem Gerät, das sie nicht erreicht](../../../static/img/articles/gladys-assistant-5-3-8/02-matter-sheet-de.webp)

### Nicht verfügbare Geräte

Gladys überwacht jetzt jedes Matter-Gerät. Wenn eines offline geht oder eine Bridge meldet, dass sie eines ihrer Geräte nicht mehr erreicht, wird das Gerät in den Matter-Seiten live als **Nicht verfügbar** angezeigt, mit dem Grund. Ein Befehl an dieses Gerät wird sofort mit einer Fehlermeldung abgelehnt, statt ins Leere zu warten.

Eine kurze Neuverbindung lässt das Gerät nicht flackern: Gladys wartet 30 Sekunden, bevor es als nicht verfügbar gilt. Und der letzte Kontakt bleibt auch nach einem Neustart von Gladys erhalten. Das Dashboard zeigt diesen Status noch nicht an.

Ebenfalls bei Matter: Ein batteriebetriebener Helligkeitssensor, der seinen Wert noch nicht kennt, meldet nicht mehr **1 Lux**, ein „stockdunkel“, das deine Dunkelheits-Szenen grundlos auslösen konnte.

## Szenen: Ein Wenn / Dann / Sonst-Block zeigt, was er prüft

Im mobilen Szenen-Editor zeigte die Kopfzeile eines **Wenn / Dann / Sonst**-Blocks (oder eines **Solange**-Blocks) nur den Typ seiner Bedingungen: „Zeitbedingung“, „Nur fortsetzen, wenn“… Man musste den Block öffnen, um zu wissen, was er wirklich prüft.

Die Kopfzeile zeigt jetzt ihre Bedingungen, eine Zeile pro Bedingung: die erste allein, die folgenden mit dem **UND** des Blocks davor:

- `Zwischen 06:30 und 22:30 · Mo → Fr`
- `UND Living room sensor (Temperature) < 19 °C`
- `UND Wenn das Zuhause nicht leer ist · Home`

![Eine Szene mit einem Wenn / Dann / Sonst-Block, dessen Kopfzeile seine drei Bedingungen anzeigt, im mobilen Editor](../../../static/img/articles/gladys-assistant-5-3-8/03-scene-conditions-de.webp)

Die Zusammenfassungen sind überall klarer, auch am Computer: Eine Zeitbedingung zeigt `Zwischen 06:00 und 20:00`, `Nach 06:00` oder `Vor 20:00`, die Tage sind kurz (`Mo → Fr`, `Jeden Tag`), eine Bedingung auf Variablen mit mehreren Zeilen zeigt `… ODER +1` (ihre Zeilen werden mit ODER verknüpft), und eine Zeitplan-Bedingung sagt, ob sie prüft, dass man innerhalb oder außerhalb der Zeitfenster ist.

Zwei Szenen-Korrekturen kommen dazu:

- **Licht umschalten**: Ein Licht, das nie seinen Zustand gemeldet hatte (eine offline gekoppelte Lampe, ein MQTT-Licht ohne seine erste Nachricht), blieb beim Umschalten aus. Es geht jetzt an, wie es ein Schalter schon tat.
- **Auslöser „für N Minuten“**: Wenn das Gerät während der Wartezeit gelöscht oder neu gekoppelt wurde, konnte der Auslöser bis zum Neustart von Gladys hängen bleiben. Er startet jetzt wieder normal.

## Energie: die Tarifstufen in deiner Sprache

Das Widget **Strompreis** zeigte die Tarifstufe so an, wie sie im Vertrag gespeichert ist, auf Englisch: `red off-peak` für einen Tempo-Vertrag. Die Stufen der Vertragsvorlagen erscheinen jetzt in deiner Sprache: **Rot HT**, **Rot NT**, **Blau NT**, **Nebenzeit**… im Badge des Widgets, neben dem nächsten Preis und in der Vorschau des Vertragsassistenten.

![Das Energie-Dashboard mit dem Strompreis an einem roten Tempo-Tag und seiner Tarifstufe](../../../static/img/articles/gladys-assistant-5-3-8/04-energy-price-de.webp)

Nur die Anzeige ändert sich: Deine Verträge, Szenen und die API behalten dieselben Werte. Eine Bezeichnung, die du selbst umbenannt hast, wird so angezeigt, wie du sie geschrieben hast. Danke an das Community-Mitglied, das [im Forum danach gefragt hat](https://community.gladysassistant.com/t/libelles-des-tarifs-dans-la-langue-de-l-utilisateur-bleu-hc-plutot-que-blue-off-peak/11564)!

**EDF Tempo**: Die Farbe des nächsten Tages landet jetzt im Tempo-Kalender, sobald sie angekündigt ist. Bisher kam sie erst am Folgetag an: Am Vorabend zeigte das Widget den blauen Nebenzeit-Preis als nächsten Preis, und von 6 Uhr bis zur Ankündigung war der aktuelle Preis falsch, sodass eine Szene, die auf den roten Hauptzeit-Preis wartete, gegen 11:30 Uhr statt um 6 Uhr startete. Die Kosten stimmten am Ende, aber nicht der zwischenzeitlich angezeigte Preis. Siehe die [Dokumentation zum Energie-Monitoring](/de/docs/integrations/energy-monitoring), um deinen Vertrag einzurichten.

## Kleine optische Korrekturen auf dem Smartphone

Eine Reihe kleiner optischer Fehler, die im Forum gemeldet wurden, ist behoben:

- **Aktivität**: Das Datumsfeld war auf dem iPhone eine leere Pille. Es hat jetzt ein Kalender-Icon und die Beschriftung „Datum“.
- **Geräte**: Die Filter sind wieder bündig, wenn sie umbrechen, und die Such- und Sortier-Icons sind im hellen Modus sichtbar. Die erste und letzte Kachel der Liste sind abgerundet wie die anderen.
- **Integrationen**: Die Sortierung ist eine Pille, wie überall sonst.
- **Dashboard**: Ein Geräte-Widget ohne Namen hat über und unter seinen Zeilen gleich viel Abstand.
- **Chip-Leisten** (Filter der Aktivität, Einstellungsmenü, Tabs einer Integration): Die Chips springen nicht mehr, wenn beim Scrollen ein Pfeil erscheint oder verschwindet.

![Die Aktivitätsseite mit ihrem Datumsfeld und die Geräteseite mit ihren bündigen Filtern, auf dem Smartphone](../../../static/img/articles/gladys-assistant-5-3-8/05-visual-fixes-de.webp)

Danke an das Community-Mitglied, das sie [im Forum aufgelistet hat](https://community.gladysassistant.com/t/petites-corrections-graphiques/11773)!

Auch die **Messuhren in den Widgets externer Integrationen** sind korrigiert: Der Wert ist jetzt im Bogen zentriert, und ein langer Wert (`1 250 W`) wird verkleinert, damit er hineinpasst, statt überzulaufen. Danke an das Community-Mitglied, das [danach gefragt hat](https://community.gladysassistant.com/t/demande-amelioration-des-jauges-des-integrations-externes/11740)!

## Außerdem

- **Gerätesuche**: Sie ignoriert jetzt Akzente und Umlaute. `strasse` findet „Straße“, `eclairage` findet „Éclairage salon“ und `coeur` findet „Cœur de maison“. Das funktioniert im Geräte-Tab jeder Integration, auf der Geräteseite, im Live-Verlauf und in der Szenensuche.
- **Gladys Plus**: Die Karte **Uhr** unter **Einstellungen → System** zeigte über Gladys Plus immer einen Fehler, obwohl sie lokal funktionierte. Behoben, danke an das Community-Mitglied, das [es gemeldet hat](https://community.gladysassistant.com/t/erreur-horaire-sur-un-capteur-sonoff/11698)!
- **Gladys Plus**: Die Benutzerseite, die Einladung und die Preisseite sagen es jetzt klar: **ein Abonnement pro Zuhause**, und die Konten deines Haushalts sind ohne Aufpreis inbegriffen. Ein Familienmitglied muss sein Konto über den Link in der Einladungs-E-Mail erstellen: Eine Registrierung auf der Website legt ein separates Konto mit eigenem Abonnement an.
- **Externe Integrationen**: Ein Passwort in einer URL (zum Beispiel der Stream `rtsp://benutzer:passwort@…` einer Kamera) wird in den technischen Parametern des Geräts verborgen: `rtsp://admin:••••••@192.168.1.10:554/…`. Der gespeicherte Wert ändert sich nicht.
- **Externe Integrationen**: Eine Widget-Karte lädt ihren Inhalt jetzt neu, wenn die Live-Verbindung zurückkommt (ein Computer oder Tablet wacht auf, eine Netzwerkunterbrechung), statt bis zu einer Stunde veraltet zu bleiben.
- **Bluetooth**: eine kleine Korrektur bei der Kodierung der Werte, heute ohne sichtbare Änderung.

Das sind 17 Pull-Requests seit Version 5.3.7.

## Danke an die Mitwirkenden

Ein großes Dankeschön an [@bertrandda](https://github.com/bertrandda) für die ganze Matter-Arbeit (Namen, Steckbriefe, Status „Nicht verfügbar“), an [@Pierre-Gilles](https://github.com/Pierre-Gilles) für die Kopfzeilen der Szenenblöcke und die Gladys-Plus-Korrekturen, an [@smuteau](https://github.com/smuteau) für die Tarifstufen, EDF Tempo, die akzentunabhängige Suche und die Korrekturen der externen Integrationen, an [@huangkongsheng](https://github.com/huangkongsheng) für die Korrekturen an Szenen, Matter und Bluetooth, und an [@cicoub13](https://github.com/cicoub13) für die Messuhren und die kleinen optischen Korrekturen. Und danke an alle, die im Forum und auf GitHub Fehler und Ideen gemeldet haben!

Wir sehen uns im [Forum](https://community.gladysassistant.com/), wenn du über dieses Release sprechen möchtest :)

## Wie aktualisiere ich?

Wie immer aktualisiert sich Gladys innerhalb von 24 Stunden automatisch, wenn du Watchtower verwendest. Ansonsten kannst du das mit einem Klick in den Einstellungen erledigen.

Das [vollständige CHANGELOG von 5.3.8](https://github.com/GladysAssistant/Gladys/releases/tag/v5.3.8) findest du auf GitHub.
