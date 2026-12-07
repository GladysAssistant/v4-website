---
id: energy-price
title: "Widget prix de l'électricité"
description: "Affichez le prix du kWh de votre contrat d'électricité sur le tableau de bord de Gladys Assistant : tranche en cours, fin de la tranche, prochain prix et consommation du jour."
sidebar_label: Prix de l'électricité
---

Le widget « Prix de l'électricité » affiche le prix de votre électricité à l'instant présent, selon le contrat d'énergie de votre compteur.

![Le widget prix de l'électricité : le prix actuel, jusqu'à quand il s'applique, et le suivant](../../../../../static/img/articles/gladys-assistant-5-2/05-energy-price-widget-fr.webp)

Il affiche :

- le prix actuel du kWh, avec la devise du contrat (par exemple 0,1609 €/kWh) ;
- un badge avec la tranche en cours, quand le contrat en a une (par exemple « Bleu pleines ») ;
- « Jusqu'à ... », l'heure du changement de prix, suivie du prochain prix et de sa tranche. Si le changement n'a pas lieu aujourd'hui, le jour est indiqué aussi ;
- « Aujourd'hui : ... kWh », la consommation du compteur depuis le début de la journée.

Il fonctionne avec tous les contrats, quels que soient le fournisseur ou le pays, et se rafraîchit toutes les 5 minutes (et juste après un changement de tranche). Le widget est disponible depuis Gladys 5.2.

## Prérequis

Il vous faut un compteur électrique avec un contrat d'énergie, créé dans l'intégration Suivi de l'énergie. Suivez le [guide du suivi de l'énergie](/fr/docs/integrations/energy-monitoring) (étape « Créer votre contrat d'énergie »). Sans aucun contrat, le widget affiche « Aucun contrat d'électricité pour le moment. » et l'éditeur renvoie vers l'intégration.

## Configuration

Allez sur le tableau de bord et cliquez sur « Éditer ». Ajoutez ensuite un widget « Prix de l'électricité » (voir [le tableau de bord](/fr/docs/dashboard/intro) pour le fonctionnement général de l'édition). L'éditeur propose :

| Option | Ce qu'elle fait |
| --- | --- |
| « Nom du widget (optionnel) » | Le titre du widget (« Nom affiché sur le dashboard »). Vide : le widget prend le nom du contrat, sinon celui du compteur. |
| « Compteur électrique » | Le compteur à suivre. Par défaut, « Compteur principal ». Le widget affiche le prix du contrat actif sur ce compteur : lors d'un changement de tarif, créez le nouveau contrat et le widget le suivra, sans rien reconfigurer. |

Un aperçu s'affiche en bas de l'éditeur. Cliquez sur « Sauvegarder » quand vous avez terminé.

## Limites

- Si le compteur n'a aucun contrat couvrant la date du jour, le widget affiche « Aucun contrat actif sur ... en ce moment. » et un lien « Gérer les contrats ». Il n'affiche jamais le prix d'un contrat expiré.
- « Prix inconnu » s'affiche quand le contrat ne peut pas donner de prix à cet instant.
- Si le compteur ou ses contrats ont été supprimés, le widget affiche « Impossible de charger le prix de l'électricité. Vérifiez que le compteur et ses contrats existent toujours. »
- Avec plusieurs compteurs, créez un widget par compteur.

Le prix peut aussi lancer une scène : voir le [déclencheur](/fr/docs/scenes/energy-price-trigger) « Changement de prix de l'électricité » et la [condition](/fr/docs/scenes/energy-price-condition) « Condition sur le prix de l'électricité ». Pour voir ce que vous avez dépensé, utilisez le [widget consommation énergétique](/fr/docs/dashboard/energy-consumption).
