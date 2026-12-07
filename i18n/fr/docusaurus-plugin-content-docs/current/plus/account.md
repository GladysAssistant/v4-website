---
id: account
title: "Compte Gladys Plus : utilisateurs et abonnement"
description: "Gérez votre compte Gladys Plus : inviter la famille, donner les droits d'administrateur, retirer un utilisateur, réinitialiser la 2FA de quelqu'un, gérer abonnement, factures et paiement."
sidebar_label: Compte et abonnement
---

Un compte Gladys Plus est partagé par les personnes d'un foyer. Il a un ou plusieurs **utilisateurs**, et un **abonnement** (voir [Les offres Lite et Plus](/fr/docs/plus/plans)). Le prix est par maison, pas par personne : inviter les personnes de votre foyer ne coûte rien de plus.

Chaque utilisateur a un rôle sur Gladys Plus :

- **Administrateur Gladys Plus** : peut inviter et retirer des personnes, réinitialiser la double authentification de quelqu'un et gérer l'abonnement.
- **Utilisateur Gladys Plus** : peut utiliser Gladys à distance, rien de plus.

Ce rôle est indépendant du rôle de la personne dans votre Gladys local. La personne qui a créé le compte est administratrice.

## Utilisateurs

### Inviter quelqu'un

Seul un administrateur Gladys Plus peut inviter. Le plus simple est de le faire depuis votre Gladys local, car la personne est alors rattachée tout de suite à un utilisateur Gladys :

1. Ouvrez votre Gladys, puis **Paramètres > Utilisateurs**.
2. Sur la carte de l'utilisateur Gladys à inviter, dans la section **« Accès à distance · Gladys Plus »**, cliquez sur **« Inviter sur Gladys Plus »**.
3. Saisissez l'adresse e-mail, choisissez le **« Rôle sur Gladys Plus »** (administrateur ou utilisateur) et cliquez sur **« Envoyer l'invitation »**.

La personne reçoit un e-mail avec un lien pour créer son compte Gladys Plus. Ce compte est rattaché automatiquement à l'utilisateur Gladys. La personne doit créer son compte depuis ce lien : s'inscrire plutôt sur la [page Gladys Plus](/fr/plus/) créerait un compte séparé, avec son propre abonnement.

Une fois le compte créé, un administrateur de votre Gladys doit **autoriser** ses clés de chiffrement, à la maison : dans **Paramètres > Utilisateurs**, vérifiez que les empreintes des clés correspondent à celles affichées sur la page Gladys Plus de la personne, puis activez l'interrupteur **« Autorisé »**. Tant que ce n'est pas fait, la personne ne peut pas contrôler votre Gladys à distance.

Une invitation en attente peut être annulée avec **« Annuler l'invitation »** : le lien reçu par la personne ne fonctionne plus. Une adresse e-mail ne peut pas être invitée deux fois, ni si elle appartient déjà au compte.

### Retirer un utilisateur

Un administrateur retire une personne du compte avec **« Retirer de Gladys Plus »** sur sa carte, puis **« Confirmer »**. La personne perd son accès à distance et quitte le compte Gladys Plus. Son utilisateur Gladys et ses données restent dans votre Gladys.

Quand quelqu'un est retiré, Gladys Plus :

- déconnecte tous ses appareils connectés ;
- révoque ses clés Open API ;
- génère une nouvelle clé pour les liens de facturation (les liens vers le portail d'abonnement qu'elle avait reçus ne fonctionnent plus).

Vous ne pouvez pas vous retirer vous-même du compte.

### Réinitialiser la double authentification de quelqu'un

Si une personne a perdu son application d'authentification et ses codes de récupération, un autre administrateur peut réinitialiser sa double authentification, avec son propre code 2FA. Un administrateur ne peut pas réinitialiser la sienne. Voir [Demander à un autre administrateur de réinitialiser votre 2FA](/fr/docs/plus/two-factor-authentication#reset-by-another-admin).

## Abonnement

L'abonnement est géré par les administrateurs du compte. Le paiement est géré par Stripe : Gladys ne voit jamais votre numéro de carte.

### Le gérer dans Stripe

Ouvrez **Paramètres > Facturation**, puis cliquez sur **« Gérer la facturation dans Stripe »**. Cela ouvre le portail client Stripe de votre compte, pour gérer votre abonnement et vos factures. Seuls les administrateurs du compte y ont accès.

Si un paiement échoue, votre abonnement est suspendu : voir [Les offres Lite et Plus](/fr/docs/plus/plans) pour ce que fait Gladys, et mettez à jour votre moyen de paiement ici.

### Résilier et se réabonner

Un administrateur peut résilier l'abonnement. La résiliation s'applique immédiatement : le compte est alors marqué comme résilié, et les fonctions Plus cessent de marcher. Un administrateur peut se réabonner plus tard depuis le même compte : cela démarre un nouvel abonnement mensuel, vous ne perdez pas vos utilisateurs.

### Passer à l'offre annuelle

Un administrateur d'un compte **Plus** avec un abonnement mensuel peut passer à l'offre annuelle. Le paiement est calculé au prorata, selon votre mois en cours. Ce changement n'est pas disponible avec un abonnement Lite. Les tarifs sont sur la [page Gladys Plus](/fr/plus/).

### Factures

Gladys Plus conserve la liste de vos paiements réussis, avec un lien pour consulter chaque facture et son PDF.
