---
id: alarm-trigger
title: Déclencheurs de l'alarme
description: "Lancez des scènes Gladys Assistant sur les six évènements de l'alarme d'une maison : armement, armée, partielle, désarmée, panique et trop de codes invalides."
sidebar_label: Alarme
---

L'alarme d'une maison dans Gladys envoie des évènements qui peuvent lancer une scène. Il y a six déclencheurs d'alarme, dans la catégorie « Alarme » du sélecteur de déclencheurs. Ils n'ont tous qu'un seul paramètre : la **Maison** concernée.

Pour configurer l'alarme elle-même (modes, code, délai, mode tablette), voir [la page de l'alarme](/fr/docs/dashboard/alarm).

## Les six déclencheurs

- **L'alarme est en cours d'armement** : l'alarme a reçu l'ordre de s'armer. Si un délai avant armement est défini sur la maison, la scène se lance au début de ce délai : vous pouvez par exemple émettre un son pour vous dire de quitter la maison. Sans délai, elle se lance juste avant « L'alarme est armée ».
- **L'alarme est armée** : l'alarme est armée, après le délai s'il y en a un.
- **L'alarme est armée partiellement** : l'alarme passe en mode partiel (nuit).
- **L'alarme est désarmée** : l'alarme est désarmée.
- **L'alarme est en mode panique** : le mode panique est déclenché.
- **Alarme : Trop de codes invalides** : quelqu'un a saisi un mauvais code d'alarme trop de fois. La scène se lance à chaque échec à partir de 3 essais ratés, pendant que le clavier est verrouillé.

## Exemples

- Quand l'alarme est armée, éteindre toutes les lumières et vous envoyer un message.
- Quand le mode panique est déclenché, envoyer l'image d'une caméra à un proche et faire sonner la sirène.
- Quand il y a trop de codes invalides, vous envoyer un message : quelqu'un essaie de déverrouiller l'alarme depuis une tablette murale.

Pour vérifier le mode actuel dans une scène, ou le changer, voir les [actions de l'alarme](/fr/docs/scenes/alarm-actions).
