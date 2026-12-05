---
id: ecowatt-condition
title: Condition sur Ecowatt (France)
description: "Continuez une scène Gladys Assistant seulement quand le réseau électrique français est dans l'état Ecowatt choisi : normal, tendu ou très tendu."
sidebar_label: Condition Ecowatt
---

Ecowatt est le signal publié par RTE, le gestionnaire du réseau électrique français, pour indiquer quand la consommation d'électricité met le réseau sous tension. Cette condition continue la scène seulement si l'état de l'heure en cours est celui que vous choisissez. Sinon, la scène s'arrête à cette action.

Utilisez-la pour couper les consommations non essentielles quand le réseau est tendu, ou pour vous envoyer un avertissement. Le même signal est affiché dans le [widget Ecowatt du tableau de bord](/fr/docs/dashboard/ecowatt).

Dans le sélecteur d'actions, elle se trouve dans la catégorie « Conditions » sous le nom « Condition sur Ecowatt ( France ) ».

## Prérequis

Les données Ecowatt passent par [Gladys Plus](/fr/docs/plus/plans) : votre instance doit y être connectée. Si les données ne peuvent pas être récupérées, la scène s'arrête à cette action.

## Champ

**Continuer la scène si le réseau est** : l'état que doit avoir le réseau, pour l'heure en cours :

- « Réseau ok » (par défaut) ;
- « Réseau tendu » ;
- « Réseau très tendu ».

## Ce qui se passe quand la scène s'exécute

Gladys lit le signal Ecowatt du jour et de l'heure en cours (dans le fuseau horaire de votre Gladys). Si l'état est celui que vous avez choisi, la scène continue. S'il est différent, ou s'il n'existe pas de données pour aujourd'hui ou pour cette heure, la scène s'arrête.

La condition ne produit aucune [variable](/fr/docs/scenes/variables).

## Exemple

Scène « Réseau tendu » : déclenchée tous les jours à 18h00, avec une « Condition sur Ecowatt » réglée sur « Réseau tendu », puis une action « Envoyer un message » : « Le réseau est tendu, évitez de lancer le lave-vaisselle maintenant. »

Pour agir à la fois en cas de « réseau tendu » et de « réseau très tendu », créez une scène par état, ou utilisez une [condition Si / alors / sinon](/fr/docs/scenes/if-then-else-action) par état.

## Limites

- Un seul état par condition : « Réseau tendu » n'inclut pas « Réseau très tendu ».
- L'état est lu quand l'action s'exécute, pour l'heure en cours seulement.
- C'est un service français : il n'est utile que si vous habitez en France.
