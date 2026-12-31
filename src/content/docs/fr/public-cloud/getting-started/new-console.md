---
title: Passer à la nouvelle console
description:
  À quoi vous attendre lors du transfert de votre compte vers la nouvelle console ZSoftly Cloud.
---

Le transfert des comptes ZSoftly Cloud vers la nouvelle console, à l’adresse
[console.zcp.zsoftly.ca](https://console.zcp.zsoftly.ca), s’effectue par étapes. Vos serveurs,
volumes et réseaux continuent de fonctionner pendant le transfert. Rien n’est supprimé.

<span id="date"></span>

## Quand votre compte sera transféré

Nous écrirons au propriétaire de votre compte avant le transfert. L’ancien portail reste accessible.
Continuez à l’utiliser jusqu’au transfert de votre compte.

La nouvelle console s’ouvre pour votre compte une fois le transfert terminé. Pour certains comptes,
l’équipe y a accès après que le propriétaire s’est connecté et a accepté les conditions en vigueur.
Les membres de l’équipe voient le changement à leur prochaine connexion.

## Avant le transfert de votre compte

- Vérifiez que vous recevez les courriels à l’adresse que vous utilisez avec nous aujourd’hui. Nous
  y envoyons votre code de connexion.
- Si vous êtes propriétaire d’une organisation, ou si vous utilisez aujourd’hui l’authentification à
  deux facteurs, installez une application d’authentification, comme Google Authenticator, Microsoft
  Authenticator ou 1Password.
- Si vous utilisez l’outil en ligne de commande `zcp`, le fournisseur Terraform de ZSoftly ou l’API
  de l’ancien portail, lisez la section [API, CLI et Terraform](#api-cli-et-terraform) et
  écrivez-nous.

## Se connecter pour la première fois

Votre ancien mot de passe n’est pas repris. Ces étapes sont les mêmes, quelle que soit votre façon
de vous connecter aujourd’hui.

L’adresse à privilégier pour le service de connexion de ZSoftly est `id.zcp.zsoftly.ca`. Commencez
la connexion à partir de la console.

1. Rendez-vous sur [console.zcp.zsoftly.ca](https://console.zcp.zsoftly.ca) et entrez l’adresse
   courriel que vous utilisez avec nous aujourd’hui.
2. Entrez le code à usage unique que nous vous envoyons par courriel.
3. Si la console le demande, configurez une application d’authentification en balayant le code QR.
   La console le demande aux propriétaires d’organisation et aux personnes qui utilisent aujourd’hui
   l’authentification à deux facteurs. Cela ne se fait qu’une fois. Activez la sauvegarde dans
   l’application, ou balayez le même code QR avec un deuxième appareil, pour ne pas perdre l’accès
   si vous perdez votre téléphone.

La console présente les conditions mises à jour au propriétaire du compte à sa prochaine connexion.

## API, CLI et Terraform

Continuez à utiliser vos clés et jetons d’API actuels, l’outil en ligne de commande `zcp` et le
fournisseur Terraform de ZSoftly. Ils continuent de fonctionner pour le moment. Nous vous donnerons
les instructions avant tout changement qui touche votre intégration. Si vous avez des questions,
écrivez à [support@zsoftly.ca](mailto:support@zsoftly.ca).

Les serveurs et les réseaux que vous avez créés avec ces outils continuent de fonctionner.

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
fournisseur Terraform ou l’API de l’ancien portail, écrivez-nous.

### Mon équipe peut-elle utiliser la nouvelle console tout de suite?

La plupart des équipes le peuvent, dès le transfert du compte. Chaque personne se connecte avec sa
propre adresse courriel et un code à usage unique. Pour certains comptes, la console s’ouvre à
l’équipe une fois que le propriétaire s’est connecté et a accepté les conditions en vigueur.
Consultez le courriel sur le transfert pour connaître les détails qui s’appliquent à votre compte.

### Mon compte est suspendu. Que devient-il?

Les comptes suspendus ne sont pas transférés avec les autres. Écrivez à
[support@zsoftly.ca](mailto:support@zsoftly.ca) pour savoir comment réactiver le vôtre.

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
