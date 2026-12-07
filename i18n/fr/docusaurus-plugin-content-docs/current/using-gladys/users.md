---
id: users
title: "Utilisateurs et accès à distance"
description: "Gérez les personnes qui peuvent se connecter à Gladys : créer des utilisateurs, choisir le rôle administrateur ou utilisateur, réinitialiser un mot de passe, autoriser l'accès à distance via Gladys Plus."
sidebar_label: Utilisateurs
---

La page **Utilisateurs** liste les personnes qui peuvent se connecter à votre Gladys et, si vous utilisez [Gladys Plus](/fr/docs/plus/intro), leur accès à distance. Depuis Gladys 5.3.1, une seule page couvre les utilisateurs Gladys et les utilisateurs Gladys Plus.

Vous la trouvez dans `Paramètres / Utilisateurs`.

![Les utilisateurs dans les paramètres, avec l'accès à distance Gladys Plus](../../../../../static/img/docs/fr/using-gladys/users/users-settings.webp)

## Les rôles

Chaque utilisateur est soit **Administrateur**, soit **Utilisateur**.

- Un administrateur a tous les droits sur l'instance.
- Un utilisateur peut modifier son propre tableau de bord, discuter avec Gladys, voir ses calendriers et la carte. Il ne peut pas créer de scènes, modifier les paramètres ni changer la configuration d'une intégration.

Seuls les administrateurs peuvent créer, modifier et supprimer des utilisateurs. Vous ne pouvez pas changer votre propre rôle : un autre administrateur peut le faire pour vous.

## La liste des utilisateurs

Chaque utilisateur a une carte avec son nom, son rôle, et « vous » sur votre propre carte. Utilisez « Chercher un utilisateur » pour filtrer la liste.

## Créer un utilisateur

1. Cliquez sur « Nouveau ».
2. Remplissez le formulaire : prénom, nom, e-mail, langue, date de naissance, unités de température et de distance, photo de profil, et un mot de passe d'au moins 8 caractères saisi deux fois. Choisissez le « Rôle ».
3. Cliquez sur « Créer l'utilisateur ».

L'e-mail sert uniquement d'identifiant de connexion, et il n'est enregistré qu'en local. Deux utilisateurs ne peuvent pas avoir le même e-mail ni le même prénom (le prénom compose le sélecteur de l'utilisateur, utilisé dans l'API).

## Modifier un utilisateur

Cliquez sur « Éditer » sur la carte d'un utilisateur. Vous pouvez changer les mêmes informations qu'à la création, ainsi que le « Rôle ». Pour définir un nouveau mot de passe à un utilisateur qui a oublié le sien, utilisez « Réinitialiser le mot de passe » en bas du formulaire.

## Supprimer un utilisateur

Cliquez sur « Supprimer », puis sur « Confirmer ». Supprimer un utilisateur supprime aussi toutes les données qui lui sont associées : tableau de bord, position, préférences. Cette action est irréversible.

## Accès à distance avec Gladys Plus

Quand votre instance est connectée à Gladys Plus, la carte de chaque utilisateur affiche aussi un bloc « Accès à distance · Gladys Plus ». Pour contrôler Gladys depuis l'extérieur, une personne a besoin d'un compte Gladys Plus rattaché à son utilisateur Gladys (inclus dans votre abonnement, sans surcoût par personne), et un administrateur doit autoriser ses clés de chiffrement, ici, chez vous. Chaque utilisateur Gladys Plus a ses propres clés de chiffrement : les valider localement protège votre maison contre les attaques de l'homme du milieu. Personne, pas même les serveurs Gladys Plus, ne peut donner accès à votre instance sans cette validation.

Les statuts sont :

- « Pas d'accès à distance » : pas de compte Gladys Plus, l'utilisateur ne peut utiliser Gladys que depuis la maison.
- « Invitation envoyée » : en attente de la création du compte par la personne.
- « En attente de votre autorisation » : son compte est prêt. Comparez les « Empreintes des clés de chiffrement » avec celles affichées sur sa page Gladys Plus, puis activez l'interrupteur « Autorisé ».
- « Autorisé » : elle peut contrôler Gladys de n'importe où via Gladys Plus.
- « Clés modifiées » : ses clés ont changé (par exemple après une réinitialisation de mot de passe Gladys Plus), son accès a donc été révoqué. Vérifiez les nouvelles empreintes et autorisez-la à nouveau.

Actions disponibles sur la carte d'un utilisateur :

- « Inviter sur Gladys Plus » : envoie une invitation par e-mail, et choisit le rôle sur Gladys Plus (« Administrateur Gladys Plus » ou « Utilisateur Gladys Plus », indépendant du rôle sur Gladys). Le compte est rattaché automatiquement à cet utilisateur Gladys. « Annuler l'invitation » désactive le lien d'invitation.
- « Rattacher » : rattache un compte Gladys Plus existant qui n'est pas encore lié à un utilisateur Gladys. Ces comptes sont listés dans « Comptes Gladys Plus non liés à un utilisateur ».
- « Codes de récupération » : pour une personne qui a perdu son application à deux facteurs et ses codes de récupération, génère un nouveau jeu de codes à usage unique, affichés une seule fois. Vous confirmez avec votre propre mot de passe Gladys.
- « Réinitialiser la double authentification » : la personne se connecte avec son mot de passe et configure une nouvelle application d'authentification. Vous confirmez avec le code de votre propre application d'authentification.
- « Retirer de Gladys Plus » : la personne perd l'accès à distance et est retirée du compte Gladys Plus. Son utilisateur Gladys et ses données restent.

Voir [Authentification à deux facteurs](/fr/docs/plus/two-factor-authentication) et [Compte Gladys Plus](/fr/docs/plus/account).

## Pages liées

- [Profil](/fr/docs/using-gladys/profile)
- [Sessions](/fr/docs/using-gladys/sessions)
- [Connecter Gladys Plus](/fr/docs/plus/connect-gladys-plus)
