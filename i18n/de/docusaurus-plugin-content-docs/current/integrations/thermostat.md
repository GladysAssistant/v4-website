---
id: thermostat
title: "Thermostat: wöchentliche Heizpläne in Gladys Assistant"
description: "Mach aus einem Temperatursensor und einem Relais ein programmierbares Thermostat, oder lege einen Wochenplan auf dein Netatmo-, Zigbee- oder Matter-Thermostat, lokal mit Gladys Assistant."
sidebar_label: Thermostat
keywords:
  - smart home thermostat
  - programmierbares thermostat
  - heizplan
  - virtuelles thermostat
  - netatmo zeitplan
  - zigbee heizkörperthermostat
---

Die Integration „Thermostat“ kann zwei Dinge, verfügbar seit Gladys Assistant 5.2:

- **Gladys wird zum Thermostat.** Ein [Temperatursensor](https://www.amazon.de/s?k=Aqara%20temperature%20humidity%20sensor) und ein Schalter (ein Relais, eine smarte Steckdose, ein Heizkesselkontakt) reichen für eine geregelte Heizzone: Gladys liest die Temperatur und schaltet die Heizung ein und aus, um den Sollwert zu erreichen.
- **Gladys programmiert die Thermostate, die du schon hast.** Ein [Netatmo](https://www.amazon.de/s?k=Netatmo%20Smart%20Thermostat), ein [Zigbee-Heizkörperthermostat](https://www.amazon.de/s?k=Sonoff%20TRVZB), ein Matter- oder MQTT-Thermostat regelt sich sehr gut selbst: Gladys schreibt seinen Sollwert nach einem Wochenplan, direkt neben dem Rest deines Zuhauses.

In beiden Fällen bekommst du dasselbe: Voreinstellungen (Frostschutz, Abwesend, Eco, Nacht, Komfort), Wochenpläne pro Haus, ein Dashboard-Widget und Gerätefunktionen, die Szenen, die KI und die Sprachassistenten lesen und schreiben können.

Alles läuft lokal, ohne Cloud.

## Ein Thermostat anlegen

Öffne `Integrationen / Thermostat`, Reiter „Meine Thermostate“, und klicke auf „Neu“.

![Die Thermostate des Hauses mit ihrem Zeitplan und ihrem Sollwert](../../../../../static/img/docs/en/configuration/thermostat/thermostat-list.webp)

Gib dem Thermostat einen Namen und einen Raum und wähle dann seinen **Typ**: virtuelles Thermostat, echtes Thermostat oder Heizkörper mit Steuerleitung. Die Geräte-Listen des Formulars bieten nur die Geräte des Raums des Thermostats an: Der Schalter „Geräte aller Räume anzeigen“ erweitert sie, praktisch für ein Wohnzimmer, das zur Küche offen ist.

### Virtuelles Thermostat (Gladys regelt)

Gladys übernimmt die Rolle des Thermostats. Du brauchst:

- einen **Temperatursensor**, der die Raumtemperatur misst. Ein Sensor, der eine andere Einheit als das Thermostat meldet (°F und °C), wird automatisch umgerechnet;
- einen **Aktor**: einen **Schalter** (das Relais, die Steckdose oder den Heizkesselkontakt, der die Heizung ein- und ausschaltet) oder, bei einem französischen Elektroheizkörper, eine **Steuerleitung** (siehe unten);
- optional einen **Feuchtigkeitssensor**, der im Widget angezeigt wird;
- optional einen oder mehrere **Fensterkontakte** („Öffnungssensor hinzufügen“): Bleibt einer davon länger offen als die „Verzögerung vor dem Abschalten“, wird die Heizung abgeschaltet und läuft wieder an, wenn alle geschlossen sind. Die Verzögerung beträgt standardmäßig 60 Sekunden, damit eine Tür, die du zum Hereinkommen öffnest und hinter dir schließt, nichts abschaltet. Mit 0 wird sofort abgeschaltet, maximal sind 3600 Sekunden (eine Stunde) möglich.

Unter „Feineinstellung“ wählst du, wie Gladys regelt:

- **Hysterese** (Standard): Die Heizung schaltet sich unter dem Sollwert minus Einschaltschwelle ein und über dem Sollwert plus Ausschaltschwelle aus. Bei einem Sollwert von 21 °C und Schwellen von 0,5 °C schaltet sie sich unter 20,5 °C ein und über 21,5 °C aus.
- **TPI** (Time Proportional Integral): Über einen festen Zyklus (standardmäßig 30 Minuten) bleibt die Heizung für einen Anteil des Zyklus eingeschaltet, der proportional zur Abweichung vom Sollwert ist. Je weiter der Raum vom Sollwert entfernt ist, desto länger heizt sie. Das vermeidet das Überschwingen träger Heizkörper.

![Das Formular eines virtuellen Thermostats: Sensor, Schalter, Regelung und Voreinstellungen](../../../../../static/img/docs/en/configuration/thermostat/thermostat-edit-virtual.webp)

### Echtes Thermostat (das Gerät regelt selbst)

Dein Thermostat regelt bereits selbst: Gladys schreibt nur den Sollwert aus ihrem Zeitplan und zeigt den Zustand des Geräts an. Du wählst:

- den **Sollwert des echten Thermostats**: die Funktion, auf die Gladys die Zieltemperatur schreibt. Manche Geräte bieten mehrere an (Heizen / Kühlen, anwesend / abwesend): Wähle diejenige, die deine Heizung tatsächlich steuert;
- den **Heizzustand** (optional), um im Widget anzuzeigen, ob das Gerät heizt. Ein Betriebszustand und ein Heizkesselkontakt funktionieren beide;
- den **Betriebsmodus** (optional), falls das Thermostat einen hat: Gladys schaltet ihn auf Aus, wenn das Thermostat gestoppt wird, und stellt ihn wieder her, sobald ein Sollwert übernimmt;
- die **Stromversorgung** (optional), für eine Klimaanlage oder eine Wärmepumpe: der Schalter, der das Gerät ein- und ausschaltet. Der Modus einer Klimaanlage hat kein Aus, deshalb stoppt Gladys sie über ihre Stromversorgung, wenn das Thermostat gestoppt wird, ein Fenster aufgeht oder ein Aus-Zeitfenster gilt, und schaltet sie wieder ein, sobald ein Sollwert übernimmt. Wenn du den Sollwert einer Klimaanlage wählst, werden ihr Modus und ihre Stromversorgung für dich ausgefüllt, und das Formular warnt dich, wenn die Stromversorgung fehlt.

![Das Formular eines echten Thermostats: Sollwert, Heizzustand und Modus des gesteuerten Geräts](../../../../../static/img/docs/en/configuration/thermostat/thermostat-edit-external.webp)

:::warning
Schalte das Herstellerprogramm auf dem Gerät ab (Netatmo-, Tado-App …), bevor du es über Gladys steuerst. Sonst schreiben das Programm des Geräts und das von Gladys abwechselnd den Sollwert, und das Thermostat folgt dem, der zuletzt geschrieben hat.
:::

Wenn du den Sollwert direkt am Gerät änderst (am Drehrad, in der App), sieht Gladys das und behandelt es als manuelle Änderung: Sie überschreibt sie nicht eine Minute später.

### Heizkörper mit Steuerleitung (der Heizkörper regelt selbst) {/* #pilot-wire-heater */}

Ein französischer Elektroheizkörper mit Steuerleitung (fil pilote) behält sein eigenes Thermostat und erhält einen **Befehl** (Komfort, Eco, Frostschutz, Aus ...) statt einer Temperatur. Siehe [die Seite zum Steuerdraht](/de/docs/integrations/pilot-wire), um das Modul auszuwählen und zu koppeln. Für diesen Typ wählst du:

- die **Steuerleitung** des Moduls, den Aktor, an den Gladys die Befehle sendet;
- optional einen **Raumsensor**, der nur im Widget angezeigt wird.

Die Tabelle der Voreinstellungen hat dann statt der Sollwerte eine Spalte **„Gesendeter Befehl“**: Jede Voreinstellung sendet den Befehl, den du wählst. Standardmäßig senden Frostschutz und Abwesend den Frostschutz, Eco und Nacht senden Eco, und Komfort sendet Komfort (die Befehle Komfort -1 und Komfort -2 werden ebenfalls angeboten, wenn das Modul sie kennt). „Aus“ stoppt den Heizkörper immer. Zeitpläne, Szenen und die Voreinstellungen des Widgets funktionieren wie bei jedem anderen Thermostat: Der Zeitplan sendet einfach den Befehl seiner aktuellen Voreinstellung.

![Ein Thermostat mit Steuerleitung und sein Widget, ohne Drehrad](../../../../../static/img/articles/gladys-assistant-5-3-1/02-pilot-wire-de.webp)

Das Widget dieses Typs hat kein Drehrad, da der Heizkörper keinen Sollwert in Grad annimmt: Es zeigt die Raumtemperatur und den aktuellen Befehl. Feinabstimmung, Verwendung und Temperaturbereich sind im Formular ausgeblendet.

Wenn Gladys lieber anhand eines Raumsensors regeln soll, erstelle ein **virtuelles Thermostat** und wähle die Steuerleitung als Aktor: Gladys sendet den Komfortbefehl unter dem Sollwert und einen Ruhebefehl, sobald der Raum warm genug ist. Dieser Ruhebefehl ist standardmäßig Frostschutz. Manche Heizkörper sperren dann ihre eigenen Funktionen, etwa den Boost eines Handtuchheizkörpers: Hake „Einen anderen Ruhebefehl als Frostschutz erzwingen“ (seit Gladys 5.3.3) an, um stattdessen Eco oder Aus zu senden (bei Eco im Ruhezustand regelt der Heizkörper auf seinen eigenen Eco-Sollwert, bei Aus bleibt der Raum ohne Frostschutz, falls Gladys ausfällt). Stelle den Komfort-Sollwert am Heizkörper selbst hoch genug ein (zum Beispiel 24 °C): Er gehorcht dann Gladys, und dieser Wert bleibt eine Sicherheitsgrenze, falls Gladys ausfällt. Eine Steuerleitung heizt nur: Kühlen und TPI werden nicht angeboten.

:::warning
Schalte das eigene Programm oder den Thermostatmodus des Moduls aus (Heatzy-Zeitplan, Tuya-Programm ...), bevor du es von Gladys aus steuerst. Sonst wird jeder vom Programm geschriebene Befehl als Änderung am Modul verstanden, und Modul und Gladys überschreiben abwechselnd den Befehl.
:::

Ein am Modul geänderter Befehl (Taste, App des Herstellers) wird als von Hand gewählte Voreinstellung verstanden.

### Gemeinsame Einstellungen aller Typen

- **Verwendung**: Heizen oder Kühlen (zum Beispiel eine Klimaanlage).
- **Einheit** (°C oder °F) und **Temperaturbereich** des Drehrads. Bei einem echten Thermostat bietet Gladys an, den vom Gerät angegebenen Bereich zu übernehmen.
- **Temperatur-Voreinstellungen**: der Sollwert jeder Voreinstellung. Standardmäßig Frostschutz 7 °C, Abwesend 16 °C, Eco 18 °C, Nacht 17 °C und Komfort 21 °C. Bei einem Thermostat zum Kühlen sind die Standardwerte aufs Kühlen ausgelegt: Frostschutz 30 °C, Abwesend 28 °C, Eco 26 °C, Nacht 25 °C und Komfort 24 °C.
- **Aktiver Zeitplan**: der Wochenplan, dem dieses Thermostat folgt.
- **Ende des manuellen Modus**: Wenn du die Temperatur von Hand änderst, nach welcher Zeit der Zeitplan wieder übernimmt. „Beim nächsten Zeitfenster des Zeitplans“ (Standard, wie bei Tado und Netatmo) oder „Nach einer festen Dauer“ in Minuten. Ohne Zeitplan bleibt eine manuelle Änderung bestehen, bis du sie wieder änderst, wie bei einem klassischen Thermostat.

## Die Wochenpläne

Klicke im Reiter „Zeitpläne“ auf „Neuer Zeitplan“.

![Die Zeitpläne des Hauses mit einer Wochenübersicht und den Thermostaten, die jedem von ihnen folgen](../../../../../static/img/docs/en/configuration/thermostat/thermostat-schedules.webp)

Ein Zeitplan gehört zu einem **Haus**: Mit zwei Häusern hat jedes seine eigenen Zeitpläne, und zwei Häuser können jeweils ihre eigene „Woche“ haben. Füge für jeden Tag Zeitfenster hinzu („Zeitfenster hinzufügen“) mit Beginn, Ende und Voreinstellung. Ein Zeitfenster darf über Mitternacht gehen: Eine Nacht von 22:30 bis 06:30 ist ein einziges Zeitfenster, markiert mit „+1T“.

![Der Zeitplan-Editor: ein farbiger Balken pro Tag und die Zeitfenster des Montags](../../../../../static/img/docs/en/configuration/thermostat/thermostat-schedule-editor.webp)

Ein paar Regeln machen das Bearbeiten einfach:

- **„Kopieren nach...“** kopiert einen Tag auf andere Tage: Lege den Montag an und kopiere ihn auf die ganze Woche.
- **Ein Zeitfenster hinzuzufügen schlägt nie fehl**: Das neue Zeitfenster nimmt seinen Platz ein und verkürzt oder teilt die Zeitfenster, die es überdeckt.
- **Ein Zeitfenster zu löschen verlängert das vorherige**: Das schaltet die Heizung nie ab. Um die Heizung für einen Zeitraum abzuschalten, nutze die Voreinstellung **Aus**.
- **Ein Tag ohne eigenes Zeitfenster behält die letzte Voreinstellung des Vortags.** Ein Zeitplan, dessen einziger Punkt Freitagabend „Abwesend“ ist, bleibt das ganze Wochenende auf Abwesend. Die Balken des Editors zeigen es genau so, wie es angewendet wird.

Füge unter „Thermostate, die diesem Zeitplan folgen“ die Thermostate des Hauses hinzu, die ihm folgen sollen. Ein Thermostat folgt immer nur einem Zeitplan: Fügst du es einem Zeitplan hinzu, wird es aus dem entfernt, dem es bisher gefolgt ist.

Die Uhrzeiten sind die deines Hauses, in der Zeitzone, die unter `Einstellungen / System` eingestellt ist.

## Das Dashboard-Widget

Füge auf deinem Dashboard ein Widget „Thermostat“ hinzu und wähle das Thermostat aus.

![Das Thermostat-Widget: Raumtemperatur, Sollwert, aktuelles Zeitfenster und Voreinstellungen](../../../../../static/img/docs/en/configuration/thermostat/thermostat-widget.webp)

Das Widget zeigt die Raumtemperatur (und die Luftfeuchtigkeit), groß den Sollwert und einen Schein, wenn das Gerät heizt. Du kannst:

- am Rad drehen oder **+** und **−** nutzen, um den Sollwert zu ändern: Das ist eine manuelle Änderung, die bis zum eingestellten Ende gilt;
- in der Leiste unten eine **Voreinstellung** wählen: Aus, Frostschutz, Abwesend, Eco, Nacht oder Komfort. Bei einem Thermostat mit Zeitplan gilt die Voreinstellung bis zum nächsten Zeitfenster, danach übernimmt wieder der Zeitplan;
- im Banner lesen, was das Thermostat gerade tut: „Komfort bis 22:30“, wenn es seinem Zeitplan folgt, „Manueller Modus“ bei einer von Hand eingestellten Temperatur, „Fenster offen — Heizung ausgesetzt“, wenn ein Fenster offen ist. Das ✕ im Banner hebt den manuellen Modus auf.

Das Widget eines Thermostats vom Typ „Heizkörper mit Steuerleitung“ hat keinen Drehregler, denn ein solcher Heizkörper nimmt keinen Sollwert in Grad an: Es zeigt die Raumtemperatur und den gesendeten Befehl („Befehl: Komfort“).

## In deinen Szenen

Ein Thermostat dieser Integration ist ein Gerät wie jedes andere, mit einem **Sollwert**, einer **Voreinstellung** und einem **Modus**. Mit der Aktion „Gerätewert setzen“ kann eine Szene:

- eine **Voreinstellung** wählen, zum Beispiel „Abwesend“, wenn das Haus leer ist, oder „Komfort“, wenn die erste Person nach Hause kommt. Der Wert „Zeitplan“ gibt das Thermostat an seinen Zeitplan zurück;
- einen **Sollwert** schreiben, der wie eine manuelle Änderung wirkt;
- das Thermostat **stoppen** (Modus Aus) und wieder starten.

Dieselben Funktionen sehen auch die KI, MQTT, Gladys Plus und die Sprachassistenten.

## Gut zu wissen

- Gladys regelt jede Minute. Ein Öffnungssensor schaltet die Heizung ab, sobald seine Verzögerung abgelaufen ist (standardmäßig 60 Sekunden), und die Heizung läuft wieder an, sobald das Fenster geschlossen wird.
- Ein Thermostat kann kein anderes Thermostat dieser Integration steuern: Die Funktionsauswahl bietet nur Geräte anderer Integrationen an.
- Heizkörper mit **Steuerdraht** (fil pilote) haben einen eigenen Thermostattyp, siehe [den Abschnitt oben](#pilot-wire-heater) und [die Seite zum Steuerdraht](/de/docs/integrations/pilot-wire).
- Ein umkehrbares Thermostat (Heizen und Kühlen) wird über einen einzigen Sollwert gesteuert: Lege zwei Thermostate an, wenn du beides programmieren willst.
