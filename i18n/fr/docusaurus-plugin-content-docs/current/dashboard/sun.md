---
id: sun
title: "Widget soleil"
description: "Affichez le lever et le coucher du soleil, l'aube, le midi solaire, le crépuscule et la position du soleil au-dessus de votre maison sur le tableau de bord de Gladys Assistant."
sidebar_label: Soleil
---

Le widget « Soleil » montre la position du soleil au fil de la journée, pour l'une de vos maisons. Il est calculé par Gladys à partir de la latitude et de la longitude de la maison : aucune intégration météo et aucun service internet ne sont nécessaires.

![Le widget soleil à côté du widget météo sur un tableau de bord](../../../../../static/img/articles/gladys-4-86-biggest-release/02-weather-sun-widgets-fr.png)

Depuis Gladys 4.86, il affiche :

- les heures du « Lever du soleil » et du « Coucher du soleil », en grand ;
- une courbe de l'élévation du soleil au cours de la journée, tracée autour de l'horizon, avec un soleil marquant la position actuelle ;
- les heures de l'« Aube », du « Midi solaire » et du « Crépuscule » ;
- l'« Azimut » et l'« Élévation » actuels du soleil, en degrés.

Le widget se rafraîchit toutes les minutes.

## Prérequis

Votre maison doit avoir une localisation. Ouvrez la maison dans les paramètres et placez-la sur la carte, pour qu'elle ait des coordonnées (voir [le widget météo](/fr/docs/dashboard/weather), qui a besoin de la même chose).

## Configuration

Allez sur le tableau de bord et cliquez sur « Éditer ». Ajoutez ensuite un widget « Soleil » (voir [le tableau de bord](/fr/docs/dashboard/intro) pour le fonctionnement général de l'édition).

Le widget n'a qu'une seule option : « Sélectionnez une maison. J'utiliserai les latitude/longitude pour calculer la position du soleil. ». Choisissez votre maison dans la liste, puis cliquez sur « Sauvegarder ».

## Limites

- Sans maison sélectionnée, le widget affiche « Veuillez sélectionner une maison dans les paramètres du widget. ».
- Si la maison n'a pas de coordonnées : « Cette maison n'a pas de coordonnées. Veuillez d'abord configurer sa localisation. ».
- Pour toute autre erreur : « Une erreur est survenue lors de la récupération des données du soleil, merci de réessayer. ».
- Dans une région polaire, quand le soleil ne franchit pas l'horizon un jour donné, les heures qui ne peuvent pas être calculées s'affichent « --:-- ».
