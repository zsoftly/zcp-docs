---
title: Créer une grappe Kubernetes
sidebar_position: 1
---

Kubernetes géré sur ZSoftly Public Cloud vous donne une grappe Kubernetes standard, telle que
publiée par le projet, sans avoir à exploiter vous-même le plan de contrôle. ZSoftly Cloud construit
le réseau et les nœuds, garde la grappe en marche et remplace les nœuds perdus. Connectez-vous avec
les outils `kubectl` et Helm que votre équipe utilise déjà.

:::caution

Vous ne pouvez pas créer de grappe Kubernetes gérée à Montréal ni à Ottawa. Si une grappe existante
doit changer de version, communiquez avec le soutien de ZSoftly pour examiner vos options avant de
commencer une migration.

:::

## Versions prises en charge

La console affiche les versions de Kubernetes offertes dans la région actuelle lorsque vous créez
une grappe. Une grappe garde la version que vous avez choisie et ne peut pas être mise à niveau sur
place. Pour passer à une version plus récente, déplacez vos charges de travail vers une grappe de
remplacement lorsqu’elle est disponible. ZCP annonce la fin de vie de chaque version dans un avis de
cycle de vie. Utilisez un client `kubectl` de la même version mineure que la grappe. Voir
[Accès kubectl](/fr/public-cloud/kubernetes/kubectl-access).

| Élément      | Prise en charge                                                  |
| ------------ | ---------------------------------------------------------------- |
| Kubernetes   | Versions affichées dans la console lorsque vous créez une grappe |
| Distribution | Kubernetes standard en amont, sans fork                          |

## Ce que vous obtenez

- **Plan de contrôle géré** : ZSoftly Cloud exploite le plan de contrôle. Choisissez 1 nœud du plan
  de contrôle, ou 3 pour la haute disponibilité.
- **Des nœuds de travail ajustables** : choisissez le nombre de nœuds de travail à la création de la
  grappe, puis changez-le avec **Mettre à l’échelle** sur la page de la grappe.
- **Des forfaits avec leurs prix** : chaque forfait de nœud affiche son prix, et le formulaire
  additionne les nœuds et leurs disques racines avant la création de la grappe.
- **Outils standard** : votre grappe fonctionne avec `kubectl` et Helm. Téléchargez le `kubeconfig`
  de la grappe depuis sa page dans la console.
- **Accès SSH facultatif** aux nœuds avec une paire de clés SSH.

Consultez [Ce que comprend une nouvelle grappe](/fr/public-cloud/kubernetes/) pour les composants
inclus dans une nouvelle grappe et ceux que vous installez vous-même.

## Créer une grappe

Suivez ces étapes si la région sélectionnée offre Kubernetes géré à votre compte. Seul le
propriétaire du compte peut créer une grappe. Tous les membres du compte voient les grappes.

1. Choisissez la région dans l’en-tête. Consultez la
   [disponibilité des services par région](/fr/public-cloud/getting-started/regional-service-availability/)
   avant de choisir la destination. La grappe reste dans cette région.
2. Allez à **Conteneurs → Kubernetes → Grappes**.
3. Cliquez sur **Créer la grappe**. Dans **Créer une grappe Kubernetes**, utilisez **Kubernetes
   géré**. Les grappes classiques existantes utilisent un moteur distinct.
4. Dans **Nom de la grappe**, entrez de 1 à 40 lettres minuscules, chiffres ou traits d'union.
   Commencez et finissez par une lettre ou un chiffre. Par exemple, `web-cluster-1`.
5. Choisissez une **Version de Kubernetes**. La liste affiche les versions du moteur et de la région
   sélectionnés. Si la liste est vide, la création est indisponible pour cette sélection.
6. Dans **Nœuds du plan de contrôle**, choisissez **1 nœud**, ou **3 nœuds (haute disponibilité)**.
7. Choisissez le **Forfait de contrôle** des nœuds du plan de contrôle. Chaque forfait affiche son
   prix.
8. Dans **Nœuds de travail**, entrez le nombre de nœuds, de 1 au maximum indiqué par le formulaire.
9. Choisissez le **Forfait de travail** des nœuds de travail.
10. Facultatif : dans **Paire de clés SSH (facultative)**, choisissez une paire de clés pour vous
    connecter aux nœuds, ou laissez **Aucune paire de clés SSH**.
11. Vérifiez le résumé des prix. Il présente les nœuds du plan de contrôle, les nœuds de travail et
    leurs disques racines, avec le niveau de stockage et la taille.
12. Cliquez sur **Créer la grappe**.

La console revient à la liste des grappes, où la nouvelle grappe affiche **Création**. La page se
met à jour pendant que ZSoftly Cloud construit la grappe. La grappe affiche **En marche** quand elle
est prête.

Le formulaire n'offre aucun choix de cycle de facturation. ZCP facture l'utilisation de la grappe
chaque mois, à terme échu : chaque facture couvre l'utilisation du mois précédent.

Si **Créer la grappe** reste désactivé, le formulaire indique pourquoi. Il indique, par exemple, que
le compte a atteint sa limite de grappes. La suppression retire définitivement la grappe, ses nœuds
et son réseau.

## Après la création

- [Connexion avec kubectl](/fr/public-cloud/kubernetes/kubectl-access) : téléchargez votre
  `kubeconfig` et exécutez vos premières commandes.
- [Vue d'ensemble de la grappe](/fr/public-cloud/kubernetes/cluster-overview) : mettez la grappe à
  l'échelle et gérez-la.
