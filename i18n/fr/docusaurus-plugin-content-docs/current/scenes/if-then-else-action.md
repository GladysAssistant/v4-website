---
id: if-then-else-action
title: "Condition « Si... Alors... Sinon... »"
description: "Utilisez l'action Si... Alors... Sinon... dans une scène Gladys Assistant pour suivre un chemin différent selon une ou plusieurs conditions."
sidebar_label: Si... Alors... Sinon...
---

Cette action permet à une scène de suivre un chemin différent selon une condition : si les conditions sont réalisées, un groupe d'actions s'exécute, sinon un autre. Contrairement à « Condition sur variables », qui arrête la scène quand la condition n'est pas réalisée, la scène continue après un bloc Si... Alors... Sinon...

Vous la trouverez dans le sélecteur d'actions, catégorie « Conditions », sous le nom « Condition "Si... Alors... Sinon..." ».

## Les trois blocs

- **Conditions** : les tests à effectuer. Cliquez sur « Ajouter une condition » pour en ajouter.
- **Alors...** : les actions à exécuter si toutes les conditions sont réalisées.
- **Sinon...** : les actions à exécuter si au moins une condition n'est pas réalisée. Ce bloc est facultatif : laissé vide, il ne se passe rien dans ce cas.

Les blocs « Alors... » et « Sinon... » peuvent être repliés. Repliés, ils affichent le nombre d'actions qu'ils contiennent.

## Conditions disponibles

Les conditions que vous pouvez ajouter sont :

- Condition sur variables
- Condition temporelle
- Planning horaire
- Condition sur EDF-Tempo
- Condition sur Ecowatt ( France )
- Condition sur le prix de l'électricité
- Si l'alarme est en mode
- Condition sur un évènement d'un calendrier
- Récupérer les évènements d'un calendrier
- Si la maison est vide / Si la maison n'est pas vide

Voir [Condition sur variables](/fr/docs/scenes/continue-only-if-action) et [Condition temporelle](/fr/docs/scenes/time-condition) pour les plus courantes.

### ET et OU

Les conditions du bloc sont reliées par un ET : **toutes** doivent être réalisées pour que le bloc « Alors... » s'exécute.

Pour faire un OU, utilisez un seul bloc « Condition sur variables » et ajoutez-y plusieurs conditions avec le bouton « + OU ».

## Variables

- Une variable produite **avant** le bloc (par exemple par une action « Récupérer le dernier état ») peut être utilisée dans les conditions et dans les deux branches.
- Une variable produite par une condition (par exemple l'évènement trouvé par « Condition sur un évènement d'un calendrier ») peut être utilisée dans les branches.

Voir les [variables de scène](/fr/docs/scenes/variables).

## Exemple : une action différente selon la température

Vous voulez démarrer un ventilateur quand le salon est chaud, et fermer les volets sinon.

1. Ajoutez une action « Récupérer le dernier état » et sélectionnez le capteur de température du salon.
2. Ajoutez une action « Condition "Si... Alors... Sinon..." ».
3. Dans « Conditions », ajoutez une « Condition sur variables » : la température est supérieure à 25 °C.
4. Dans « Alors... », ajoutez une action « Allumer les prises » sur le ventilateur.
5. Dans « Sinon... », ajoutez une action pour fermer les volets.

## Limites

- Les conditions sont évaluées en même temps, pas l'une après l'autre. Si une condition dépend d'une variable produite par une autre condition du même bloc, utilisez deux blocs imbriqués.
- Sans aucune condition, le bloc « Alors... » s'exécute toujours.
- Une condition qui échoue à cause d'une erreur (et non parce qu'elle n'est pas réalisée) arrête la scène.
