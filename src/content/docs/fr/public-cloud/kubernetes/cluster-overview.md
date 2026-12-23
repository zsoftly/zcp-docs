---
title: Vue d'ensemble de la grappe
sidebar_position: 2
---

## Ouvrir une grappe

1. Allez à **Conteneurs → Kubernetes → Grappes**. La liste affiche chaque grappe avec son
   **Moteur**, son **État**, sa **Version**, sa **Zone** et ses **Nœuds**.
2. Sélectionnez le nom d'une grappe. La page de la grappe s'ouvre.

Tous les membres du compte voient les grappes et leurs pages.

## État de la grappe

L'état affiché en haut de la page est **Création**, **En marche**, **Mise à l'échelle**,
**Intervention requise**, **Échec** ou **Suppression**. Le cas échéant, une brève explication
s'affiche sous l'état. Pendant la création, la mise à l'échelle ou la suppression de la grappe, la
page se met à jour d'elle-même.

## Détails de la grappe

- **Moteur** : Kubernetes géré.
- **Région** : l'endroit où la grappe s'exécute.
- **Version de Kubernetes** : la version choisie à la création de la grappe.
- **Plan de contrôle** et **Nœuds de travail** : le nombre total de nœuds, le nombre de nœuds prêts
  et le forfait. Par exemple, `3 nœuds, 3 prêts · <forfait>`.
- **Point d'accès de l'API** : l'adresse à laquelle `kubectl` se connecte.
- **Créée** : la date de création de la grappe.
- **ID** : l'identifiant de la grappe. Copiez-le à l'aide du bouton de copie, par exemple pour le
  transmettre au soutien.

## Version de Kubernetes

Vous choisissez la version de Kubernetes à la création de la grappe. Pour passer à une version plus
récente, créez une nouvelle grappe dans cette version et déplacez-y vos charges de travail.

## Mettre les nœuds de travail à l'échelle

Vous pouvez mettre à l'échelle seulement les nœuds de travail. Le plan de contrôle garde la taille
choisie à la création de la grappe.

1. Sous **Mettre les nœuds de travail à l’échelle**, entrez le nouveau **Nombre de nœuds de
   travail**, de 1 au maximum permis pour le compte.
2. Cliquez sur **Mettre à l'échelle**.

La grappe affiche **Mise à l'échelle** jusqu'à ce que les nouveaux nœuds soient prêts. Vous pouvez
mettre la grappe à l'échelle quand son état est **En marche**, **Mise à l'échelle** ou
**Intervention requise**. Tant que le compte est suspendu, vous pouvez seulement retirer des nœuds
de travail.

## Télécharger le kubeconfig

Sous **Kubeconfig**, cliquez sur **Télécharger le kubeconfig**. Consultez
[Accès kubectl](/fr/public-cloud/kubernetes/kubectl-access) pour les étapes et l'utilisation du
fichier.

## Supprimer une grappe

La suppression d'une grappe retire ses nœuds, son réseau et son adresse publique. Cette action est
irréversible.

1. Sous **Suppression**, cliquez sur **Supprimer la grappe**. L'écran de vérification **Supprimer le
   cluster Kubernetes** affiche la version et le nombre de nœuds.
2. Saisissez le nom de la grappe pour confirmer.
3. Cliquez sur **Supprimer cette grappe**, ou sur **Conserver la grappe** pour annuler.

La grappe affiche **Suppression** jusqu'à ce que ZSoftly Cloud l'ait retirée.

## Qui peut modifier une grappe

Seul le propriétaire du compte peut mettre une grappe à l'échelle, la supprimer ou télécharger son
kubeconfig.

Voir aussi : [Créer une grappe](/fr/public-cloud/kubernetes/create-cluster),
[Accès kubectl](/fr/public-cloud/kubernetes/kubectl-access)
