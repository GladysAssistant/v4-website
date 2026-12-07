---
id: current-date-time-action
title: Récupérer la date et l'heure
description: "Utilisez l'action Récupérer la date et l'heure dans une scène Gladys Assistant pour réutiliser la date, l'heure et un timestamp dans les actions suivantes."
sidebar_label: Date et heure actuelles
---

Cette action récupère la date et l'heure actuelles, afin de pouvoir les utiliser dans les actions suivantes de la scène : dans un message, dans un calcul, ou pour comparer avec une autre date stockée plus tôt.

Vous la trouverez dans le sélecteur d'actions, catégorie « Avancé », sous le nom « Récupérer la date et l'heure ».

## Champ

- **Précision** : « Seconde », « Minute » (par défaut), « Heure » ou « Jour ». Toutes les variables de l'action sont tronquées à cette précision. Choisissez « Seconde » si vous avez besoin d'un timestamp exact pour un calcul.

## Variables produites

La date et l'heure sont dans le fuseau horaire configuré dans Gladys, pas celui du serveur.

| Variable | Contenu | Exemple avec la précision « Minute » |
| --- | --- | --- |
| Date et heure actuelles | Date et heure | `2026-12-05 14:32` |
| Date actuelle | Date, `AAAA-MM-JJ` | `2026-12-05` |
| Heure actuelle | Heure | `14:32` |
| Timestamp actuel | Timestamp Unix, en secondes, utilisable dans un calcul | un nombre |

L'heure suit la précision choisie : `14:32:10` avec « Seconde », `14:00` avec « Heure ». Avec la précision « Jour », la variable date et heure est uniquement la date, et la variable heure vaut `00:00`.

Voir les [variables de scène](/fr/docs/scenes/variables) pour les insérer dans les actions suivantes.

## Exemple : depuis combien de temps la porte a été ouverte

Vous voulez savoir il y a combien de minutes la porte a été ouverte.

1. Ajoutez une action « Récupérer la date et l'heure » avec la précision « Seconde ».
2. Dans une action « Définir une variable » de type « Calculée », soustrayez le timestamp de la dernière ouverture (stocké plus tôt dans une variable ou une valeur d'appareil) à la variable « Timestamp actuel », puis divisez par 60. Voir [Définir une variable](/fr/docs/scenes/set-variable-action) et les [fonctions mathématiques](/fr/docs/scenes/math-functions).
3. Utilisez le résultat dans une action « Envoyer un message ».

## Limites

- L'action donne l'heure au moment où elle s'exécute, pas celle du déclenchement de la scène.
- Les variables sont tronquées, pas arrondies : à 14:32:50 avec la précision « Minute », l'heure vaut `14:32`.
