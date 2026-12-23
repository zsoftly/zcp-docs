---
title: Vue d'ensemble des instances
sidebar_position: 2
slug: fr/v1/public-cloud/compute/instance-overview
---

La page de vue d'ensemble d'une instance fournit un résumé détaillé de votre VM et des options de
gestion disponibles. Elle affiche l'état de l'instance, son emplacement, son système d'exploitation,
ses métriques de performance et les actions rapides.

Ouvrez **Virtual Machines → Instances** dans le portail pour voir toutes vos VM, chacune avec son
état, sa région, son projet, son système d'exploitation et son IP. Sélectionnez une instance pour
ouvrir sa vue d'ensemble.

![Liste des instances du portail ZCP montrant l'état, la région, le projet, l'OS et l'IP de chaque VM](../../../../../../assets/compute/v1/instances-list.webp)

## Boutons d'action

Ces actions sont disponibles depuis le menu à trois points ou la page de vue d'ensemble :

- **Refresh** : actualise l'état de l'instance et les renseignements de la page.
- **Accès à la console** : ouvre une console pour interagir directement avec la VM.
- **VM Instantanés de volume** : affiche les instantanés existants ou permet d'en créer un.
- **Power Off** : arrête la machine virtuelle.
- **Reboot** : redémarre l'instance.
- **Attach ISO for VM** : monte un fichier ISO sur la VM.
- **Delete** : supprime définitivement l'instance.

![Boutons d'action de l'instance](../../../../../../assets/compute/v1/instance-overview-action-buttons.webp)

## Informations sur l'instance

- **Nom de l'instance**
- **Créée le**
- **État** (running/stopped)

![Panneau d'informations sur l'instance](../../../../../../assets/compute/v1/instance-overview-instance-information.webp)

## Détails de l'instance

- **Emplacement**
- **Système d'exploitation**
- **Coût** (total)

![Panneau des détails de l'instance](../../../../../../assets/compute/v1/instance-overview-instance-details.webp)

## Spécifications des ressources

- **Label**
- **CPU** (vCPU)
- **RAM**
- **Taille du disque**
- **IP publique**
- **IP privée**
- **Réseau**
- **Nom d'utilisateur**
- **Mot de passe**
- **Groupe d'affinité**
- **Tag** (ajout avec Ajouter Tag → Key + Value → Soumettre)

![Panneau des spécifications des ressources](../../../../../../assets/compute/v1/instance-overview-resource-specifications.webp)

## Utilisation des ressources

- **Taille du disque** : utilisation de la capacité
- **Trafic réseau** : métriques sur une période donnée, par défaut les dernières 24 heures
- **Utilisation du CPU** : pourcentage d'utilisation
- **Utilisation de la RAM** : consommation de mémoire

![Mesures d'utilisation des ressources](../../../../../../assets/compute/v1/instance-overview-resource-usage.webp)

## Voir aussi

- [Créer une instance](/fr/v1/public-cloud/compute/create-instance)
- [Accès à la console](/fr/v1/public-cloud/compute/console-access)
- [Journaux d'activité](/fr/v1/public-cloud/compute/activity-logs)
