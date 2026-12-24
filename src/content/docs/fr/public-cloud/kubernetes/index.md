---
title: Kubernetes
description: Créez et exploitez des grappes Kubernetes gérées dans ZCP.
---

Le service Kubernetes géré de ZCP exécute des grappes Kubernetes standard pour les applications
conteneurisées. ZSoftly Cloud construit le réseau et les nœuds, garde la grappe en marche et
remplace les nœuds perdus. Vous déployez et exploitez vos charges de travail avec `kubectl` et Helm.

<<<<<<< HEAD ZSoftly Managed Clusters est le nom de produit de ce service, dans la famille de
conteneurs Bloc 67. Voir [Noms de produits](/fr/public-cloud/getting-started/product-names).

## Ce que comprend une nouvelle grappe

Une nouvelle grappe comprend CoreDNS, kube-proxy et le plugiciel réseau Calico. Vous ne pouvez pas
choisir un autre plugiciel réseau.

Une nouvelle grappe ne comprend pas les composants ci-dessous. Pour utiliser les fonctions qui
dépendent de l'un d'eux, installez d'abord un composant qui le fournit :

- **Pilote de stockage** : les PersistentVolumeClaims ne provisionnent pas de volumes.
- **Contrôleur infonuagique** : les services de type `LoadBalancer` n'obtiennent pas d'adresse.
- **metrics-server** : `kubectl top` et la mise à l'échelle automatique horizontale des pods (HPA)
  selon le processeur ou la mémoire ne fonctionnent pas. Vous pouvez installer
  [metrics-server](https://github.com/kubernetes-sigs/metrics-server) vous-même.
- **Tableau de bord Kubernetes** : consultez
  [Accès kubectl](/fr/public-cloud/kubernetes/kubectl-access#tableau-de-bord-kubernetes) pour
  l'installer.

## Planifier votre grappe

Avant de créer une grappe, choisissez :

=======

## Ce que comprend une nouvelle grappe

Une nouvelle grappe comprend CoreDNS, kube-proxy et le plugiciel réseau Calico. Vous ne pouvez pas
choisir un autre plugiciel réseau.

Une nouvelle grappe ne comprend pas les composants ci-dessous. Pour utiliser les fonctions qui
dépendent de l'un d'eux, installez d'abord un composant qui le fournit :

- **Pilote de stockage** : les PersistentVolumeClaims ne provisionnent pas de volumes.
- **Contrôleur infonuagique** : les services de type `LoadBalancer` n'obtiennent pas d'adresse.
- **metrics-server** : `kubectl top` et la mise à l'échelle automatique horizontale des pods (HPA)
  selon le processeur ou la mémoire ne fonctionnent pas. Vous pouvez installer
  [metrics-server](https://github.com/kubernetes-sigs/metrics-server) vous-même.
- **Tableau de bord Kubernetes** : consultez
  [Accès kubectl](/fr/public-cloud/kubernetes/kubectl-access#tableau-de-bord-kubernetes) pour
  l'installer.

## Planifier votre grappe

Avant de créer une grappe, choisissez :

> > > > > > > origin/main

- la région, dans l'en-tête de la page
- la version de Kubernetes, parmi les versions offertes dans cette région
- le nombre de nœuds du plan de contrôle (1, ou 3 pour la haute disponibilité) et leur forfait
- le nombre de nœuds de travail et leur forfait
- une paire de clés SSH facultative pour accéder aux nœuds

Tenez compte de la capacité requise par les pods de vos applications. Vous pourrez modifier le
nombre de nœuds de travail plus tard. Un compte peut avoir jusqu'à 10 grappes.

Consultez [Créer une grappe](/fr/public-cloud/kubernetes/create-cluster) pour les étapes dans la
console.

## Exploiter votre grappe

Allez à **Conteneurs → Kubernetes → Grappes** et sélectionnez le nom d'une grappe pour ouvrir sa
page. La page affiche l'état et les détails de la grappe. Vous pouvez y mettre les nœuds de travail
à l'échelle, télécharger le fichier `kubeconfig` pour vous connecter avec `kubectl` et supprimer la
grappe.

## Étapes suivantes

- [Créer une grappe](/fr/public-cloud/kubernetes/create-cluster)
- [Consulter les détails de la grappe](/fr/public-cloud/kubernetes/cluster-overview)
- [Accès kubectl](/fr/public-cloud/kubernetes/kubectl-access)
