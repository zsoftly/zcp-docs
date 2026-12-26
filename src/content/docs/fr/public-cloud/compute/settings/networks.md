---
title: Réseaux
sidebar_position: 9
---

## Interfaces réseau

L'onglet **Réseau** d'une instance liste ses interfaces réseau. Chaque carte relie l'instance à un
réseau. La carte par défaut porte la route par défaut et l'adresse principale.

![L’onglet Réseau liste la carte réseau par défaut avec son adresse IP, sa passerelle, son adresse MAC et le bouton Ajouter une IP secondaire.](../../../../../../assets/compute/new-console/fr/16-instance-network.webp)

### Ajouter un réseau

1. Ouvrez l'instance et sélectionnez l'onglet **Réseau**.
2. Sous **Ajouter un réseau**, choisissez le **Réseau**. Vous pouvez ajouter un réseau public ou
   privé (L2) de la même région.
3. Cliquez sur **Vérifier la nouvelle carte**, puis sur **Ajouter cette carte**.

Une instance en marche voit la nouvelle carte tout de suite. Il pourrait être nécessaire d'activer
l'interface dans le système d'exploitation.

### Autres changements

- **Définir par défaut** : désigne une autre carte par défaut. L'instance doit être en marche ou
  arrêtée.
- **Ajouter une IP secondaire** : offert sur les réseaux publics et partagés. Laissez l'adresse vide
  pour obtenir la prochaine adresse libre, puis configurez-la dans le système d'exploitation.
- **Retirer la carte** : déconnecte l'instance de ce réseau. La carte par défaut ne peut pas être
  retirée. Retirez d'abord les règles de NAT statique et de redirection de ports qui visent la
  carte.

Les cartes réseau ne peuvent pas être modifiées tant que l'instance a des instantanés de VM.

Voir aussi : [Créer des réseaux VPC](/fr/public-cloud/networking/vpc/create-vpc),
[Créer des réseaux publics](/fr/public-cloud/networking/public-network/create)
