---
id: alarm-actions
title: Actions d'alarme dans les scènes
description: "Passez l'alarme d'une maison dans un mode depuis une scène Gladys Assistant (armée, désarmée, partielle, panique) et continuez une scène seulement si l'alarme est dans un mode donné."
sidebar_label: Actions d'alarme
---

Deux actions de scène travaillent avec l'alarme d'une maison. Pour configurer l'alarme elle-même (modes, délai avant armement, code, widget), voir [Comment configurer le mode alarme ?](/fr/docs/dashboard/alarm).

## Passer l'alarme en mode

Cette action met une maison dans un mode d'alarme. Dans le sélecteur d'actions, elle se trouve dans la catégorie « Maison & sécurité » sous le nom « Passer l'alarme en mode ».

**Champs** (tous deux obligatoires) :

- **Maison** : la maison concernée.
- **Mode de l'alarme** : « Armée », « Désarmée », « Armée partiellement » ou « En mode panique ».

**Ce qui se passe quand la scène s'exécute :**

- La maison change de mode, comme quand vous appuyez sur le bouton du [widget alarme](/fr/docs/dashboard/alarm). Les [déclencheurs d'alarme](/fr/docs/scenes/alarm-trigger) de vos autres scènes s'exécutent en conséquence, et le widget se met à jour.
- Quand elle est armée par une scène, l'alarme est armée tout de suite : le « Délai avant armement » de la maison n'est pas appliqué. Le déclencheur « L'alarme est en cours d'armement » s'exécute tout de même.
- Si un code d'alarme est défini sur la maison, les tablettes de la maison sont verrouillées à l'armement.
- Si la maison est déjà dans le mode choisi, l'action peut échouer (par exemple avec « House is already armed »). Ajoutez au besoin une condition « Si l'alarme est en mode » avant.

Exemple : une scène « Bonne nuit » qui passe la maison en « Armée partiellement », pour surveiller l'extérieur pendant que vous dormez.

## Si l'alarme est en mode

Cette condition continue la scène seulement si l'alarme d'une maison est dans le mode choisi. Sinon, la scène s'arrête à cette action. Dans le sélecteur d'actions, elle se trouve dans la catégorie « Conditions » sous le nom « Si l'alarme est en mode ».

**Champs** (tous deux obligatoires) :

- **Maison** : la maison à vérifier.
- **Mode de l'alarme** : « Armée », « Désarmée », « Armée partiellement » ou « En mode panique ».

Exemple : une scène déclenchée par le détecteur de mouvement du salon, suivie de la condition « Si l'alarme est en mode » réglée sur « Armée », puis un message et une image de caméra envoyés vers vous. Sans la condition, la scène s'exécuterait aussi quand vous êtes chez vous.

La condition peut aussi servir dans un bloc [Si… Alors… Sinon](/fr/docs/scenes/if-then-else-action), pour agir différemment selon le mode.

## Limites

- Chaque action cible une seule maison. Avec plusieurs maisons, ajoutez une action par maison.
- Aucune des deux actions ne produit de [variable](/fr/docs/scenes/variables).
