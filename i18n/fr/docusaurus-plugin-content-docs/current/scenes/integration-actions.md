---
id: integration-actions
title: Actions fournies par les intégrations
description: "Utilisez les actions de scène que les intégrations communautaires ajoutent à Gladys Assistant : où les trouver, comment leurs champs fonctionnent, comment lire leurs résultats."
sidebar_label: Actions d'intégration
---

Les intégrations communautaires peuvent ajouter leurs propres actions à l'éditeur de scènes, par exemple « Prendre un instantané » pour une intégration de caméra ou « Nettoyer ces pièces » pour un aspirateur. Elles fonctionnent comme les actions natives, et sont disponibles depuis Gladys 5.1.

## Où les trouver

Dans le sélecteur d'actions, les actions fournies par les intégrations installées sont listées dans une catégorie « Intégrations », à côté des catégories natives. La catégorie n'apparaît que si au moins une intégration installée fournit une action. Elle n'est pas proposée dans les conditions d'un bloc « Si… Alors… Sinon » ni d'une boucle, qui n'acceptent que des conditions natives.

Pour obtenir plus d'actions, installez une intégration depuis le [catalogue des intégrations communautaires](/fr/docs/integrations/community-integrations). Pour les déclencheurs qu'elles fournissent, voir [Déclencheurs fournis par les intégrations](/fr/docs/scenes/integration-triggers).

## Champs

Les champs sont déclarés par l'intégration : ils diffèrent donc d'une action à l'autre. Ils sont affichés avec les libellés et les textes d'aide de l'intégration, dans votre langue quand elle est traduite. Les champs obligatoires sont marqués d'une étoile.

- Les **champs texte** acceptent des [variables](/fr/docs/scenes/variables) : tapez `{{` pour insérer les informations du déclencheur ou les résultats des actions précédentes.
- Les **listes de choix** peuvent proposer les appareils de l'intégration ou les maisons de Gladys.
- Les nombres, interrupteurs et autres choix fonctionnent comme dans la configuration d'une intégration.

Si un champ obligatoire reste vide, la scène ne peut pas être enregistrée : Gladys nomme le champ et l'action.

## Résultats

Certaines actions renvoient des valeurs. Elles sont listées sous l'action comme « Résultats utilisables dans les étapes suivantes », et vous pouvez les utiliser dans les actions suivantes comme n'importe quelle [variable](/fr/docs/scenes/variables) : tapez `{{` et choisissez-les. Si l'action s'exécute de nouveau dans la même scène (dans une boucle, par exemple), ses résultats sont remplacés, jamais fusionnés.

## Ce qui se passe quand la scène s'exécute

Gladys envoie l'action, avec les valeurs de ses champs, à l'intégration, et attend sa réponse. Si l'intégration ne répond pas à temps ou signale un échec, seule cette action échoue.

## Si l'intégration est supprimée ou arrêtée

La scène conserve l'action, mais :

- intégration plus installée : l'action est signalée « Cette action est fournie par une intégration qui n'est plus installée. Elle échouera tant qu'elle n'est pas réinstallée. » ;
- intégration arrêtée : « L'intégration est arrêtée : cette action échouera tant qu'elle ne tourne pas. » ;
- la version installée ne fournit plus l'action : « Cette action n'est plus déclarée par la version installée de l'intégration. Elle échouera à l'exécution de la scène. »

Dans les trois cas, l'action échoue quand la scène s'exécute. Réinstallez ou démarrez l'intégration, ou remplacez l'action.

## Limites

- Les champs et les résultats dépendent de l'intégration : lisez sa page pour les détails.
- Les résultats sont des valeurs simples (un identifiant, un nombre, un court texte), jamais une image ou un fichier.
