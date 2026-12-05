---
id: sessions
title: "Sessions : les appareils connectés à Gladys"
description: "La page Sessions liste les appareils connectés à votre compte Gladys et vos clés d'API, et permet d'en révoquer une pour déconnecter un appareil ou couper une clé d'API."
sidebar_label: Sessions
---

La page **Sessions** liste tout ce qui est connecté à votre compte Gladys : les navigateurs et téléphones où vous vous êtes connecté, et les clés d'API créées pour votre utilisateur. C'est là que vous coupez un accès dont vous ne voulez plus. Chaque utilisateur voit ses propres sessions.

Vous la trouvez dans `Paramètres / Sessions`.

![La liste des sessions dans les paramètres](../../../../../static/img/docs/fr/using-gladys/sessions/sessions-settings.webp)

## La liste

Chaque ligne indique :

- l'appareil : un nom construit à partir de son navigateur et de son système, ou « Appareil inconnu » quand Gladys ne peut pas le déterminer. Les clés d'API s'appellent « Clé API ».
- quand il a été enregistré (« Connexion : il y a 3 jours »).

Sur mobile, la liste est séparée en « Cet appareil », « Autres appareils » et « Clés d'API ».

## Révoquer une session

Cliquez sur « Révoquer » (l'icône corbeille) sur une ligne et confirmez.

- Pour un appareil, l'appareil est déconnecté de Gladys. Il devra se reconnecter.
- Pour une clé d'API, ce qui l'utilise ne peut plus joindre Gladys : voir [API HTTP](/fr/docs/api/rest-api).
- Si vous révoquez la session de l'appareil que vous utilisez, vous êtes déconnecté.

Révoquez une session que vous ne reconnaissez pas, ou quand un téléphone est perdu. Si vous pensez que quelqu'un connaît votre mot de passe, changez-le aussi : voir [Profil](/fr/docs/using-gladys/profile). Avec Gladys Plus, ajoutez l'[authentification à deux facteurs](/fr/docs/plus/two-factor-authentication).

## Pages liées

- [Profil](/fr/docs/using-gladys/profile)
- [Utilisateurs](/fr/docs/using-gladys/users)
- [API HTTP](/fr/docs/api/rest-api)
