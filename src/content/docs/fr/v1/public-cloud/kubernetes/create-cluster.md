---
title: Créer un cluster Kubernetes
sidebar_position: 1
slug: fr/v1/public-cloud/kubernetes/create-cluster
---

Kubernetes géré sur ZSoftly Public Cloud vous donne un cluster Kubernetes standard et en amont, sans
avoir à exploiter vous-même le plan de contrôle. Provisionnez-le depuis le portail, mettez-le à
l'échelle à la demande, et connectez-vous avec les outils `kubectl` et Helm que votre équipe utilise
déjà. Aucune distribution dérivée, aucun opérateur propriétaire : ce que vous créez ici fonctionne
partout.

## Versions prises en charge

ZCP prend en charge Kubernetes **1.34**, **1.35**, **1.36** et **1.37**. Les nouveaux clusters
peuvent choisir **1.37.0**, **1.36.4** (la version par défaut), **1.35.8** ou **1.34.11**. Un
cluster créé avec une version corrective plus ancienne, comme 1.36.1, 1.35.1 ou 1.34.3, conserve
cette version jusqu'à ce que vous le mettiez à niveau.

Mettez à niveau un cluster en cours d'exécution une version mineure à la fois, ou appliquez un
correctif au sein de la même version mineure. Faites-le en place depuis la
[Vue d'ensemble du cluster](/fr/v1/public-cloud/kubernetes/cluster-overview). Faites correspondre
votre client `kubectl` à la version mineure du cluster. Voir
[Accès kubectl](/fr/v1/public-cloud/kubernetes/kubectl-access).

| Élément        | Prise en charge                                                                             |
| -------------- | ------------------------------------------------------------------------------------------- |
| Kubernetes     | 1.34, 1.35, 1.36, 1.37 (version par défaut pour les nouveaux clusters : 1.36.4)             |
| Distribution   | Kubernetes standard en amont, sans fork                                                     |
| Mises à niveau | En place, une version mineure à la fois, ou un correctif au sein de la même version mineure |

## Ce que vous obtenez

- **Plan de contrôle géré** — ZSoftly exploite et maintient le plan de contrôle. Vous vous
  concentrez sur vos applications.
- **Haute disponibilité (facultative)** — ajoutez des noeuds de contrôle pour un plan de contrôle
  redondant.
- **Mise à l'échelle automatique** — définissez un nombre minimal et maximal de noeuds de travail.
  Le cluster s'adapte à la demande.
- **Plans de noeuds** — choisissez un plan fixe (CPU, mémoire et stockage définis) ou un plan
  personnalisé (votre propre dimensionnement et nombre de noeuds).
- **Volumes persistants** — stockage bloc provisionné dynamiquement via le pilote CSI du cluster.
- **Répartiteurs de charge** — exposez un `Service` de type `LoadBalancer` et accédez-y sur une
  adresse publique.
- **Outils standard** — fonctionne avec `kubectl`, Helm et le tableau de bord Kubernetes.
  Téléchargez un `kubeconfig` depuis le portail.
- **Mises à niveau de version en place** et **accès SSH** facultatif aux noeuds.

## Créer un cluster

- Dans le menu de gauche, cliquez sur **Kubernetes**.
- Cliquez sur **Créer un cluster** ou sur l'icône **+**.

![Page Kubernetes avec le bouton Créer un cluster (+)](../../../../../../assets/kubernetes/v1/create-cluster-create-a-cluster.webp)

### Étapes

1. **Emplacement** : sélectionnez le centre de données.
2. **Projet** : assignez le cluster à un projet.
3. **Réseau** : sélectionnez un réseau privé existant ou créez-en un nouveau.
4. **Capacité du cluster** :
   - Sélectionnez un **plan de noeud** prédéfini (CPU, mémoire et stockage fixes)
   - Ou utilisez un **plan personnalisé** (CPU, mémoire, stockage et nombre de noeuds)
5. **Paramètres avancés** (facultatif) :
   - Activez la **haute disponibilité** pour la redondance
   - Ajoutez des **noeuds de contrôle** pour une stabilité accrue
   - Ajoutez une **clé SSH** pour l'accès aux noeuds
6. **Nom du cluster** : fournissez un nom unique.
7. **Créer** :
   - Cycles de facturation : horaire, mensuel ou annuel.
   - Cliquez sur **Créer un cluster**

![Formulaire de création de cluster Kubernetes : emplacement, projet, réseau, capacité, paramètres avancés, nom et facturation](../../../../../../assets/kubernetes/v1/create-cluster-steps.webp)

## Après la création

- [Connexion avec kubectl](/fr/v1/public-cloud/kubernetes/kubectl-access) — téléchargez votre
  `kubeconfig` et exécutez vos premières commandes.
- [Vue d'ensemble du cluster](/fr/v1/public-cloud/kubernetes/cluster-overview) — mettez à l'échelle,
  mettez à niveau et gérez le cluster.
- [Accès au tableau de bord](/fr/v1/public-cloud/kubernetes/dashboard-access) — utilisez le tableau
  de bord Web.
