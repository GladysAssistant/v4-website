---
id: thermostat-schedule-action
title: Changer le planning des thermostats
description: "Faites suivre un autre planning hebdomadaire à un ou plusieurs thermostats depuis une scène Gladys Assistant, par exemple pour passer des périodes scolaires aux vacances."
sidebar_label: Changer le planning des thermostats
---

Cette action fait suivre un autre planning hebdomadaire à des thermostats. Exemple typique : passer la maison du planning des périodes scolaires à celui des vacances à votre départ, puis revenir au planning habituel à votre retour. Elle est disponible depuis Gladys 5.3.1.

![L'action « Changer le planning des thermostats » dans une scène](../../../../../static/img/articles/gladys-assistant-5-3-1/03-switch-schedule-fr.webp)

## Prérequis

Des thermostats et des plannings créés dans l'[intégration Thermostat](/fr/docs/integrations/thermostat). L'action se trouve dans la catégorie « Appareils & lumières » du sélecteur d'actions, sous le nom « Changer le planning des thermostats ».

## Champs

- **Planning** (obligatoire) : le planning que les thermostats doivent suivre. Avec plusieurs maisons, le nom de la maison est affiché après le nom de chaque planning.
- **Thermostats** (obligatoire) : les thermostats à basculer. La liste reste vide tant qu'un planning n'est pas choisi, et ne propose que les thermostats de la maison à laquelle appartient le planning. Si vous choisissez un planning d'une autre maison, les thermostats de la première maison sont retirés de l'action.

## Ce qui se passe quand la scène s'exécute

- Chaque thermostat sélectionné suit le nouveau planning tout de suite.
- Une consigne manuelle en cours est annulée, mais un thermostat arrêté à la main reste arrêté.
- Un thermostat suit un seul planning à la fois : le précédent est remplacé.
- Si un thermostat échoue (supprimé, déplacé dans une autre maison), les autres sont tout de même basculés et la scène continue.
- Si l'intégration Thermostat n'est pas démarrée, rien n'est modifié et un avertissement est écrit dans les journaux.

L'action ne produit aucune [variable](/fr/docs/scenes/variables).

## Exemple

Les vacances : une scène déclenchée par un [événement de calendrier](/fr/docs/scenes/calendar-event-is-coming-trigger) nommé « Vacances scolaires » exécute « Changer le planning des thermostats » avec le planning « Vacances scolaires » et les thermostats du salon et de la chambre. Une seconde scène fait l'inverse à la fin des vacances.

## Limites

- L'action change le planning suivi, elle ne modifie pas le planning lui-même : créez et modifiez les plannings dans l'intégration Thermostat.
- Pour appliquer une température ou un preset tout de suite, utilisez l'action [Contrôler un appareil](/fr/docs/scenes/set-device-value-action) sur le thermostat.
