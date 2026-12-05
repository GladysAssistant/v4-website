---
id: time-range-condition
title: Condition Planning horaire
description: "Utilisez la condition Planning horaire de Gladys Assistant pour savoir si une scène est dans ses plages horaires ou en dehors, et piloter un appareil avec un seul planning."
sidebar_label: Condition Planning horaire
---

Cette condition va avec le type « Plages horaires » du [déclencheur programmé](/fr/docs/scenes/scheduled-trigger), disponible depuis Gladys 5.3.1. Le déclencheur exécute la scène au début et à la fin de chaque plage. La condition indique à la scène de quel côté du planning elle se trouve, ce qui permet à une seule scène d'allumer un appareil au début d'une plage et de l'éteindre à sa fin.

Dans le sélecteur d'actions, elle se trouve dans la catégorie « Conditions » sous le nom « Planning horaire ».

## Prérequis

Une scène avec un déclencheur programmé de type « Plages horaires ». Vous cochez les jours et ajoutez une ou plusieurs plages, chacune avec un début et une fin. Une plage peut passer minuit (affichée « +1d »).

Sans ce déclencheur, la condition arrête la scène à chaque exécution, et l'éditeur affiche un avertissement : « Cette scène n'a pas de déclencheur planifié « plages horaires » : cette condition l'arrêtera à chaque fois. »

## Champ

**Continuer seulement si** :

- « On est dans une plage horaire » (par défaut) : la scène continue quand la minute actuelle est couverte par l'une des plages de la scène.
- « On est en dehors des plages horaires » : la scène continue quand elle ne l'est pas.

Sinon, la scène s'arrête à cette action.

## L'utiliser dans un bloc Si / Alors / Sinon

Seule, la condition arrête la scène. L'usage habituel est à l'intérieur d'un bloc [Si… Alors… Sinon](/fr/docs/scenes/if-then-else-action) : la partie « Alors » s'exécute quand on est dans une plage (allumer l'appareil), la partie « Sinon » dans le cas contraire (l'éteindre).

## Exemple

Une prise de radiateur sur un planning hebdomadaire :

1. Déclencheur : déclencheur programmé « Plages horaires », du lundi au vendredi, plages 06:30 à 08:00 et 18:00 à 22:30.
2. Action : un bloc « Si… Alors… Sinon » avec la condition « Planning horaire » réglée sur « On est dans une plage horaire ».
3. « Alors » : allumer la prise du radiateur. « Sinon » : l'éteindre.

À 06:30 la scène s'exécute et allume le radiateur, à 08:00 elle s'exécute de nouveau et l'éteint, et ainsi de suite.

## Comment la réponse est calculée

- Une plage commence à son heure de début (incluse) et se termine à son heure de fin (exclue) : deux plages consécutives, 10:00 à 12:00 puis 12:00 à 14:00, ne laissent ni trou ni chevauchement.
- Quand la scène est lancée par l'une de ses propres tâches de plage horaire, la condition fait confiance à la limite qui s'est déclenchée, pendant environ une minute. Ensuite (derrière une action « Attendre », ou dans une boucle), et quand la scène est lancée autrement (à la main, par un autre déclencheur, par une autre scène), elle calcule la réponse à partir de toutes les plages des déclencheurs de plages horaires de la scène, à l'heure actuelle.
- Pour une plage qui passe minuit, les jours s'appliquent au début : une plage de 22:00 à 06:00 réglée le lundi va du lundi 22:00 au mardi 06:00.

La condition ne produit aucune [variable](/fr/docs/scenes/variables).

## Limites

- La condition ne connaît que les plages de la scène dans laquelle elle se trouve.
- Plusieurs déclencheurs sur la même scène sont tous pris en compte : ajoutez un déclencheur par ensemble de jours différent (semaine et week-end, par exemple).
