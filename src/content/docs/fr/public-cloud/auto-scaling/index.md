---
title: Mise à l’échelle automatique
---

Un groupe de mise à l’échelle automatique garde un nombre d’instances derrière une règle
d’équilibrage de charge. ZSoftly Cloud ajoute une instance lorsque la condition d’augmentation est
remplie et en retire une lorsque la condition de réduction est remplie, toujours entre le minimum et
le maximum que vous fixez.

Ouvrez **Calcul**, puis **Mise à l’échelle automatique**. Si vous ne voyez pas **Mise à l’échelle
automatique**, votre rôle ne le permet pas. Adressez-vous à un propriétaire du compte.

## Avant de commencer

Il vous faut :

- un réseau isolé ou un niveau de VPC dont le type de réseau offre la répartition de charge avec
  mise à l’échelle automatique;
- une règle d’équilibrage de charge sur l’une de ses adresses IP publiques, sans groupe et sans
  instance attribuée à la main.

S’il manque un élément, la console l’indique et propose **Ouvrir les réseaux** ou **Ouvrir IP
publiques et accès**.

## Créer un groupe

Sélectionnez **Créer un groupe de mise à l’échelle**, puis remplissez les quatre étapes.
Sélectionnez **Suivant** après chacune.

1. **Équilibreur et limites** : choisissez la **Règle d’équilibrage de charge**, puis entrez le
   **Nom du groupe**, les **Instances minimum** et les **Instances maximum**.
2. **Profil d’instance** : choisissez le **Forfait**, l’**Image** et, au besoin, une **Paire de
   clés SSH**. Chaque instance que le groupe démarre utilise ce profil.
3. **Politiques de mise à l’échelle** : définissez une condition d’augmentation et une condition de
   réduction sur la même **Métrique**. Pour chacune, choisissez la **Condition** et le **Seuil**,
   puis la **Durée (secondes)** et le **Temps de repos (secondes)**. La durée doit être d’au moins
   l’**Intervalle (secondes)**, qui fixe la fréquence à laquelle ZSoftly Cloud vérifie les
   conditions.
4. **Vérification** : vérifiez le résumé, puis sélectionnez **Créer le groupe de mise à l’échelle**.

ZSoftly Cloud crée le groupe activé et démarre le nombre minimum d’instances environ 30 secondes plus
tard. L’onglet **Instances** du groupe s’actualise toutes les 5 secondes.

Les métriques sont l’utilisation moyenne du processeur, l’utilisation moyenne de la mémoire, le
trafic entrant et sortant par instance, et le nombre moyen de connexions par instance.

## Gérer un groupe

- **Paramètres du groupe** : vous pouvez changer le nom et les limites d’instances en tout temps.
  Pour changer l’intervalle ou une politique, sélectionnez d’abord **Désactiver le groupe**, puis
  **Activer le groupe** une fois terminé.
- **Supprimer le groupe** : un groupe désactivé sans instance est retiré, et sa règle d’équilibrage
  de charge reste. Si le groupe a encore des instances, sa suppression les détruit. La console les
  énumère avant que vous confirmiez.
