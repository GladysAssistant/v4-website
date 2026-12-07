---
id: house-view
title: "Widget Vue de la maison"
description: "Affichez une illustration de votre maison sur le dashboard de Gladys Assistant, avec les valeurs en direct de vos appareils placées exactement où elles se trouvent."
sidebar_label: Vue de la maison
---

Le widget « Vue de la maison » affiche une illustration de votre maison, avec des valeurs en direct épinglées dessus : la production solaire sur le toit, la température du salon, l'état de la porte de garage.

![Le widget Vue de la maison en haut du dashboard](../../../../../static/img/articles/gladys-assistant-5/02-horizon-closeup-fr.webp)

Chaque épingle affiche une icône (déduite du type de fonctionnalité), un libellé optionnel et la valeur actuelle. Les valeurs se mettent à jour en direct, sans recharger la page. Disponible depuis Gladys 5.0.

## Prérequis

Vous devez avoir au moins un appareil connecté à Gladys, pour épingler ses valeurs sur l'image.

## Configuration

Allez sur le dashboard, passez en mode édition et ajoutez le widget « Vue de la maison ». Le fonctionnement général de l'édition (sections, colonnes, sélecteur de widgets) est décrit dans [la page du dashboard](/fr/docs/dashboard/intro).

Le widget a les options suivantes :

- **Nom du widget (optionnel)** : un titre affiché au-dessus de l'image. Laissez vide pour ne pas avoir de titre.
- **Choisissez une illustration** : choisissez l'une des illustrations fournies avec Gladys (trois maisons et un appartement).
- **Ou envoyez votre propre image** : utilisez votre propre photo à la place. Les formats acceptés sont PNG, JPEG et WebP. Si l'envoi échoue, essayez une image plus légère.
- **Valeurs en direct sur l'image** : une fois l'image choisie, elle s'affiche dans l'éditeur :
  - Cliquez sur l'image pour poser une épingle.
  - Faites glisser une épingle pour la déplacer, ou sélectionnez-la et utilisez les flèches du clavier (avec Maj pour des pas plus fins).
  - Pour chaque épingle, choisissez la **Fonctionnalité de l'appareil** à afficher et, si vous le souhaitez, un **Libellé** (par exemple « Solaire »).
  - Le bouton corbeille d'une épingle la supprime.

Cliquez sur « Enregistrer » pour appliquer.

## Limites

- Un widget accueille au maximum 50 épingles. Au-delà, l'éditeur vous demande d'en supprimer une avant d'en poser une nouvelle.
- Le widget n'est affiché qu'une fois une illustration ou une image choisie. Avant cela, il indique « Choisissez une illustration dans les réglages du widget. »
