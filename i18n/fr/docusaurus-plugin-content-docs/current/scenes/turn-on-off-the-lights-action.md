---
id: turn-on-off-the-lights-action
title: Allumer/éteindre la lumière dans une scène
description: "Allumez ou éteignez vos lumières dans une scène Gladys Assistant pour automatiser le réveil, le mode cinéma, le départ de la maison et bien plus."
sidebar_label: Allumer/éteindre la lumière
---

En domotique, contrôler la lumière est souvent une des actions la plus utilisée.

- Se réveiller avec la lumière en plus de la musique ?
- Couper toutes les lumières quand on part du logement ?
- Allumer la lumière quand on rentre dans une pièce ?
- Un mode cinéma qui coupe les lumières du salon ?

C'est possible avec Gladys :)

## Contrôler les lumières dans une scène

Si vous voulez allumer des lumières dans une scène, vous pouvez ajouter à votre scène une action "allumer la lumière" et sélectionner les lumières que vous voulez allumer.

![Allumer la lumière](../../../../../static/img/docs/fr/scenes/turn-on-off-the-lights-action/turn-on.png)

Pour éteindre les lumières dans une scène, vous pouvez ajouter à votre scène une action "éteindre la lumière" et sélectionnez les lumières que vous voulez éteindre.

![Eteindre la lumière](../../../../../static/img/docs/fr/scenes/turn-on-off-the-lights-action/turn-off.png)

## Inverser l'état d'une lumière

L'action « Inverser les lumières » inverse l'état actuel des lumières sélectionnées : une lumière allumée est éteinte, et une lumière éteinte est allumée. Chaque lumière est traitée séparément : un mélange de lumières allumées et éteintes se retrouve inversé, et non toutes dans le même état.

Si une lumière ne peut pas être commandée (injoignable, supprimée), les autres sont tout de même inversées et la scène continue.

## Faire clignoter une lumière

L'action « Faire clignoter les lumières » fait clignoter des lumières pour attirer l'attention, par exemple quand quelqu'un sonne à la porte ou quand une alarme se déclenche.

- **Sélectionnez les lumières que vous souhaitez faire clignoter** : on peut choisir des lumières et des prises.
- **Durée (en secondes)** : la durée du clignotement (3 par défaut dans le champ).
- **Mode** : « Lent » (la lumière change d'état toutes les secondes), « Normal » (toutes les demi-secondes) ou « Rapide » (cinq fois par seconde). « Lent » est sélectionné par défaut.

À la fin du clignotement, chaque lumière retrouve l'état qu'elle avait avant l'action. La scène attend la fin du clignotement avant d'exécuter l'action suivante : la durée retarde donc aussi la suite de la scène.
