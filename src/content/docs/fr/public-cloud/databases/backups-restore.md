---
title: Sauvegarder et restaurer
description:
  Planifiez des sauvegardes quotidiennes, sauvegardez maintenant et restaurez la sauvegarde d’une
  base de données gérée dans une nouvelle base.
sidebar_position: 5
---

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) du
moteur, des options de sauvegarde et des forfaits cibles avant la restauration. Une nouvelle base
requiert un forfait admissible dans la région de destination.

Les sauvegardes sont offertes seulement là où le catalogue régional les permet. **Versions et
forfaits** l’indique sous **Sauvegardes**. Une restauration crée toujours une nouvelle base. La base
source reste telle quelle.

## Types de sauvegardes

La liste des sauvegardes indique le type de chacune :

- **Planifiée** : la sauvegarde quotidienne. ZCP la garde le nombre de jours que vous avez choisi.
- **Sur demande** : une sauvegarde que vous prenez avec **Sauvegarder maintenant**. ZCP la garde
  jusqu’à ce que vous la supprimiez ou que vous supprimiez la base.
- **Finale** : la dernière sauvegarde que ZCP prend quand vous supprimez une base avec une
  sauvegarde finale.

Supprimer une base sans sauvegarde finale supprime aussi toutes ses sauvegardes.

## Activer les sauvegardes quotidiennes

Vous pouvez activer les sauvegardes quotidiennes à la création de la base, ou plus tard :

1. Ouvrez la base et sélectionnez l’onglet **Configuration**.
2. Cochez **Prendre une sauvegarde quotidienne**.
3. Sous **Plage de sauvegarde**, choisissez la demi-heure (UTC) où commence la sauvegarde.
4. Sous **Garder les sauvegardes (jours)**, entrez le nombre de jours.
5. Sélectionnez **Enregistrer les modifications**.

:::note

Sur PostgreSQL, activer les sauvegardes planifiées pour la première fois redémarre la base pendant
environ une minute, le temps de préparer son stockage de sauvegarde. Les désactiver la redémarre
aussi pendant environ une minute si elle n’a aucune sauvegarde sur demande.

:::

## Sauvegarder maintenant

Connectez-vous en tant que propriétaire du compte, ou avec un rôle autorisé à créer des sauvegardes
de bases. La base doit être **Disponible**.

1. Sélectionnez le compte et la région dans l’en-tête de la console.
2. Dans la barre latérale, sous **Bases de données**, ouvrez **PostgreSQL** ou **MySQL**, puis
   **Sauvegardes et restauration**.
3. Sous **Base de données**, choisissez la base.
4. Sélectionnez **Sauvegarder maintenant**.

La base affiche **Sauvegarde** pendant l’opération et reste disponible. La sauvegarde apparaît dans
la liste avec l’état **Terminée** quand elle est finie.

Vous pouvez aussi sélectionner **Sauvegarder maintenant** dans l’onglet **Sauvegardes** de la base.

:::caution

La première sauvegarde d’une base PostgreSQL la redémarre pendant environ une minute, le temps de
préparer son stockage de sauvegarde. Les connexions sont coupées pendant ce temps.

:::

## Restaurer une sauvegarde dans une nouvelle base

Vous pouvez restaurer seulement les sauvegardes terminées. La nouvelle base utilise le même moteur
et le même forfait que la source. La restauration compte dans le quota de la région. ZCP la facture
comme toute autre base.

1. Dans **Sauvegardes et restauration**, choisissez la base, puis sélectionnez **Restaurer** à côté
   d’une sauvegarde terminée. Vous pouvez aussi sélectionner **Restaurer** dans la liste de toutes
   les sauvegardes du moteur.
2. Sous **Nom de la nouvelle base**, entrez un nom. La console propose le nom de la source suivi de
   `-restored`.
3. Vérifiez qui peut se connecter. Le formulaire reprend l’accès de la source. Consultez
   [Contrôler l’accès réseau](/fr/public-cloud/databases/network-access).
4. Pour empêcher la suppression, cochez **Activer la protection contre la suppression**. Une base
   restaurée ne reprend jamais la protection de sa source.
5. Sélectionnez **Restaurer dans une nouvelle base**.

La console ouvre la nouvelle base. Son état est **Restauration** jusqu’à ce que les données soient
en place et la base prête. La nouvelle base commence avec les sauvegardes désactivées. Activez-les
dans son onglet **Configuration**.

## Supprimer une sauvegarde sur demande

Seul le propriétaire du compte peut supprimer une sauvegarde, et seules les sauvegardes sur demande
peuvent être supprimées. Les sauvegardes planifiées expirent à la fin de la durée de conservation de
la base.

1. Dans la liste des sauvegardes, sélectionnez **Supprimer la sauvegarde** à côté d’une sauvegarde
   sur demande.
2. Confirmez avec **Supprimer la sauvegarde**.

La sauvegarde est supprimée et ne peut plus être restaurée. Ses données stockées sont supprimées en
arrière-plan. Cette action est irréversible.

## Dépannage

- La console indique que les sauvegardes ne sont pas en place dans cette région : la région n’offre
  pas de sauvegardes. Choisissez une région qui en offre.
- **La base est occupée par une autre opération.** Une autre opération ou sauvegarde est en cours.
  Attendez qu’elle se termine.
- **La base ne peut pas faire cela dans son état actuel.** La sauvegarde n’est pas prête, ou la base
  n’est pas disponible. Actualisez la page.
- **La version de base de cette sauvegarde n’est plus offerte; elle ne peut donc pas être
  restaurée.**
- **Une base de ce compte porte déjà ce nom.** Choisissez un autre nom pour la nouvelle base.
- **Cela dépasserait le quota de bases de données du compte dans cette région.** Supprimez une base
  ou demandez plus de quota.

Voir aussi : [Supprimer une base de données](/fr/public-cloud/databases/delete-database)
