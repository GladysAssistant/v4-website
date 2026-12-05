---
id: system-settings
title: "Paramètres système"
description: "La page Système : état et mises à jour de Gladys, vérification de l'horloge, fuseau horaire, durée de l'historique, nettoyage de la base, migration DuckDB, logs, messages système et redémarrage."
sidebar_label: Paramètres système
---

La page **Système** montre l'état de la machine qui fait tourner Gladys et regroupe les réglages qui touchent toute l'instance. Seuls les administrateurs peuvent l'ouvrir.

Vous la trouvez dans `Paramètres / Système`.

![L'onglet Système des paramètres](../../../../../static/img/docs/fr/using-gladys/system-settings/system-settings.webp)

## État et mises à jour

Le haut de la page montre la connexion à Gladys, l'utilisation du disque, l'adresse IP de l'hôte, le temps de fonctionnement, la version de Gladys et, quand la machine l'expose, la température du CPU.

Dans la section « Opérations » :

- Gladys vérifie les nouvelles versions toute seule. « Vérifier les mises à jour » vérifie tout de suite.
- Quand une nouvelle version est disponible, « Mettre à jour maintenant » lance la mise à jour via Watchtower : seul le conteneur Gladys est mis à jour, les autres conteneurs de la machine ne sont pas touchés. Gladys redémarre et est indisponible quelques minutes. Les « Messages de Watchtower » montrent la progression.
- Si votre conteneur a été créé à partir d'une image qui pointe vers une version fixe, Gladys ne peut pas se mettre à jour : la page indique quelle image utiliser pour recréer le conteneur. Vos données ne sont pas stockées dans le conteneur.
- Si Gladys n'est pas connectée à Docker, la page indique qu'il faut démarrer Gladys avec le volume du socket Docker (voir l'[installation avec Docker](/fr/docs/installation/docker)).

La section « Conteneurs » liste les conteneurs Docker de la machine avec leur statut.

## Horloge

Gladys s'appuie sur l'horloge de la machine qui la fait tourner pour les scènes planifiées, l'historique et l'énergie. Si cette horloge est fausse, les scènes planifiées se lancent à la mauvaise heure et les états sont enregistrés avec une mauvaise date.

Depuis Gladys 5.3.3, Gladys compare son horloge avec celle de l'appareil que vous utilisez. Au-delà de 20 secondes d'écart, un avertissement « L'heure de Gladys est fausse » apparaît dans le menu, avec un bouton « Vérifier l'horloge », et la carte « Horloge » de cette page montre l'écart mesuré et l'état de la synchronisation de l'heure de la machine. Gladys ne contacte aucun service extérieur pour cette vérification.

- Si la synchronisation automatique de l'heure de la machine est désactivée, cliquez sur « Activer la synchronisation automatique de l'heure » : l'horloge devrait être corrigée en quelques minutes.
- Si la machine est déjà synchronisée, c'est probablement l'horloge de l'appareil que vous utilisez qui est fausse.
- Pour un conteneur (LXC par exemple), l'horloge est celle de la machine hôte : vérifiez la synchronisation de l'heure à cet endroit.

Une fois l'horloge corrigée, redémarrez Gladys pour que les scènes planifiées soient recalculées avec la bonne heure. Cliquez sur « Vérifier à nouveau » pour mesurer de nouveau l'écart.

## Heure et réseau

- **Fuseau horaire** : utilisé par les scènes planifiées.
- **Adresse locale (mDNS)** : Gladys s'annonce sur le réseau local sous un nom, et la page montre l'adresse où Gladys est joignable. Changez le nom si plusieurs instances Gladys tournent sur votre réseau. Utilisez uniquement des minuscules, des chiffres et des tirets, 63 caractères au maximum. Le changement s'applique immédiatement.

## Notifications

- **Canal des messages système** : Gladys envoie ses propres messages aux administrateurs (mise à jour de Gladys, échec de sauvegarde, batteries faibles, abonnement Gladys Plus, résumé hebdomadaire IA). Choisissez quel canal de messagerie les reçoit. Ils restent toujours visibles dans la conversation Gladys, voir [Discussion](/fr/docs/using-gladys/chat). Disponible depuis Gladys 5.2.
- **Alerte sur le niveau de batterie** : tous les samedis à 9h00, Gladys envoie un message à tous les administrateurs si le niveau de batterie d'un appareil passe sous le seuil que vous choisissez, en pourcentage. Vous pouvez activer ou désactiver l'alerte.

## Historique et données

- **Conserver l'historique des états des appareils** : durée de conservation des états de vos appareils : 1 semaine, 1 mois, 3 mois, 6 mois, 1 an, 2 ans, ou illimité. Les états plus anciens sont supprimés. Cet historique alimente les graphiques, la page [Activité](/fr/docs/using-gladys/activity) et l'[export CSV](/fr/docs/using-gladys/devices).
- **Délai avant expiration d'un état** : nombre d'heures après lesquelles l'état d'un capteur est considéré comme « expiré » et n'est plus affiché sur le tableau de bord.
- **Nettoyer la base de données SQLite** : « Lancer le nettoyage » supprime physiquement les anciennes données effacées de la base SQLite pour libérer de l'espace disque. Aucune donnée n'est supprimée, mais Gladys est indisponible tant que le nettoyage n'est pas terminé.

### Migration vers DuckDB

Les états de vos capteurs sont stockés dans une base dédiée, DuckDB, plus rapide pour l'historique. Gladys migre automatiquement vos anciennes données, et ne les supprime pas de SQLite pour éviter toute perte. La carte « Migration vers DuckDB » montre la progression, avec le nombre d'états dans SQLite et dans DuckDB. « Relancer la migration » la relance, et « Purger les états SQLite » supprime les états de SQLite une fois la migration terminée : lancez ensuite un nettoyage de la base pour libérer l'espace disque. La migration, le nettoyage des états orphelins et les autres tâches longues apparaissent dans les [Tâches en arrière-plan](/fr/docs/using-gladys/background-jobs).

## Maintenance

- **Télécharger les logs** : télécharge un fichier avec les derniers logs du conteneur Gladys (les 20 derniers Mo), utile pour une demande d'aide. Voir [Logs](/fr/docs/installation/logs).
- **Redémarrer / Éteindre l'hôte** : redémarre ou éteint la machine qui héberge Gladys. Après une extinction, Gladys et toutes vos automatisations restent arrêtées jusqu'au rallumage de la machine. Une confirmation est demandée. Ce n'est pas disponible sur toutes les installations : les boutons sont désactivés quand l'hôte ne le permet pas.

## Pages liées

- [Tâches en arrière-plan](/fr/docs/using-gladys/background-jobs)
- [Sauvegardes](/fr/docs/using-gladys/backups)
- [Dépannage](/fr/docs/installation/troubleshooting)
