---
title: Utilisateurs
description:
  Créer une organisation, inviter des membres, puis les suspendre, les réactiver ou les retirer dans
  la console ZSoftly Cloud.
---

Une équipe partage un compte d'organisation. Chaque membre a un seul
[rôle](/fr/public-cloud/iam/roles). Un compte personnel appartient à une seule personne et n'a pas
d'équipe.

Seul un propriétaire peut inviter, suspendre, réactiver et retirer des membres.

## Créer une organisation

1. Sur la page **Organisations**, sélectionnez **Créer une organisation**.
2. Entrez le **Nom de l’organisation** et confirmez.

Vous êtes le propriétaire de la nouvelle organisation. ZSoftly examine chaque nouveau compte avant
qu'il puisse utiliser les services payants.

## Inviter un membre

1. Ouvrez **Équipe et accès** pour l'organisation et sélectionnez **Inviter un membre**.
2. Entrez l'**Adresse courriel** de la personne.
3. Choisissez **Membre**, **Administrateur de la facturation** ou **Personnalisé**. Pour
   **Personnalisé**, sélectionnez un rôle comme `DatabaseReader`, ou cherchez des autorisations
   précises. Consultez [Rôles et permissions](/fr/public-cloud/iam/roles) pour ce que chacun permet.
4. Indiquez le motif, vérifiez l'adresse courriel et le rôle, puis sélectionnez **Créer
   l'invitation**. Si la console le demande, reconnectez-vous avec votre second facteur.
5. Sélectionnez **Copier le jeton**, puis envoyez vous-même le jeton d'invitation à la personne. ZCP
   ne l'envoie pas par courriel.

L'invitation est valide pendant 7 jours. Elle fonctionne seulement pour une personne dont l'adresse
courriel vérifiée correspond à celle que vous avez entrée.

:::caution

Ne collez jamais un jeton d'invitation dans un clavardage, un billet ou un outil que vous ne
contrôlez pas.

:::

## Accepter une invitation

1. Connectez-vous à la console.
2. Ouvrez la page **Organisations**.
3. Sous **Accepter l’invitation**, collez le jeton dans **Jeton d’invitation** et confirmez.

L'organisation apparaît ensuite sur votre page **Comptes**.

## Invitations en attente

**Invitations en attente** affiche les invitations que personne n'a encore acceptées. Pour en
annuler une, sélectionnez **Révoquer l’invitation**.

## Consulter les utilisateurs et leurs accès

1. Ouvrez **Équipe et accès** pour l'organisation, puis l'onglet **Utilisateurs**.
2. Recherchez une adresse courriel et sélectionnez un nom.
3. Vérifiez le rôle, les autorisations effectives et l'activité récente.

La colonne **AMF** indique ce que la console a enregistré au sujet d'un second facteur :

- **Déjà vérifiée** : la personne a déjà utilisé un second facteur.
- **Inconnue** : la console n'en a aucune trace.

Aucune de ces valeurs ne prouve que la personne est inscrite aujourd'hui. Pour vérifier
l'inscription actuelle, ouvrez la fiche d'un membre actif en tant que propriétaire du compte. Le
champ **Application d’authentification ZCP** indique **Inscrite**, **Non inscrite** ou **Inconnue**.
**Inconnue** signifie que ZCP n'a pas pu confirmer l'état. Cette vérification porte seulement sur
l'application d'authentification ZCP. Elle ne couvre pas les paramètres de sécurité d'un autre
fournisseur que le membre utilise pour se connecter.

## Suspendre ou réactiver un membre

1. Dans l'onglet **Utilisateurs**, ouvrez le menu d'actions sur la ligne de la personne.
2. Sélectionnez **Suspendre** ou **Réactiver**, puis confirmez.

La suspension conserve le rôle de la personne pour que vous puissiez la réactiver. La réactivation
rétablit ses droits précédents. Elle rétablit aussi ses jetons d'API personnels, sauf les jetons
expirés ou révoqués.

## Retirer un membre

1. Dans l'onglet **Utilisateurs**, ouvrez le menu d'actions sur la ligne de la personne.
2. Sélectionnez **Retirer le membre**, indiquez le motif et confirmez.

Le retrait met fin à l'adhésion. La personne perd aussitôt l'accès à l'organisation. Les sessions
infonuagiques existantes prennent fin lorsque le service vérifie de nouveau les accès. Pour retirer
un membre, vous devez avoir validé un second facteur au cours des 15 dernières minutes. Vous ne
pouvez pas retirer le dernier propriétaire d'une organisation.

:::note

La suspension et le retrait ne changent pas les identifiants que vous avez partagés en dehors de la
console. Remplacez-les séparément.

:::

## Inviter à nouveau une personne

1. Dans l'onglet **Utilisateurs**, ouvrez le menu d'actions sur la ligne de la personne inactive.
2. Sélectionnez **Inviter à nouveau**. La console remplit le formulaire **Inviter un membre** avec
   l'adresse courriel et le rôle précédent de la personne.
3. Vérifiez le rôle, indiquez le motif et sélectionnez **Créer l’invitation**.
4. Sélectionnez **Copier le jeton** et envoyez le nouveau jeton à la personne.

## Membres de plusieurs comptes

Une personne peut avoir un rôle différent dans chaque compte. Les accès ne passent pas d'un compte à
l'autre. Pour donner à quelqu'un l'accès à un autre compte, passez à ce compte et invitez-y la
personne.

## Lire l'équipe avec l'API

Un jeton d'API personnel peut lire l'équipe d'une organisation dont vous êtes propriétaire. Il ne
peut pas la modifier :

- `GET /v1/accounts/{id}/members` affiche les membres et leur rôle, et indique si chacun est actif.
- `GET /v1/accounts/{id}/invitations` liste les invitations ouvertes. Le jeton d'invitation ne
  figure jamais dans cette réponse.

Avec un jeton, vous ne pouvez pas créer une organisation ni retirer un membre. Vous ne pouvez pas
non plus inviter, ni accepter ou révoquer une invitation. Ces routes répondent `403` avec le code
`token_not_permitted`.

Les propriétaires peuvent aussi suspendre, réactiver et changer les rôles au moyen de l'API, à
partir d'une session ouverte dans la console. Pour les requêtes, les réponses et les codes d'erreur,
sélectionnez **Documentation** dans le menu de navigation de la console et ouvrez **Équipe et
accès**.

## Prix

Les membres, les invitations et les rôles sont gratuits.

## Voir aussi

- [Rôles et permissions](/fr/public-cloud/iam/roles) : ce que permet chaque rôle.
- [Vue d'ensemble IAM](/fr/public-cloud/iam/overview) : comptes, rôles et politiques.
- [Sécurité du compte](/fr/public-cloud/iam/security) : méthodes de connexion et jetons d'API.
