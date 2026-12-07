---
id: set-variable-action
title: Définir une variable
description: "Utilisez l'action Définir une variable dans une scène Gladys Assistant pour stocker un texte ou une valeur calculée et la réutiliser dans les actions suivantes."
sidebar_label: Définir une variable
---

Cette action définit une variable, que vous pourrez ensuite réutiliser dans les actions suivantes de la scène. Elle est utile pour calculer une valeur une seule fois et l'utiliser à plusieurs endroits, ou pour donner un nom lisible à une valeur. Elle est disponible depuis Gladys 4.86.

Vous la trouverez dans le sélecteur d'actions, catégorie « Avancé », sous le nom « Définir une variable ».

## Champs

- **Nom de la variable** : le nom sous lequel la variable apparaît dans le sélecteur de variables des actions suivantes (par exemple « temps d'attente »). Si vous le laissez vide, la variable s'appelle « Variable ».
- **Type de valeur** : « Texte » ou « Calculée ». Passer de l'un à l'autre efface la valeur de l'autre type.
  - **Texte** : la valeur est un texte. Il peut contenir d'autres variables : tapez `{{` pour en insérer une, venant d'une action placée avant celle-ci ou du déclencheur de la scène. Si le texte est un simple nombre (par exemple `123`), il est stocké comme un nombre, et peut donc être comparé à d'autres nombres dans une « Condition sur variables ».
  - **Calculée** : la valeur est le résultat d'un calcul, par exemple `2 * 3`. Vous pouvez y insérer des variables et utiliser les [fonctions mathématiques](/fr/docs/scenes/math-functions).

## Variable produite

L'action produit une variable, nommée comme vous l'avez choisi. Utilisez-la dans les actions suivantes de la scène, comme n'importe quelle autre variable : voir les [variables de scène](/fr/docs/scenes/variables).

## Exemple : un temps d'attente calculé une seule fois

Vous voulez attendre 5 minutes avant d'éteindre une lumière, et l'indiquer dans le message envoyé sur votre téléphone.

1. Ajoutez une action « Définir une variable » nommée « temps d'attente », de type « Calculée », avec la valeur `5 * 60` (secondes).
2. Ajoutez une action « Attendre » avec une durée calculée, et insérez la variable « temps d'attente ».
3. Ajoutez une action « Envoyer un message » dont le texte contient la variable « temps d'attente ».
4. Ajoutez une action « Eteindre les lumières ».

Pour changer le délai plus tard, il suffit de modifier la première action.

## Limites

- Une valeur « Calculée » doit donner un nombre. Si le calcul échoue ou ne renvoie pas un nombre, la scène s'arrête avec une erreur.
- Un texte qui ne peut pas être interprété arrête aussi la scène.
- La variable n'existe que pendant l'exécution de la scène, pour les actions qui suivent l'action « Définir une variable ». Elle n'est pas conservée entre deux exécutions.
