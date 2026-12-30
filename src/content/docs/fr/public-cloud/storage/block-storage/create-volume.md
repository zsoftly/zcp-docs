---
title: Créer et gérer des volumes
sidebar_position: 1
---

Les volumes de stockage en mode bloc ajoutent des disques persistants aux machines virtuelles. Un
disque racine est créé et supprimé avec son instance. Vous gérez vous-même un volume de données :
vous pouvez l'attacher, le détacher, le redimensionner et le supprimer. Cette page porte sur les
volumes de données et sur la page d'un volume dans la console.

Avant de commencer, choisissez un
[type de stockage](/fr/public-cloud/storage/block-storage/storage-types). Choisissez la région avec
le sélecteur de région dans l'en-tête de la console. Le volume est créé dans cette région.

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) du type
de stockage requis. Choisissez la région de l’instance si vous comptez lui attacher le volume.

## Créer un volume

1. Dans le menu latéral, ouvrez **Stockage → Stockage en mode bloc → Volumes**.
2. Cliquez sur **Créer un volume**.
3. Saisissez un **Nom du volume** de 1 à 255 caractères. Le champ **Région** est déjà rempli selon
   l'en-tête.
4. Sélectionnez un **Type de stockage**. Chaque choix affiche son code, sa description, sa capacité
   et son prix.
5. Pour un type de stockage dont vous choisissez la taille, saisissez **Taille (Gio)** dans la plage
   indiquée sous le champ. Les autres types de stockage fixent la taille.
6. Au besoin, sous **Attacher à une instance**, sélectionnez une instance en marche ou arrêtée dans
   la même région. La valeur par défaut est **Ne pas attacher**.
7. Cliquez sur **Vérifier la création du volume**. Vérifiez le résumé et l'estimation du prix.
8. Cliquez sur **Confirmer l’opération de stockage**.

![Le panneau Créer un volume affiche les champs Nom du volume, Région, Type de stockage, Taille (Gio) et Attacher à une instance.](../../../../../../assets/storage/new-console/fr/02-create-volume-panel.webp)

Le panneau **Tâche de stockage** affiche la progression. Un nouveau volume qui n'est pas attaché a
l'état **Non attaché**. Son stockage est réservé lorsque vous l'attachez. Si vous avez choisi une
instance, la console crée d'abord le volume, puis l'attache. Gardez une page de stockage en mode
bloc ouverte jusqu'à la fin des deux étapes.

:::note

Dans le formulaire de création, l'option **Chiffrer ce volume** apparaît comme non disponible
lorsqu'aucun type de stockage de la région n'offre le chiffrement de volume.

:::

## Trouver un volume

La liste **Volumes** affiche tous les volumes de la région. Vous pouvez chercher par nom et filtrer
par type de volume, niveau de stockage, chiffrement, attachement, propriétaire ou ID de ressource.
Cliquez sur le nom d'un volume pour ouvrir sa page. Le menu d'une ligne offre **Ouvrir les
détails**, **Attacher le volume**, **Détacher le volume**, **Créer un instantané**,
**Redimensionner** et **Supprimer le volume**.

![L’onglet Volumes de la page Stockage en mode bloc liste un volume racine et un volume de données attachés à une instance.](../../../../../../assets/storage/new-console/fr/01-volume-list.webp)

La page d'un volume comprend les onglets **Aperçu**, **Instantanés**, **Planification**,
**Activité** et **Mesures**. Modifiez un disque géré par un service, comme le disque d'un nœud
Kubernetes, à partir de ce service.

## Attacher un volume

Le volume doit être un volume de données à l'état **Prêt**, **Non attaché** ou **Téléversé**.
L'instance doit être **En marche** ou **Arrêtée** et dans la même région.

1. Dans le menu de la ligne du volume, ou dans le menu **Actions** de sa page, cliquez sur
   **Attacher le volume**.
2. Choisissez l'**Instance cible**.
3. Cliquez sur **Vérifier le changement d’attachement**, puis sur **Confirmer l’opération de
   stockage**.

La console ne formate pas et ne monte pas le disque. Ne formatez pas un disque en vous fiant
seulement à un nom de périphérique temporaire ou à une sélection manuelle. Si vous ne pouvez pas
associer le volume à un périphérique dans l'instance, communiquez avec le
[soutien](/fr/troubleshooting#joindre-le-soutien). Indiquez la région, le nom du volume et le
message d'erreur exact. N'incluez aucun secret.

## Détacher un volume

Démontez d'abord le volume dans l'instance. Le volume doit être **Prêt**, et l'instance doit être en
marche, arrêtée ou détruite.

1. Cliquez sur **Détacher le volume** dans le menu de la ligne ou dans le menu **Actions**.
2. Cliquez sur **Vérifier le changement d’attachement**, puis sur **Confirmer l’opération de
   stockage**.

## Redimensionner un volume

Vous pouvez agrandir un volume, mais pas le réduire. Le volume doit être **Prêt** ou **Non
attaché**.

1. Cliquez sur **Redimensionner** dans le menu de la ligne ou dans le menu **Actions**.
2. Pour un volume de données, sélectionnez le **Type de stockage**. Un disque racine conserve son
   type de stockage.
3. Si le formulaire le demande, saisissez **Nouvelle taille (Gio)**.
4. Cliquez sur **Vérifier le redimensionnement**, puis sur **Redimensionner ce volume**.

Après le redimensionnement, agrandissez le système de fichiers depuis l'instance.

## Télécharger un volume

Le volume doit être **Prêt**. S'il est attaché, arrêtez d'abord l'instance.

1. Sur la page du volume, ouvrez le menu **Actions** et cliquez sur **Obtenir un lien de
   téléchargement**.
2. Cliquez sur **Obtenir un lien de téléchargement** dans le panneau.
3. Copiez le lien. Il est affiché une seule fois et il expire.

## Supprimer un volume

La suppression d'un volume efface ses données. Cette action est irréversible. Détachez d'abord le
volume. Il doit être **Prêt**, **Non attaché** ou **Téléversé**.

1. Cliquez sur **Supprimer le volume** dans le menu de la ligne ou dans le menu **Actions**.
2. Saisissez le nom du volume pour confirmer.
3. Cliquez sur **Confirmer l’opération de stockage**.

Voir aussi :
[Types de stockage et résilience](/fr/public-cloud/storage/block-storage/storage-types),
[Instantanés de volume](/fr/public-cloud/storage/block-storage/snapshots),
[Instantanés de VM](/fr/public-cloud/backups-snapshots/vm-snapshots)
