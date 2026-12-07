---
id: phone
title: Utiliser Gladys Assistant sur son smartphone
description: "Utilisez Gladys Assistant sur votre téléphone en PWA : installez-la sur Android et iOS, avec un accès distant chiffré de bout en bout via Gladys Plus."
sidebar_label: Sur votre smartphone
---

Gladys Assistant est une PWA ([Progressive Web App](https://fr.wikipedia.org/wiki/Progressive_web_app)), c'est une application web qui peut s'installer sur n'importe quel appareil : iOS, Android, Windows, Mac, etc...

Comme Gladys n'est disponible par défaut que sur votre réseau local, par défaut si vous installez Gladys sur votre téléphone, vous n'aurez accès à Gladys que depuis chez vous.

Pour palier à ça, nous proposons [Gladys Plus](/fr/plus), un service qui proxy le traffic de [plus.gladysassistant.com](https://plus.gladysassistant.com/) à votre instance locale Gladys, tout ça en chiffré de bout en bout pour respecter votre vie privée, et sans configuration !

Si vous voulez utiliser Gladys uniquement en local, ou via votre propre domaine, suivez ce tutoriel de la même façon, en remplaçant l'URL de Gladys Plus par l'URL de votre instance Gladys.

Voici Gladys sur un téléphone : la page de connexion de Gladys Plus, puis votre tableau de bord une fois Gladys installée comme une application.

![La page de connexion de Gladys Plus et le tableau de bord de Gladys sur un téléphone](../../../../../static/img/docs/fr/installation/phone/gladys-plus-on-phone.jpg)

## Sur Android

Il est très simple d'installer Gladys sur un téléphone ou une tablette Android.

1. Ouvrez [plus.gladysassistant.com](https://plus.gladysassistant.com/) dans Chrome et connectez-vous avec votre compte Gladys Plus.
2. Chrome peut vous proposer d'installer Gladys avec un bandeau en bas de l'écran : appuyez dessus.
3. Si le bandeau n'apparaît pas, appuyez sur les 3 petits points en haut à droite, puis sur "Installer l'application" (ou "Ajouter à l'écran d'accueil", selon votre version de Chrome), et confirmez.

C'est bon ! Gladys a maintenant sa propre icône sur votre écran d'accueil et s'ouvre en plein écran, comme une application native.

## Sur iOS

Il est très simple d'installer Gladys sur un appareil iOS (autant un iPhone qu'un iPad).

1. Ouvrez [plus.gladysassistant.com](https://plus.gladysassistant.com/) dans Safari et connectez-vous avec votre compte Gladys Plus.
2. Appuyez sur le bouton "Partager". Sur les versions récentes d'iOS, il se trouve dans le menu "⋯" à côté de la barre d'adresse.
3. Appuyez sur "Sur l'écran d'accueil".
4. Donnez un nom à l'application, et appuyez sur "Ajouter".

C'est bon, vous avez installé Gladys sur votre téléphone !

## Utiliser Gladys sur votre téléphone

En dessous de 768 pixels de large (ou sur un téléphone tenu en paysage), Gladys passe à une mise en page pensée pour le doigt : grandes zones tactiles, champs qui ne font pas zoomer l'iPhone, rien qui défile sur le côté, rien de supprimé en un seul appui, et une confirmation avant de perdre des changements non enregistrés, geste « retour » du téléphone compris. Sur ordinateur, rien ne change.

### Tableau de bord

Depuis Gladys 5.3.6, le contenu d'un tableau de bord se modifie depuis le tableau de bord lui-même, et chaque changement est enregistré tout de suite, avec « Annuler ».

- Un appui long sur un widget ouvre son menu : ajouter des appareils, les renommer et les réordonner, déplacer ou retirer le widget, modifier la disposition.
- Le « + » en bas de l'écran ajoute un appareil ou un widget.
- Sur la page d'un appareil, « Ajouter à un tableau de bord » vous laisse choisir le tableau de bord.

L'éditeur de disposition reste pour la disposition : un bouton « Déplacer vers… » déplace un widget vers n'importe quelle colonne de n'importe quelle section, et « Réorganiser » replie les widgets pour réarranger vite un long tableau de bord (depuis Gladys 5.3.3). Les panneaux de modification montent depuis le bas de l'écran. Voir [Tableau de bord](/fr/docs/dashboard/intro).

### Scènes

La liste des scènes a une recherche, des pastilles d'étiquettes, et une ligne par scène avec sa dernière exécution et un bouton pour la lancer. Glissez une scène vers la gauche pour la désactiver ou la dupliquer. L'éditeur est une chronologie numérotée (« Quand », puis « Alors »), et chaque déclencheur, action ou condition s'ouvre dans un panneau avec le même formulaire que sur ordinateur. Voir [Scènes](/fr/docs/scenes/intro).

### Appareils, maisons et zones

- La page [Appareils](/fr/docs/using-gladys/devices), les pages d'appareil et les onglets « Appareils » et « Découverte » des intégrations montrent une ligne par appareil. Un appui ouvre l'appareil dans un panneau.
- [Maisons et pièces](/fr/docs/using-gladys/houses-and-rooms) : les pièces s'ajoutent avec des suggestions de pièces courantes, « Utiliser ma position actuelle » place la maison, et le code d'alarme se tape sur un pavé numérique.
- [Plans et zones](/fr/docs/using-gladys/map) : la carte occupe tout l'écran. Touchez pour placer une zone, faites-la glisser pour la déplacer, faites glisser sa poignée pour la redimensionner. Deux boutons la placent à votre position ou sur votre maison.

### Paramètres

[Sessions](/fr/docs/using-gladys/sessions), [Sauvegardes](/fr/docs/using-gladys/backups), [Tâches en arrière-plan](/fr/docs/using-gladys/background-jobs), [Paramètres système](/fr/docs/using-gladys/system-settings), services et clés Open API sont des listes de lignes. Révoquer une session, restaurer une sauvegarde, redémarrer ou éteindre l'hôte demande d'abord une confirmation. La première configuration est aussi pensée pour le téléphone : cinq étapes en plein écran avec une barre de progression.
