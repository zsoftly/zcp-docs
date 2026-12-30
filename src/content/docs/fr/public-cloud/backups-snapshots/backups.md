---
title: Sauvegardes
sidebar_position: 3
---

Une sauvegarde est une copie d'une instance conservée à part de celle-ci et effectuée selon un
forfait de sauvegarde. Utilisez les sauvegardes pour récupérer après une suppression accidentelle,
une défaillance logicielle ou un incident de sécurité. Vous pouvez lancer une sauvegarde à tout
moment ou en planifier selon un calendrier.

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) des
forfaits de sauvegarde et des destinations de restauration. Une restauration qui crée une instance
nécessite aussi un forfait de calcul admissible dans la région de destination.

## Facturation

Chaque sauvegarde est facturée selon l'espace de stockage qu'elle occupe, jusqu'à ce que vous la
supprimiez ou que la rétention la supprime. Le coût dépend de la taille stockée et du nombre de
sauvegardes conservées. Supprimer un calendrier arrête les nouvelles sauvegardes. Les sauvegardes
existantes continuent d'entraîner des frais de stockage jusqu'à leur suppression.

## Avant de commencer

Dans le menu latéral, ouvrez **Sauvegarde et reprise → Sauvegardes**. La page comprend ces onglets :

- **Instances protégées** : chaque instance, son forfait de sauvegarde et un lien pour gérer ses
  sauvegardes.
- **Toutes les sauvegardes** : toutes les sauvegardes du compte, y compris celles d'instances
  supprimées.
- **Forfaits de sauvegarde** : les forfaits offerts dans la région et s'ils permettent les
  sauvegardes manuelles.

![L’onglet Instances protégées liste une instance Non protégée, avec un lien pour gérer ses sauvegardes.](../../../../../assets/backups-snapshots/new-console/fr/06-backups-protected-instances.webp)

Si une région n'offre aucun forfait, vous ne pouvez pas y protéger d'instances. Communiquez avec le
[soutien](/fr/troubleshooting#joindre-le-soutien).

## Protéger une instance

Une instance peut être sauvegardée seulement si elle a un forfait de sauvegarde.

1. Dans l'onglet **Instances protégées**, cliquez sur **Gérer les sauvegardes** de l'instance. Vous
   pouvez aussi ouvrir l'instance et sélectionner son onglet **Sauvegardes**.
2. Choisissez une **Forfait de sauvegarde**.
3. Cliquez sur **Vérifier la protection**, puis sur **Protéger cette instance**.

Pour arrêter la protection, cliquez sur **Retirer du forfait de sauvegarde**, puis sur **Retirer la
protection**. L'instance n'est plus sauvegardée et ses calendriers sont supprimés. Le forfait
détermine le sort des sauvegardes existantes.

## Sauvegarder maintenant

1. Dans l'onglet **Sauvegardes** de l'instance, sous **Sauvegarder maintenant**, saisissez au besoin
   un **Nom de la sauvegarde** d'au plus 100 caractères.
2. Cliquez sur **Vérifier la sauvegarde**, puis sur **Créer cette sauvegarde**.

La sauvegarde s'exécute comme une tâche et apparaît dans la liste une fois terminée. Certains
forfaits ne vous permettent pas de créer des sauvegardes ni des calendriers.

## Planifier des sauvegardes

1. Sous **Calendriers**, choisissez **Répétition** : **Toutes les heures**, **Tous les jours**,
   **Toutes les semaines** ou **Tous les mois**.
2. Saisissez **Minute (0 à 59)**. Pour les calendriers quotidiens, hebdomadaires et mensuels,
   saisissez aussi **Heure (0 à 23)**.
3. Pour un calendrier hebdomadaire, saisissez **Jour de la semaine (1 à 7)**, où 1 correspond au
   dimanche. Pour un calendrier mensuel, saisissez **Jour du mois (1 à 28)**.
4. Saisissez le **Fuseau horaire**, par exemple `America/Toronto`.
5. Dans **Sauvegardes à conserver**, saisissez un nombre de 1 à 365. Laissez le champ vide pour les
   conserver toutes.
6. Cliquez sur **Vérifier le calendrier**, puis sur **Créer ce calendrier**.

Pour arrêter les sauvegardes automatiques, cliquez sur **Supprimer le calendrier** et confirmez. Les
sauvegardes déjà effectuées sont conservées.

:::caution

La nouvelle console n'offre pas encore la mise en pause, la reprise, la modification ni l'exécution
manuelle d'un calendrier de sauvegarde. Pour changer un calendrier, supprimez-le et créez-en un
nouveau.

:::

## Restaurer

Restaurez à partir d'une sauvegarde dont le statut est `BackedUp`, dans l'onglet **Toutes les
sauvegardes** ou dans l'onglet **Sauvegardes** de l'instance. Chaque restauration commence par une
vérification.

- **Restaurer l’instance** : remplace les disques d'une instance arrêtée ou supprimée. Arrêtez
  d'abord l'instance. Les données écrites après la sauvegarde sont perdues.
- **Restaurer un volume** : crée un volume à partir d'un disque sauvegardé et l'attache à l'instance
  de votre choix. Cette instance doit être arrêtée et sans forfait de sauvegarde. Les volumes
  existants ne changent pas.
- **Restaurer en nouvelle instance** : crée et démarre une nouvelle instance facturable. Saisissez
  un **Nom de la nouvelle instance** et choisissez un **Réseau**. Utilisez cette option pour une
  instance supprimée puis expurgée.

Le nom doit commencer par une lettre, contenir seulement des lettres, des chiffres et des traits
d'union, se terminer par une lettre ou un chiffre et compter au plus 63 caractères.

Si la vérification d'une restauration s'interrompt, cliquez sur **Réessayer la vérification**. Ne
relancez pas la restauration. Si la console indique qu'une restauration a échoué, mais qu'elle a
créé une instance, vérifiez cette instance avant de réessayer.

## Supprimer une sauvegarde

Cliquez sur **Supprimer la sauvegarde**, puis sur **Supprimer cette sauvegarde**. Une sauvegarde
supprimée ne peut plus être restaurée.

Voir aussi : [Instantanés de VM](/fr/public-cloud/backups-snapshots/vm-snapshots),
[Instantanés de volume](/fr/public-cloud/storage/block-storage/snapshots)
