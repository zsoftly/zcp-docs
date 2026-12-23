---
title: Dépannage
description:
  Corrigez les problèmes courants dans la console ZSoftly Cloud, de la connexion à la facturation,
  et sachez quand communiquer avec le soutien.
---

Cette page présente les messages que les clients voient le plus souvent dans la console ZSoftly
Cloud, à l’adresse `https://cloud.zsoftly.ca`, et ce qu’il faut faire pour chacun. Si un message
vous demande de communiquer avec le soutien, ou si votre problème n’est pas listé, consultez
[Joindre le soutien](#joindre-le-soutien).

Quand une opération échoue, la console affiche **Détails pour le soutien** avec une **Référence pour
le soutien**. Sélectionnez **Copier la référence pour le soutien** et ajoutez-la à votre demande.

## Connexion

- **Le code à usage unique n’arrive pas.** Vérifiez votre dossier de courrier indésirable. Vérifiez
  que vous avez entré l’adresse courriel que vous utilisez avec nous. Si le code n’arrive toujours
  pas, communiquez avec le soutien.
- **Vous avez perdu votre application d’authentification.** Restaurez-la à partir de la sauvegarde
  de votre application d’authentification, ou utilisez le deuxième appareil que vous avez configuré.
  Le soutien ne peut pas encore réinitialiser une application d’authentification perdue pour un
  compte client.
- **Vous avez déjà un compte.** Votre compte existant est transféré vers la nouvelle console, donc
  aucun nouveau compte n’a été créé. Continuez d’utiliser le portail actuel jusqu’à ce que nous vous
  écrivions au sujet de votre transfert.
- **Les inscriptions sont fermées.** Nous n’acceptons pas de nouveaux comptes pour le moment. Si
  quelqu’un vous a invité dans son organisation, ouvrez le lien du courriel d’invitation.
- **Votre session ZSoftly Cloud a expiré. Connectez-vous de nouveau.** Connectez-vous de nouveau.
  Vos ressources continuent de fonctionner pendant que vous êtes déconnecté, et vos jetons d’API
  personnels restent actifs.

Consultez [Passer à la nouvelle console](/fr/public-cloud/getting-started/new-console/) pour la
première connexion, et [Sécurité du compte](/fr/public-cloud/iam/security/) pour les méthodes de
connexion.

## Approbation du compte

Un nouveau compte est examiné avant de pouvoir utiliser les services payants. Ouvrez **Facturation**
et vérifiez **Approbation commerciale** dans l’onglet **Aperçu**.

- **Approbation commerciale en attente d’examen** : l’examen est en cours. Vous pouvez parcourir la
  console entre-temps.
- **En attente d’activation** : le compte a besoin d’un mode de paiement. Un propriétaire ou un
  administrateur de la facturation en ajoute un sur la page **Facturation**, puis active le compte.
- **Approbation commerciale suspendue** ou **L’approbation commerciale n’a pas été accordée** :
  communiquez avec le soutien pour en connaître la raison.

Tant que le compte n’est pas approuvé, les pages qui en ont besoin affichent **Cette page n’est pas
encore disponible**. Survolez le nom de la page dans la navigation pour lire la raison.

## Instances

- **Préparation de votre environnement de machines virtuelles.** Cela prend généralement une minute
  ou deux. La page s’ouvre d’elle-même dès que tout est prêt. Si elle affiche **Nous n’avons pas pu
  terminer la préparation**, communiquez avec le soutien.
- **Vous n’avez pas la permission d’utiliser ce service dans ce compte.** Demandez à un propriétaire
  du compte de modifier votre rôle.
- **Vous avez atteint une limite de votre compte.** Supprimez une ressource dont vous n’avez plus
  besoin, ou demandez une limite plus élevée. Ouvrez **Limites** et sélectionnez **Demander une
  hausse** sur la ligne de la ressource.
- **Il n’y a pas assez de capacité dans cette région pour le moment.** Réessayez dans quelques
  minutes. Si l’échec persiste, communiquez avec le soutien.

Un nouveau compte commence avec 4 vCPU, 8 Go de mémoire, 2 instances et 2 adresses IP publiques. Ces
limites restent en place jusqu’à un premier paiement réussi sur le compte : une facture payée, ou un
crédit acheté qui couvre l’utilisation prévue. Le crédit promotionnel et une vérification de carte
ne comptent pas. Après ce paiement, notre équipe examine chaque demande de limite plus élevée.

Consultez [Calcul](/fr/public-cloud/compute/).

## Réseau

- **Vous avez atteint votre limite d’IP publiques.** Libérez une adresse dont vous n’avez plus
  besoin, ou demandez une limite plus élevée depuis la page **Limites**.
- **Vous avez atteint votre limite de réseaux ou de VPC.** Supprimez-en un dont vous n’avez plus
  besoin, ou demandez une limite plus élevée depuis la page **Limites**.
- **Aucune IP publique n’est libre dans cette région pour le moment.** Réessayez dans quelques
  minutes. Si l’échec persiste, communiquez avec le soutien.
- **Ce bloc d’adresses chevauche un bloc déjà utilisé.** Choisissez un bloc d’adresses qui ne
  chevauche pas.
- **Cette règle entre en conflit avec une règle existante.** Changez les ports ou les adresses, ou
  supprimez d’abord l’autre règle.
- **Cette ressource est encore utilisée.** Retirez d’abord ce qui l’utilise, puis réessayez.

Consultez [Réseau](/fr/public-cloud/networking/).

## Stockage

- **Vous avez atteint votre limite de stockage.** Supprimez les volumes ou instantanés dont vous
  n’avez plus besoin, ou demandez une limite plus élevée depuis la page **Limites**.
- **Il n’y a pas assez de stockage libre dans cette région pour le moment.** Réessayez dans quelques
  minutes. Si l’échec persiste, communiquez avec le soutien.
- **Ce volume est attaché à une instance.** Détachez d’abord le volume, puis supprimez-le.
- **Détacher le volume échoue et l’instance a des instantanés de VM.** Consultez
  [Détachement bloqué par un instantané de VM](/fr/troubleshooting/detach-blocked-by-snapshot/).

Si la console ne peut pas confirmer qu’une requête de stockage a été acceptée, elle verrouille les
opérations de stockage pour la session, afin qu’une requête ne soit jamais envoyée deux fois.
Vérifiez les listes avant de réessayer.

Consultez [Stockage](/fr/public-cloud/storage/).

## Facturation

- **Accès à la facturation requis.** Seuls le propriétaire et les administrateurs de la facturation
  d’un compte peuvent ouvrir **Facturation**. Demandez à un propriétaire du compte de modifier votre
  rôle.
- **La situation de paiement indique En retard.** Une facture reste à payer. Consultez vos factures
  sur la page **Facturation**.
- **Un mode de paiement que vous n’avez pas ajouté apparaît.** Retirez-le sur la page
  **Facturation** et communiquez avec le soutien.
- **Une commande de domaine demande un mode de paiement.** Les commandes de domaines se paient par
  carte et n’utilisent jamais le crédit de votre compte. Ajoutez un mode de paiement sur la page
  **Facturation**.

L’utilisation est facturée chaque mois, à terme échu. Les factures sont payées d’abord avec le
crédit de votre compte, puis par virement bancaire. La carte enregistrée n’est jamais débitée pour
ces factures.

Consultez [Facturation](/fr/public-cloud/billing/) et [Boutique](/fr/public-cloud/store/).

## Joindre le soutien

Sélectionnez **Soutien** dans la navigation de la console pour comparer les forfaits de soutien et
joindre l’équipe de soutien. Chaque compte comprend le soutien Basic sans frais. La
[page des tarifs](https://zsoftly.ca/pricing#support) compare les forfaits.

Vous pouvez nous joindre de ces façons :

- **Courriel** : écrivez à [support@zsoftly.ca](mailto:support@zsoftly.ca). Pour faire un suivi,
  répondez au courriel que nous vous envoyons au sujet de votre demande.
- **Formulaire de contact** : remplissez le
  [formulaire](https://zsoftly.ca/fr/contact?source=docs&topic=support) et choisissez **Aide pour un
  service existant** comme sujet.
- **Centre de soutien** : si la page **Soutien** affiche **Centre de soutien**, vous pouvez aussi y
  ouvrir et suivre vos demandes.

Vous ne pouvez pas encore ouvrir ni suivre de billets dans la console. Nous ouvrons un billet de
soutien pour assurer le suivi de chaque demande.

Incluez les éléments suivants dans chaque demande :

1. Le nom et le type de la ressource, par exemple le nom de l’instance ou du volume.
2. La région où se trouve la ressource.
3. Le message d’erreur exact et la **Référence pour le soutien**, ou une capture d’écran.
4. Ce que vous tentiez de faire, et environ à quel moment.

Masquez les mots de passe, les clés et les jetons avant de transmettre des détails ou des captures
d’écran.

## Nous joindre par courriel

Vous n’avez pas besoin de vous connecter pour nous joindre. Écrivez à l’adresse qui correspond à
votre demande :

- **Problèmes de connexion ou soutien technique** : [support@zsoftly.ca](mailto:support@zsoftly.ca)
- **Vulnérabilité de sécurité** : [security@zsoftly.ca](mailto:security@zsoftly.ca)
- **Abus provenant d’une adresse IP de ZSoftly** : [abuse@zsoftly.ca](mailto:abuse@zsoftly.ca)
- **Questions générales** : [hello@zsoftly.ca](mailto:hello@zsoftly.ca)
