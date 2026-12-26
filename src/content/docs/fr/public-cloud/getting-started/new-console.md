---
title: Passer à la nouvelle console
description:
  Dates, première connexion, clés d’API et facturation pour le passage à la nouvelle console ZSoftly
  Cloud.
---

Les comptes ZSoftly Cloud passent à une nouvelle console, à l’adresse `https://cloud.zsoftly.ca`.
Vos serveurs, volumes et réseaux continuent de fonctionner pendant le transfert. Rien n’est
supprimé.

## Dates

| Date                 | Ce qui se passe                                                                       |
| -------------------- | ------------------------------------------------------------------------------------- |
| 24 décembre          | Nous envoyons un rappel par courriel.                                                 |
| Du 26 au 30 décembre | Votre compte est transféré. Nous écrivons au propriétaire du compte quand c’est fait. |
| 30 décembre          | L’ancien portail, `cloud.zcp.zsoftly.ca`, ferme.                                      |

La nouvelle adresse ouvre le 26 décembre, et la nouvelle console s’ouvre pour votre compte une fois
le transfert terminé. Pour certains comptes, l’équipe y a accès après que le propriétaire s’est
connecté et a accepté les conditions en vigueur. D’ici là, continuez d’utiliser l’ancien portail.
Les membres de l’équipe voient le changement à leur prochaine connexion.

## Avant le transfert de votre compte

- Vérifiez que vous recevez les courriels à l’adresse que vous utilisez avec nous aujourd’hui. Nous
  y envoyons votre code de connexion.
- Si vous êtes propriétaire d’une organisation, ou si vous utilisez aujourd’hui l’authentification à
  deux facteurs, installez une application d’authentification, comme Google Authenticator, Microsoft
  Authenticator ou 1Password.
- Si vous utilisez l’outil en ligne de commande `zcp`, le fournisseur Terraform de ZSoftly ou l’API
  de l’ancien portail, lisez la section [API, CLI et Terraform](#api-cli-et-terraform) et
  écrivez-nous avant le 26 décembre.

## Se connecter pour la première fois

Votre ancien mot de passe n’est pas repris. Ces étapes sont les mêmes, quelle que soit votre façon
de vous connecter aujourd’hui.

1. Rendez-vous sur `https://cloud.zsoftly.ca` et sélectionnez **Recevoir un code de connexion par
   courriel**.
2. Entrez l’adresse courriel que vous utilisez avec nous aujourd’hui, puis sélectionnez **Envoyer le
   code**.
3. Dans le champ **Code de connexion**, entrez le code à 6 chiffres que nous vous envoyons par
   courriel. Le courriel contient aussi un lien de connexion à ouvrir dans le même navigateur.
4. Si la console le demande, configurez une application d’authentification en balayant le code QR.
   La console le demande aux propriétaires d’organisation et aux personnes qui utilisent aujourd’hui
   l’authentification à deux facteurs. Cela ne se fait qu’une fois. Activez la sauvegarde dans
   l’application, ou balayez le même code QR avec un deuxième appareil, pour ne pas perdre l’accès
   si vous perdez votre téléphone.

La console présente les conditions mises à jour au propriétaire du compte à sa prochaine connexion.

## API, CLI et Terraform

| Ce que vous utilisez                                                                               | Après le transfert de votre compte                                                             |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Clés de l’API native pour les requêtes signées à l’adresse `https://compute.zsoftly.ca/client/api` | Elles continuent de fonctionner.                                                               |
| Clés de l’API native à l’ancienne adresse, `compute.zcp.zsoftly.ca`                                | Elles fonctionnent encore pour le moment. Passez à la nouvelle adresse dès que vous le pouvez. |
| Jetons d’API de l’ancien portail, utilisés avec `api.zcp.zsoftly.ca`                               | Ils cessent de fonctionner.                                                                    |
| Outil en ligne de commande `zcp`                                                                   | Il cesse de fonctionner. Il utilise l’API de l’ancien portail.                                 |
| Fournisseur Terraform de ZSoftly, `zsoftly/zcp`                                                    | Il cesse de fonctionner. Il utilise l’API de l’ancien portail.                                 |

Il n’existe pas encore de version de l’outil `zcp` ni du fournisseur Terraform pour la nouvelle
console. Si vous utilisez l’un des deux, ou si vos scripts appellent l’API de l’ancien portail,
écrivez à [support@zsoftly.ca](mailto:support@zsoftly.ca) avant le 26 décembre. Nous vous aiderons à
planifier le changement.

Les serveurs et les réseaux que vous avez créés avec ces outils continuent de fonctionner.

Dans la nouvelle console, un jeton d’API personnel peut lire vos comptes, la facturation,
l’utilisation, l’équipe, les domaines, le DNS et les certificats. Créez-en un dans **Mon profil**,
puis **Jetons d’API**. Un jeton ne peut pas encore créer ni modifier de ressources. N’envoyez jamais
de jeton personnel à `compute.zsoftly.ca`.

## Facturation

- Vos crédits et vos factures ouvertes sont transférés avec votre compte. Rien ne vous est facturé
  deux fois.
- Après le transfert, vos factures proviennent de la nouvelle console.
- Un prix mensuel que vous payez aujourd’hui est conservé. Si vous redimensionnez le serveur ou le
  volume visé, ce prix prend fin à la fin de votre période payée en cours.
- Un prix annuel est conservé jusqu’à la fin de votre période payée en cours. Nos tarifs en vigueur
  s’appliquent ensuite.

## Questions courantes

### Dois-je faire quelque chose avant le transfert?

Vos serveurs ne demandent aucune action de votre part. Si vous utilisez l’outil `zcp`, le
fournisseur Terraform ou l’API de l’ancien portail, écrivez-nous avant le 26 décembre.

### Mon équipe peut-elle utiliser la nouvelle console tout de suite?

La plupart des équipes le peuvent, dès le transfert du compte. Chaque personne se connecte avec sa
propre adresse courriel et un code à usage unique. Pour certains comptes, la console s’ouvre à
l’équipe une fois que le propriétaire s’est connecté et a accepté les conditions en vigueur. Le
premier courriel que nous vous avons envoyé au sujet du transfert précise votre cas.

### Mon compte est suspendu. Que devient-il?

Les comptes suspendus ne sont pas transférés avec les autres. Écrivez à
[support@zsoftly.ca](mailto:support@zsoftly.ca) avant le 30 décembre pour savoir comment réactiver
le vôtre.

### Je ne reçois pas le code à usage unique. Que faire?

Vérifiez votre dossier de courrier indésirable, et vérifiez que vous avez entré l’adresse courriel
que vous utilisez avec nous. Si le code n’arrive toujours pas, écrivez à
[support@zsoftly.ca](mailto:support@zsoftly.ca).

### J’ai perdu mon application d’authentification. Que faire?

Si vous avez activé la sauvegarde ou ajouté un deuxième appareil, servez-vous-en. Le soutien ne peut
pas réinitialiser une application d’authentification perdue pour les comptes clients à l’heure
actuelle. Cela protège votre compte contre une personne qui aurait accès à votre boîte de courriel.

### Quelque chose semble anormal après le transfert. Que faire?

Écrivez à [support@zsoftly.ca](mailto:support@zsoftly.ca). Indiquez le nom du serveur, du volume ou
de la facture, et ce à quoi vous vous attendiez.
