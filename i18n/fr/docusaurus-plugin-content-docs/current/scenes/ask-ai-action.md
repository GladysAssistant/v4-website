---
id: ask-ai-action
title: Demander à l'IA
description: "Utilisez l'action Demander à l'IA dans une scène Gladys Assistant pour envoyer une question, avec une image de caméra facultative, et réutiliser la réponse."
sidebar_label: Demander à l'IA
---

Cette action envoie une question à l'IA de Gladys, et répond à un utilisateur par un message contenant la réponse. Si vous joignez une image de caméra, l'IA peut voir ce qu'il y a dessus et même faire une action en conséquence. La réponse est aussi disponible sous forme de variable pour les actions suivantes de la scène.

Vous la trouverez dans le sélecteur d'actions, catégorie « Avancé », sous le nom « Demander à l'IA ».

## Ce qu'il faut

L'action utilise le fournisseur d'IA de votre instance Gladys :

- **[Gladys Plus](/fr/docs/plus/intro)** (par défaut), ou
- une **intégration fournisseur d'IA** (depuis Gladys 5.3), sélectionnée dans `Intégrations / Intelligence Artificielle`, section « Fournisseur d'IA ». Avec votre propre fournisseur, l'action fonctionne sans abonnement Gladys Plus.

Voir [Intelligence artificielle](/fr/docs/integrations/openai) pour le détail. Si aucun fournisseur n'est disponible, l'éditeur affiche une invitation à s'abonner à Gladys Plus.

## Champs

- **Ma question pour l'IA** (obligatoire) : le texte envoyé à l'IA. Vous pouvez y insérer des variables : tapez `{{` dans le champ pour insérer une variable produite par une action placée avant celle-ci ou par le déclencheur de la scène.
- **Gladys répondra à** (obligatoire) : l'utilisateur qui reçoit la réponse. Par défaut, le premier utilisateur de la liste.
- **Envoyer via** : où la réponse est envoyée. La réponse reste toujours dans la conversation Gladys. « Tous les services configurés » (par défaut) l'envoie aussi à chaque service de messagerie configuré par l'utilisateur, « Conversation Gladys uniquement » la garde dans Gladys, ou vous pouvez choisir un seul service de messagerie.
- **Joindre une image de caméra (optionnel)** : une caméra dont la dernière image est envoyée avec la question. L'IA peut l'analyser.

## Variable produite

| Variable | Contenu |
| --- | --- |
| Réponse de l'IA | Le texte de la réponse de l'IA |

Utilisez-la dans les actions suivantes de la scène, par exemple dans une action « Envoyer un message » ou « Parler sur une enceinte », ou dans une « Condition sur variables ». Voir les [variables de scène](/fr/docs/scenes/variables).

## Exemple : vérifier la caméra de l'entrée

1. Déclencheur : le capteur de la porte d'entrée s'ouvre.
2. Ajoutez une action « Demander à l'IA » avec la question « Y a-t-il quelqu'un à la porte ? Réponds en une phrase courte. », et joignez la caméra de l'entrée.
3. Ajoutez une action « Parler sur une enceinte » avec la variable « Réponse de l'IA » comme texte, pour entendre la réponse dans le salon. Voir [Parler sur une enceinte](/fr/docs/scenes/play-notification-action).

## Limites

- La scène ne transmet à l'IA que la question et l'image, pas les autres variables de la scène. Mettez dans la question tout ce qu'elle doit savoir, à l'aide de variables.
- Si la requête échoue (fournisseur indisponible, délai dépassé, aucune réponse exploitable), la scène s'arrête après l'action.
- Avec Gladys Plus, les requêtes sont limitées à 3 000 requêtes texte et 500 requêtes image par mois et par compte. Votre consommation apparaît sur la page de l'intégration Intelligence Artificielle.
- Avec un fournisseur d'IA externe, le fournisseur voit la question et l'image. Choisissez-le avec soin.
