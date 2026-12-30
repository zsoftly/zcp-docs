---
title: Régions
description: Régions de ZSoftly Cloud Platform (YOW et YUL) et ce que chacune offre.
---

ZCP est exploité dans deux régions canadiennes. Vous choisissez une région lorsque vous créez une
ressource, comme une instance, un réseau, un volume ou une grappe. Les ressources sont limitées à
leur région : une VM utilise des réseaux et des volumes dans la même région.

| Emplacement | Code de région | Code du catalogue Core | Identifiant de l’ancienne CLI, API et Terraform |
| ----------- | -------------- | ---------------------- | ----------------------------------------------- |
| Montréal    | `YUL`          | `YUL1`                 | `yul-1`                                         |
| Ottawa      | `YOW`          | `YOW1`                 | `yow-1`                                         |

Consultez la
[disponibilité des services par région](/fr/public-cloud/getting-started/regional-service-availability/)
pour comparer les nouveaux déploiements dans les deux villes. Vérifiez les forfaits et les options
dans la console pour votre compte. Exécutez `zcp region list` pour lister les identifiants de
l’ancienne CLI.

Les noms des forfaits de calcul publiés indiquent la région (`1` = YOW, `2` = YUL). Consultez
[Noms des plans](/fr/public-cloud/compute/plan-names) pour le schéma de nommage et
[Types d'instances](/fr/public-cloud/compute/instance-types) pour les caractéristiques et les
niveaux de stockage offerts dans chaque région.

## Choisir une région

- **Type de charge** : choisissez une région qui offre les services, les forfaits et les options de
  reprise requis. Les services gérés et le stockage local ont des options régionales différentes.
- **Latence** : choisissez la région la plus proche de vos utilisateurs.
- **Processeur** : vérifiez le processeur indiqué pour le forfait choisi.
- **Stockage** : vérifiez le niveau de disque racine par défaut et les autres niveaux offerts pour
  votre forfait et votre région. Consultez
  [Types d'instances](/fr/public-cloud/compute/instance-types#niveaux-de-stockage).
- **Résidence des données** : les deux régions sont au Canada.

## Voir aussi

- [Créer une instance](/fr/public-cloud/compute/create-instance)
- [Types d'instances](/fr/public-cloud/compute/instance-types)
