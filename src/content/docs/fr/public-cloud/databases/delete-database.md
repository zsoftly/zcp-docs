---
title: Supprimer une base de données
description:
  Supprimez une base de données gérée avec ou sans sauvegarde finale, et restaurez une base
  supprimée pendant qu’elle est gardée.
sidebar_position: 7
---

Supprimer une base l’efface avec ses données. Vous pouvez garder une sauvegarde finale et en
restaurer une nouvelle base jusqu’à la date affichée par la console.

## Avant de supprimer

- Seul un propriétaire du compte, ou un rôle autorisé à supprimer des bases, peut supprimer une
  base.
- Si la protection contre la suppression est activée, désactivez-la d’abord dans l’onglet
  **Configuration**.
- Attendez la fin de toute sauvegarde ou restauration en cours à partir de cette base.
- Pour garder une sauvegarde finale, la base doit avoir les sauvegardes planifiées activées et être
  **Disponible**.

:::danger

Supprimer une base sans sauvegarde finale supprime aussi toutes ses sauvegardes. C’est irréversible.

:::

## Supprimer une base

1. Ouvrez la base et sélectionnez l’onglet **Vue d’ensemble**.
2. Sous **Actions**, sélectionnez **Supprimer la base**.
3. Décidez si vous gardez une sauvegarde finale :
   - Quand les sauvegardes planifiées sont activées, **Garder une sauvegarde finale** est coché par
     défaut. Lisez la durée de conservation et le prix du stockage de sauvegarde affichés par la
     console.
   - Pour supprimer sans sauvegarde finale, décochez **Garder une sauvegarde finale**.
4. Tapez le nom de la base dans le champ de confirmation.
5. Sélectionnez **Supprimer et garder une sauvegarde finale**, ou **Supprimer définitivement**.

## Ce qui se passe avec une sauvegarde finale

1. ZCP fait une dernière sauvegarde. Les connexions se ferment pendant qu’elle s’exécute.
2. ZCP supprime la base. Elle quitte la liste des bases et ne compte plus dans le quota.
3. La base apparaît sous **Bases supprimées** dans la page **Bases de données** du moteur. Elle y
   reste jusqu’à la date indiquée sous **Gardée jusqu’au**.

Pendant que ZCP la garde, vous ne payez aucune heure d’instance. Vous payez son stockage comme du
stockage de sauvegarde. Après cette date, ZCP supprime définitivement les sauvegardes et les
données.

Si la console ne peut pas garder de sauvegarde finale, elle vous le dit avant la suppression. Par
exemple, la région ne l’offre pas, ou la base est arrêtée ou en échec. Démarrez d’abord une base
arrêtée. Vous pouvez supprimer une base en échec seulement sans sauvegarde finale. S’il vous en faut
une et que la console ne peut pas la faire, contactez le soutien. Faites-le avant d’accepter la
perte définitive de la base et de ses sauvegardes.

## Restaurer une base supprimée

1. Dans la barre latérale, sous **Bases de données**, ouvrez **PostgreSQL** ou **MySQL**, puis
   **Bases de données**.
2. Sous **Bases supprimées**, sélectionnez **Restaurer** à côté de la base.
3. Choisissez une sauvegarde à restaurer.
4. Entrez un nom pour la nouvelle base, vérifiez qui peut se connecter et sélectionnez **Restaurer
   dans une nouvelle base**.

Seul un propriétaire du compte peut restaurer une base supprimée.

## Si la sauvegarde finale échoue

Si la sauvegarde finale ne se termine pas, ZCP ne supprime pas la base. Elle est en pause : elle ne
fonctionne pas, n’accepte aucune connexion et n’est pas facturée. Sélectionnez **Supprimer de
nouveau** pour tenter une autre sauvegarde finale, ou supprimez-la sans sauvegarde finale.

## Dépannage

- **La protection contre la suppression est activée.** Désactivez-la dans **Configuration** avant de
  supprimer.
- **Une sauvegarde de cette base est en cours.** Réessayez quand elle sera terminée.
- **Une restauration depuis une sauvegarde de cette base est en cours.** Réessayez quand elle sera
  terminée.
- **Une sauvegarde finale exige une base en marche.** Démarrez-la d’abord, ou supprimez-la sans
  sauvegarde finale.
- La console indique qu’une sauvegarde finale ne peut pas être conservée dans cette région :
  supprimez sans sauvegarde finale, ou contactez d’abord le soutien.
