---
id: backups
title: "Les sauvegardes Gladys Plus"
description: "Comment fonctionnent les sauvegardes Gladys Plus : sauvegardes chiffrées quotidiennes, contenu, clé de sauvegarde, alertes de santé, durée de conservation et restauration."
sidebar_label: Sauvegardes
---

Avec l'offre **Plus** (voir [Les offres Lite et Plus](/fr/docs/plus/plans)), Gladys sauvegarde votre instance chaque jour et stocke la sauvegarde, chiffrée, sur Gladys Plus. Si votre disque meurt ou si vous changez de machine, vous la restaurez en quelques clics.

## Quand les sauvegardes ont lieu

- Gladys crée **une sauvegarde par jour calendaire**, dans votre fuseau horaire. Une vérification a lieu chaque nuit (elle démarre entre 2 h et 4 h du matin) et lance la sauvegarde après un délai aléatoire, pour que toutes les instances n'envoient pas leurs données au même moment.
- La vérification a aussi lieu une fois en journée et quelques minutes après chaque démarrage : un jour manqué, pour une raison quelconque (coupure de courant, pas d'internet), est rattrapé.
- Vous pouvez lancer une sauvegarde vous-même : allez dans **Paramètres > Sauvegardes** et cliquez sur **« Sauvegarder maintenant »**.

Les sauvegardes ne se font que si votre instance est [connectée à Gladys Plus](/fr/docs/plus/connect-gladys-plus) et que votre abonnement est actif. Quand il est suspendu, les sauvegardes sont en pause jusqu'au paiement, voir [Les offres Lite et Plus](/fr/docs/plus/plans).

## Ce que contient une sauvegarde

- **La base de données SQLite** : utilisateurs, maisons et pièces, appareils, scènes, tableaux de bord, réglages des intégrations...
- **L'historique des capteurs**, exporté depuis DuckDB en fichiers Parquet (compressés en ZSTD).

Les deux sont rassemblés dans une seule archive, **chiffrée avec votre clé de sauvegarde** avant de quitter votre Gladys. Gladys Plus ne stocke que le fichier chiffré : il ne peut pas le lire.

Ce qui n'est pas dans la sauvegarde : les fichiers qui vivent en dehors de la base de données de Gladys, comme vos flux Node-RED ou les données de Matterbridge. Voir [Changer de machine](/fr/docs/installation/migrate) pour la liste.

## La clé de sauvegarde

Les sauvegardes sont chiffrées avec une clé que vous enregistrez dans votre Gladys : **Paramètres > Gladys Plus**, section **« Clé de sauvegarde »**. Gladys Plus ne connaît pas cette clé. **Sans elle, une sauvegarde ne peut pas être restaurée** : notez-la en dehors de Gladys, dans un gestionnaire de mots de passe par exemple.

Déconnecter Gladys Plus de votre instance efface la clé de l'instance : enregistrez-la avant.

## Santé des sauvegardes et alertes

Si aucune sauvegarde ne réussit, **Paramètres > Sauvegardes** affiche le message **« Vos sauvegardes échouent »**, avec la date de la dernière sauvegarde réussie et la dernière erreur.

- Gladys réessaie chaque nuit, et quelques minutes après chaque démarrage.
- Les administrateurs sont prévenus dans la conversation Gladys à partir de la **deuxième nuit d'échec**, puis une fois par semaine tant que ça échoue.
- Une fois prévenus, ils sont informés dès qu'une sauvegarde réussit à nouveau.

Plus de détails dans l'onglet **« Tâches »** des paramètres.

## Combien de temps les sauvegardes sont conservées

Gladys Plus ne garde pas toutes les sauvegardes indéfiniment : les **3 sauvegardes les plus récentes** sont toujours conservées, puis une sauvegarde par mois sur les 6 derniers mois. Les plus anciennes sont supprimées.

## Taille maximale

La sauvegarde chiffrée a une taille maximale : Gladys Plus refuse l'envoi d'un fichier trop volumineux. La sauvegarde échoue alors et les alertes de santé ci-dessus s'appliquent.

## Restaurer une sauvegarde

Dans une instance connectée à Gladys Plus, ouvrez **Paramètres > Sauvegardes**, puis cliquez sur **« Restaurer »** sur la sauvegarde voulue et sur **« Confirmer »**. Gladys revient à l'état de cette sauvegarde et redémarre : tout ce qui a changé depuis est perdu.

Sur une nouvelle installation, cliquez sur **« Restauration Gladys Plus »** sur l'écran d'accueil, connectez-vous avec votre compte Gladys Plus, saisissez votre clé de sauvegarde et choisissez une sauvegarde. La procédure complète est dans [Changer de machine](/fr/docs/installation/migrate).

Pendant une restauration, Gladys remplace la base SQLite, puis reconstruit l'historique des capteurs à partir des fichiers Parquet (la restauration de cette étape a été corrigée dans Gladys 5.3.7).

Si la restauration échoue, vérifiez que la clé de sauvegarde est bien celle utilisée lors de la sauvegarde : vous pouvez la modifier dans **Paramètres > Gladys Plus**.
