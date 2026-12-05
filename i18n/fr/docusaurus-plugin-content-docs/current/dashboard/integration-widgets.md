---
id: integration-widgets
title: "Widgets fournis par les intégrations"
description: "Les intégrations communautaires peuvent ajouter leurs propres widgets au dashboard Gladys Assistant : les trouver dans le sélecteur, les configurer et corriger les erreurs courantes."
sidebar_label: Widgets d'intégrations
---

Depuis Gladys 5.1, une [intégration communautaire](/fr/docs/integrations/community-integrations) peut fournir ses propres widgets, en plus de ses appareils : une prévision de production solaire, la carte de nettoyage d'un aspirateur, le risque de pollen du jour... Ces widgets s'ajoutent au dashboard comme les widgets intégrés.

![Quatre widgets publiés par des intégrations communautaires, sur un dashboard Gladys](../../../../../static/img/articles/gladys-assistant-5-1/01-integration-widgets-fr.webp)

L'intégration décrit seulement ce qu'il faut afficher (titres, valeurs, jauges, listes d'états, un graphique, des images, des boutons). Gladys se charge de l'affichage : ces widgets suivent donc le thème, le mode sombre, la mise en page mobile et votre langue comme n'importe quel autre widget. Une intégration ne peut pas injecter de HTML ni de script dans votre dashboard.

Selon l'intégration, un widget peut avoir des boutons. Certains lancent une action directement, d'autres demandent d'abord une confirmation (« Lancer ... ? ») ou ouvrent un petit formulaire à remplir, puis « Envoyer ».

## Prérequis

Installez une intégration qui fournit des widgets et vérifiez qu'elle est démarrée. Consultez la page de l'intégration pour voir les widgets qu'elle propose.

## Configuration

Allez sur le dashboard et passez en mode édition. Dans le sélecteur de widgets, les widgets des intégrations installées sont listés dans leur propre section, « Widgets d'intégrations », avec le nom de l'intégration qui fournit chacun. Le fonctionnement général de l'édition est décrit dans [la page du dashboard](/fr/docs/dashboard/intro).

Sélectionnez le widget. Son éditeur affiche le nom, l'icône et la description du widget, l'intégration qui le fournit (avec son état si elle n'est pas démarrée), puis :

- **Nom du widget (optionnel)** : le titre de la carte. Par défaut, le nom du widget.
- **Paramètres du widget** : les paramètres déclarés par l'intégration, quand elle en a (par exemple quel appareil, quelle maison, quelle région ou quelle période). Le formulaire est généré par Gladys à partir de la déclaration de l'intégration. Laissez un champ vide pour utiliser sa valeur par défaut.

Cliquez sur « Enregistrer » pour appliquer.

## Ce qu'affiche le widget en cas de problème

- **« Cette intégration n'est plus installée. »** : l'intégration a été désinstallée. Le widget reste sur le dashboard : modifiez le dashboard pour le retirer, ou réinstallez l'intégration pour le retrouver à l'identique.
- **« L'intégration est arrêtée. »** : démarrez l'intégration. Un bouton « Ouvrir l'intégration » mène à sa page.
- **« Les données du widget sont indisponibles. »** : l'intégration n'a pas répondu. Utilisez « Réessayer ».
- **« Vérifiez les paramètres de ce widget. »** : un paramètre est invalide, par exemple après une mise à jour de l'intégration. Modifiez le dashboard pour corriger les paramètres.
- **« Ce widget nécessite une version plus récente de Gladys. »** : mettez Gladys à jour.
- **« Rien à afficher pour le moment. »** : l'intégration n'a renvoyé aucun contenu.

## Limites

- Une intégration peut fournir au maximum 5 widgets.
- La taille d'un widget est limitée : au maximum 8 composants, un seul composant principal (un graphique, une liste ou une image), 6 tuiles de valeur et 4 boutons. Gladys décide de l'ordre d'affichage.
- Les paramètres d'un widget sont enregistrés dans le dashboard : ils sont donc visibles par tous les utilisateurs d'un dashboard public. Des mots de passe ou des jetons ne peuvent pas être des paramètres de widget.
