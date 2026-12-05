---
id: backups
title: "Page Sauvegardes de votre instance"
description: "La page Sauvegardes liste les sauvegardes chiffrées Gladys Plus de votre instance : lancer une sauvegarde, en restaurer une en un clic, comprendre pourquoi elles échouent."
sidebar_label: Sauvegardes
---

La page **Sauvegardes** des paramètres sert à voir les sauvegardes de votre instance et à en restaurer une. Les sauvegardes Gladys sont une fonctionnalité de [Gladys Plus](/fr/docs/plus/intro) : cette page en est le côté instance. Pour les offres, la durée de conservation et le stockage des sauvegardes, voir [Sauvegardes Gladys Plus](/fr/docs/plus/backups).

Vous la trouvez dans `Paramètres / Sauvegardes`. Seuls les administrateurs peuvent l'ouvrir.

![La liste des sauvegardes dans les paramètres](../../../../../static/img/docs/fr/using-gladys/backups/backups-settings.webp)

## Avant de commencer

- Gladys Plus doit être configuré sur votre instance (voir [Connecter Gladys Plus](/fr/docs/plus/connect-gladys-plus)). Sinon, la page vous invite à le configurer dans l'onglet « Gladys Plus ».
- Les sauvegardes doivent être incluses dans votre offre Gladys Plus. Sinon, la page vous invite à passer à une offre supérieure.

## Ce que Gladys sauvegarde

Gladys crée une sauvegarde chiffrée de votre instance toutes les 24 heures. Vous seul pouvez déchiffrer les sauvegardes, avec la clé de sauvegarde définie dans l'onglet « Gladys Plus » des paramètres. Gardez cette clé en lieu sûr : sans la même clé, une sauvegarde ne peut pas être restaurée.

## La liste des sauvegardes

La page liste chaque sauvegarde avec sa date et sa taille.

- « Sauvegarder maintenant » lance une sauvegarde tout de suite, sans attendre la prochaine.
- Sur mobile, chaque sauvegarde est une ligne : touchez-la pour la restaurer.

## Restaurer une sauvegarde

1. Cliquez sur « Restaurer » sur la sauvegarde voulue, puis sur « Confirmer ». « Annuler » abandonne.
2. Gladys la restaure et redémarre : « Restauration de la sauvegarde en cours... » puis « Gladys Assistant est entrain de redémarrer... » s'affichent. Gladys revient à son état de la date de la sauvegarde, et tout ce qui a changé depuis est perdu.

La restauration fonctionne sur cette installation, ou sur n'importe quelle nouvelle installation : installez Gladys, connectez-la au même compte Gladys Plus, puis restaurez. Si la restauration échoue, vérifiez que vous utilisez la même clé de sauvegarde que celle utilisée lors de la sauvegarde, et définissez la bonne dans l'onglet « Gladys Plus ».

## Quand les sauvegardes échouent

Si aucune sauvegarde n'a réussi depuis un moment, la page affiche « Vos sauvegardes échouent », avec la date depuis laquelle aucune sauvegarde n'a réussi, la date de la dernière sauvegarde réussie et la dernière erreur. Gladys réessaie chaque nuit et quelques minutes après chaque démarrage. Les administrateurs sont prévenus dans la [discussion](/fr/docs/using-gladys/chat) à partir de la deuxième nuit d'échec, puis une fois par semaine tant que cela échoue, et sont informés dès qu'une sauvegarde réussit de nouveau. Le détail de chaque tentative est dans les [Tâches en arrière-plan](/fr/docs/using-gladys/background-jobs).

## Pages liées

- [Sauvegardes Gladys Plus](/fr/docs/plus/backups)
- [Connecter Gladys Plus](/fr/docs/plus/connect-gladys-plus)
- [Paramètres système](/fr/docs/using-gladys/system-settings)
