---
id: while-loop-action
title: "Boucle « Tant que... Répéter... »"
description: "Utilisez l'action de boucle dans une scène Gladys Assistant pour répéter un groupe d'actions tant que des conditions sont réalisées, avec une limite de sécurité."
sidebar_label: Boucle
---

Cette action répète un groupe d'actions tant que ses conditions sont réalisées. Elle est utile pour attendre qu'une valeur atteigne un seuil, ou répéter une notification jusqu'à ce que quelque chose change. Elle est disponible depuis Gladys 4.86.

Vous la trouverez dans le sélecteur d'actions, catégorie « Conditions », sous le nom « Boucle "Tant que... Répéter..." ».

## Les blocs

- **Nombre maximum d'itérations (limite de sécurité)** : le nombre maximum de fois où les actions peuvent être répétées. Entre 1 et 10000. Laissé vide, la valeur par défaut est 1000.
- **Conditions** : les tests qui maintiennent la boucle. Cliquez sur « Ajouter une condition » pour en ajouter.
- **Répéter...** : les actions à répéter. Le bloc peut être replié ; il affiche alors le nombre d'actions qu'il contient.

## Fonctionnement de la boucle

1. Gladys évalue les conditions. Si elles sont toutes réalisées, elle exécute une fois les actions du bloc « Répéter... ». Si l'une ne l'est pas, la boucle se termine normalement et la scène continue avec l'action suivante.
2. Elle retourne à l'étape 1.

Les conditions sont reliées par un ET, et réévaluées **avant chaque itération**. Contrairement aux autres blocs, elles sont évaluées l'une après l'autre, dans l'ordre d'affichage.

C'est pourquoi vous pouvez ajouter une action « Récupérer le dernier état » parmi les conditions, avant une « Condition sur variables » : la valeur est rafraîchie à chaque itération, au lieu de comparer une valeur lue une seule fois avant la boucle. Les autres conditions possibles sont les mêmes que dans [Si... Alors... Sinon...](/fr/docs/scenes/if-then-else-action).

## Limite de sécurité

Quand le nombre maximum d'itérations est atteint, seule la boucle s'arrête : les actions suivantes de la scène sont quand même exécutées. Même si les actions de la boucle sont instantanées, Gladys laisse au moins 100 millisecondes entre deux itérations.

## Exemple : chauffer jusqu'à ce que la pièce soit assez chaude

1. Ajoutez une action « Allumer les prises » sur le radiateur.
2. Ajoutez une action « Boucle "Tant que... Répéter..." ».
3. Dans « Conditions », ajoutez une action « Récupérer le dernier état » sur le capteur de température de la pièce, puis une « Condition sur variables » qui vérifie que la variable « Dernière valeur de l'appareil » est inférieure à 20 °C.
4. Dans « Répéter... », ajoutez une action « Attendre » de 1 minute.
5. Après la boucle, ajoutez une action « Eteindre les prises » sur le radiateur.

Le radiateur reste allumé jusqu'à ce que la pièce atteigne 20 °C, ou jusqu'à ce que la boucle ait tourné 1000 fois.

Voir les [variables de scène](/fr/docs/scenes/variables) et les [fonctions mathématiques](/fr/docs/scenes/math-functions) pour utiliser des valeurs dans les conditions.

## Limites

- Sans aucune condition, la scène s'arrête avec une erreur : la boucle ne s'exécute pas.
- Une boucle sans aucune action dans « Répéter... » arrête aussi la scène avec une erreur.
- Gladys n'exécute pas les itérations en parallèle : une itération doit être terminée avant que les conditions soient réévaluées. Une action « Attendre » dans la boucle règle le rythme.
