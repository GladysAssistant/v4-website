---
id: thermostat
title: "Widget Thermostat"
description: "Ajoutez le widget thermostat à votre dashboard Gladys Assistant pour lire la température de la pièce, changer la consigne, choisir un préréglage et suivre le planning."
sidebar_label: Thermostat
---

Le widget « Thermostat » affiche et contrôle un thermostat créé avec [l'intégration Thermostat](/fr/docs/integrations/thermostat). Depuis Gladys 5.2.

![Le widget thermostat : la température de la pièce, la consigne, le créneau en cours et les préréglages](../../../../../static/img/docs/fr/configuration/thermostat/thermostat-widget.webp)

## Ce que le widget affiche

- La **température de la pièce** (et l'humidité, si le thermostat a un capteur d'humidité), et la **consigne** sur un cadran. Une lueur indique que l'appareil chauffe.
- Un **bandeau** qui dit ce que fait le thermostat : le créneau en cours de son planning (« Confort jusqu'à 22:30 »), « Mode manuel » pour une température réglée à la main, ou « Fenêtre ouverte — chauffage suspendu » quand une fenêtre est ouverte.
- Une barre de **préréglages** en bas : Arrêt, Hors-gel, Absence, Éco, Nuit et Confort.

## Ce que vous pouvez faire

- Tourner le cadran, ou utiliser **+** et **−**, pour changer la consigne. C'est un changement manuel, qui dure jusqu'à la fin que vous avez configurée sur le thermostat.
- Choisir un **préréglage**. Sur un thermostat qui suit un planning, le préréglage s'applique jusqu'au créneau suivant, puis le planning reprend la main.
- Annuler le mode manuel avec la croix du bandeau, ou avec « Revenir au planning ».
- Quand le thermostat est arrêté (« Arrêt »), « Redémarrer le thermostat » le relance. Un préréglage choisi entre-temps est appliqué au redémarrage.

Le fonctionnement des plannings, des préréglages et du mode manuel est décrit sur [la page Thermostat](/fr/docs/integrations/thermostat).

## Prérequis

Vous devez avoir créé un thermostat dans `Intégrations / Thermostat`, virtuel (Gladys régule) ou réel (l'appareil se régule lui-même).

## Configuration

Allez sur le dashboard, passez en mode édition et ajoutez le widget « Thermostat ». Le fonctionnement général de l'édition est décrit dans [la page du dashboard](/fr/docs/dashboard/intro).

Le widget a les options suivantes :

- **Nom du widget (optionnel)** : le titre du widget. Par défaut, « Thermostat ».
- **Fonctionnalité thermostat (consigne)** : le thermostat à afficher (obligatoire). Sélectionnez la consigne de l'un de vos thermostats : « Sélectionnez la fonctionnalité qui contrôle la température cible. »

Cliquez sur « Enregistrer » pour appliquer. Si le thermostat est supprimé par la suite, le widget affiche « Ce thermostat n'existe plus. Éditez ce widget pour sélectionner un thermostat. »

## Radiateurs à fil pilote

Un radiateur à fil pilote n'a pas de consigne de température, seulement un ordre (Confort, Éco, Hors-gel, Arrêt...). Quand le radiateur se régule lui-même, le widget n'a pas de consigne à tourner :

- le cadran ne se tourne pas, et affiche la température de la pièce en son centre. Son anneau prend la couleur de l'ordre que porte le radiateur ;
- un bandeau affiche l'ordre : « Ordre : Éco ». Pendant qu'un ordre est en route, il affiche « Envoi de l'ordre Éco… » ;
- les préréglages fonctionnent toujours : chacun envoie l'ordre configuré pour lui.

Quand Gladys régule le radiateur à fil pilote à partir d'un capteur de température de la pièce, le cadran fonctionne comme d'habitude, et un bandeau affiche « Chauffe en cours » ou « En veille : consigne atteinte ».

Pour configurer des radiateurs à fil pilote, voir [la page fil pilote](/fr/docs/integrations/pilot-wire).
