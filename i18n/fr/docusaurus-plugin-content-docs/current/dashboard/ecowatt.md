---
id: ecowatt
title: "Widget Ecowatt (France)"
description: "Suivez l'état du réseau électrique français sur le tableau de bord de Gladys Assistant avec le widget Ecowatt : prévisions heure par heure du jour et des jours suivants, par RTE."
sidebar_label: Ecowatt
---

Le widget « Ecowatt ( France ) » affiche l'état du réseau électrique français, d'après les signaux Ecowatt publiés par RTE. Il vous indique quand le réseau est tendu, pour que vous puissiez décaler votre consommation.

Le widget affiche deux blocs :

- « Prévisions du jour » : les 8 prochaines heures, une case par heure, colorée selon le niveau ;
- « Prévisions des prochains jours » : une ligne par jour à venir, avec son niveau.

Les trois niveaux sont :

| Niveau | Libellé dans le widget |
| --- | --- |
| 1 | « Réseau ok » |
| 2 | « Réseau tendu » |
| 3 | « Réseau très tendu » |

Les cases horaires du premier bloc prennent la couleur du niveau de cette heure. Quand il reste moins de 8 heures aujourd'hui, la bande continue avec les heures de demain.

![Le widget Ecowatt, avec les prochaines heures et les prochains jours](../../../../../static/img/docs/fr/dashboard/ecowatt/ecowatt-widget.webp)

## Prérequis

Les signaux sont récupérés via Gladys Plus : votre Gladys doit être connectée à un compte [Gladys Plus](/fr/docs/plus/plans). Le widget ne concerne que la France, Ecowatt étant le signal du réseau français.

## Configuration

Allez sur le tableau de bord et cliquez sur « Éditer ». Ajoutez ensuite un widget « Ecowatt ( France ) » (voir [le tableau de bord](/fr/docs/dashboard/intro) pour le fonctionnement général de l'édition).

Le widget n'a aucune option : son éditeur n'affiche qu'une courte description et un lien « En savoir plus » vers [monecowatt.fr](https://www.monecowatt.fr/). Cliquez sur « Sauvegarder ».

## Limites

- Si les signaux ne peuvent pas être récupérés, le widget affiche « Une erreur est survenue lors du rafraîchissement via l'API RTE, merci de réessayer. »
- Sans Gladys Plus, les signaux ne sont pas disponibles.

Pour réagir automatiquement à l'état du réseau, utilisez la condition Ecowatt dans [les scènes](/fr/docs/scenes/ecowatt-condition).
