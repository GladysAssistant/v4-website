---
id: chips
title: "Widget Pastilles d'état"
description: "Affichez une barre compacte de pastilles d'état sur le dashboard Gladys Assistant : une valeur d'appareil, les portes et fenêtres ouvertes, l'alarme ou le prochain événement d'agenda."
sidebar_label: Pastilles d'état
---

Le widget « Pastilles d'état » est une barre compacte de pastilles, placée par exemple en haut d'un dashboard. Chaque pastille affiche une information en un coup d'œil, et les pastilles passent à la ligne sur un petit écran au lieu de déborder. Depuis Gladys 5.0.

Une pastille peut afficher :

- **L'état d'un appareil** : la valeur actuelle d'une fonctionnalité d'appareil (une température, la production solaire, une lumière...), mise à jour en direct. Le libellé est par défaut le nom de l'appareil.
- **Résumé des ouvertures (portes/fenêtres)** : « Tout fermé », ou le nombre de portes et fenêtres ouvertes (la pastille est alors mise en avant comme un avertissement). Elle compte les capteurs d'ouverture du périmètre choisi, et se met à jour en direct.
- **État de l'alarme** : le mode d'alarme d'une maison : « Désactivée », « Activée », « Partiellement activée » ou « Panique ».
- **Prochain événement d'agenda** : le prochain événement à venir, avec sa date, dans les 60 prochains jours. S'il n'y en a pas, la pastille affiche « Aucun événement à venir ».

![Un widget Pastilles d'état en haut d'un tableau de bord](../../../../../static/img/docs/fr/dashboard/chips/chips-widget.webp)

## Prérequis

Une pastille a besoin de ce qu'elle affiche : un appareil pour l'état d'un appareil, des capteurs d'ouverture pour le résumé des ouvertures, une alarme configurée sur une maison pour l'état de l'alarme, un agenda avec des événements pour le prochain événement.

## Configuration

Allez sur le dashboard, passez en mode édition et ajoutez le widget « Pastilles d'état ». Le fonctionnement général de l'édition est décrit dans [la page du dashboard](/fr/docs/dashboard/intro).

Cliquez sur « Ajouter une pastille » pour chaque pastille. Chaque pastille a :

- **Que doit afficher cette pastille ?** : le type de la pastille (voir ci-dessus).
- Pour « L'état d'un appareil » : la **Fonctionnalité de l'appareil** à afficher.
- Pour « Résumé des ouvertures (portes/fenêtres) » :
  - **Maison** : restreint le compte aux pièces de cette maison.
  - **Pièce (optionnel, pour restreindre)** : restreint le compte à une seule pièce. Sans maison ni pièce, tous les capteurs d'ouverture de votre domicile sont comptés.
- Pour « État de l'alarme » : la **Maison** dont l'alarme est affichée. Une maison est obligatoire.
- Pour « Prochain événement d'agenda » :
  - **Agenda** : un agenda, ou « Tous les agendas ».
  - **Uniquement les événements contenant (optionnel)** : seuls les événements dont le nom contient ce texte sont pris en compte (par exemple « Poubelle »).
- **Libellé (optionnel)** : le texte affiché à côté de la valeur. Pour le prochain événement d'agenda, le libellé remplace le nom de l'événement en tête, et le nom est alors affiché avec la date.

Le bouton corbeille d'une pastille la supprime. Cliquez sur « Enregistrer » pour appliquer.

## Limites

Un widget accueille au maximum 20 pastilles. Au-delà, l'éditeur vous demande d'en supprimer une avant d'en ajouter une nouvelle.
