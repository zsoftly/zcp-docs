---
title: Vue d'ensemble IAM
description: >-
  Fonctionnement de la gestion des identités et des accès dans la console ZSoftly Cloud : comptes,
  membres, rôles et politiques.
---

La **gestion des identités et des accès (IAM)** détermine qui peut utiliser un compte dans la
console ZSoftly Cloud et ce que chaque personne peut y faire. Vous la gérez dans la console, à
`https://cloud.zsoftly.ca`.

## Comptes

Tout ce qui se trouve dans la console appartient à un compte. Chaque compte a ses propres
ressources, ses accès et sa facturation. L'accès à un compte ne donne aucun accès à un autre.

- Un **compte personnel** appartient à une seule personne. Il n'a pas d'équipe.
- Une équipe partage un compte d'**organisation**. Chaque membre y a un rôle, et ce rôle détermine
  ce qu'il peut faire.

Après la connexion, la page **Comptes** liste tous les comptes que vous pouvez utiliser. Si vous
appartenez à plusieurs comptes, choisissez-en un dans la liste **Changer de compte**, en haut de la
console, puis sélectionnez **Changer**.

Une personne peut avoir un rôle différent dans chaque compte. Pour gérer les accès, choisissez
d'abord le compte.

## Le modèle

| Concept          | Définition                                                                                                                   |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Propriétaire** | Gère l'équipe, utilise les ressources infonuagiques et gère la facturation. Seuls les propriétaires actuels ont ce rôle.     |
| **Membre**       | Personne qui fait partie d'une organisation. Chaque adhésion a un seul rôle.                                                 |
| **Rôle**         | Ensemble fixe d'autorisations : **Propriétaire**, **Membre**, **Administrateur de la facturation** ou **Personnalisé**.      |
| **Autorisation** | Une action sur un service, comme `compute.read` ou `dns.update`.                                                             |
| **Politique**    | Ensemble nommé d'autorisations. ZCP fournit des politiques gérées, que les propriétaires peuvent copier.                     |
| **Groupe**       | Liste des membres actifs qui ont le même rôle. Un groupe ne donne aucun accès supplémentaire.                                |
| **Audit**        | Jusqu'à 100 événements récents de l'équipe, comme les invitations, les changements de rôle et les retraits, avec leur motif. |

Consultez [Rôles et permissions](/fr/public-cloud/iam/roles) pour savoir ce que permet chaque rôle
et chaque politique.

## Où gérer l'IAM

Pour une organisation, ouvrez **Équipe et accès** dans le menu de navigation. La page comporte les
onglets suivants :

- **Utilisateurs** : les membres, leur rôle et leurs accès. Consultez
  [Utilisateurs](/fr/public-cloud/iam/users).
- **Groupes** : les membres actifs, regroupés par rôle.
- **Rôles** : les rôles et les autorisations de chacun.
- **Politiques** : les politiques gérées par ZCP et vos politiques gérées par le client.
- **Audit** : les changements récents dans l'équipe, leur auteur et leur motif.

Seul un propriétaire peut inviter, suspendre et retirer des membres, changer les rôles et modifier
les politiques.

Vos paramètres de connexion et vos jetons d'API se trouvent dans **Mon profil**. Consultez
[Sécurité du compte](/fr/public-cloud/iam/security).

## Second facteur pour les changements

Pour modifier les accès, vous devez avoir validé un second facteur récemment. Par exemple, pour
retirer un membre, vous devez avoir validé un second facteur au cours des 15 dernières minutes. Si
la console le demande, reconnectez-vous avec votre second facteur. Vérifiez ensuite la modification
et soumettez-la de nouveau.

:::tip

Donnez à chaque personne le plus petit rôle qui lui permet de faire son travail. Accordez la lecture
aux personnes qui doivent seulement consulter les ressources. Ajoutez des actions seulement pour les
ressources qu'elles exploitent.

:::

## API, CLI et Terraform

Un jeton d'API personnel est en lecture seule. Il peut lire les membres et les invitations ouvertes
d'une organisation dont vous êtes propriétaire. Il ne peut inviter, modifier ni retirer personne.
Pour faire ces changements, connectez-vous à la console.

La CLI ZCP et le fournisseur Terraform de ZSoftly ne prennent pas encore en charge la nouvelle
console. Consultez
[Passer à la nouvelle console](/fr/public-cloud/getting-started/new-console/#api-cli-et-terraform).

Pour tous les détails de l'API, sélectionnez **Documentation** dans le menu de navigation de la
console.
