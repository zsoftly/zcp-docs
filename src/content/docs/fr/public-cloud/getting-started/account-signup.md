---
sidebar_position: 2
title: Création de compte
---

## Guide de création d'un compte ZSoftly Public Cloud

Ce guide vous accompagne étape par étape pour créer un compte ZSoftly Public Cloud, configurer la
facturation et vérifier votre compte.

:::tip[Commencer à bâtir gratuitement]

Avec l'offre gratuite, les nouveaux comptes admissibles reçoivent **150 $ CA de crédit** à
l'inscription. Ils reçoivent **150 $ CA** de plus une fois la vérification d'identité renforcée
réussie. Les deux crédits partagent une même période de validité de **183 jours** à compter de
l'inscription. Consultez [Crédit de l'offre gratuite](#crédit-de-loffre-gratuite).

:::

### Structure des comptes et des projets

**Une adresse courriel, un compte.** Chaque adresse courriel correspond à un seul compte ZCP. Vous
ne pouvez pas créer un deuxième compte avec une adresse déjà utilisée.

**Utilisez les projets pour isoler les environnements.** La plupart des équipes n'ont besoin que
d'un seul compte. Créez des **Projets** distincts pour `dev`, `stg` et `prd`. Chaque projet possède
ses propres ressources, quotas et membres. Les ressources de projets différents ne partagent pas les
réseaux ni le stockage. Consultez [Projets](/fr/public-cloud/projects) pour en savoir plus.

**Utilisez des comptes distincts pour une isolation stricte.** Certaines organisations exigent une
séparation complète entre des environnements ou des unités d'affaires : facturation distincte, IAM
distinct et aucune ressource partagée. Créez un compte par périmètre. Comme chaque compte exige une
adresse courriel unique, utilisez l'adressage avec signe plus si votre fournisseur le prend en
charge :

| Compte   | Courriel                |
| -------- | ----------------------- |
| Compte 1 | `company+1@example.com` |
| Compte 2 | `company+2@example.com` |
| Compte 3 | `company+3@example.com` |

Les trois adresses livrent les messages dans la même boîte de réception. Chacune correspond à un
compte ZCP entièrement indépendant, avec sa propre facturation et son propre IAM.

### Créer le compte

- Allez à la page d'inscription :
  [cloud.zcp.zsoftly.ca/register](https://cloud.zcp.zsoftly.ca/register).
- Entrez votre nom, votre adresse courriel, votre numéro de téléphone et un mot de passe, puis
  acceptez les **Terms and Conditions**. Vous pouvez aussi vous inscrire avec **GitHub** ou
  **Google**.
- Cliquez sur **Create Account** pour passer à l'étape suivante.

![Page d'inscription ZCP avec le formulaire de création de compte](../../../../../assets/account-signup/register-create-account.webp)

### Vérifier votre courriel

- Consultez votre boîte de réception pour trouver le courriel de vérification de ZSoftly Public
  Cloud contenant un mot de passe à usage unique (OTP).
- Entrez l'**OTP** dans le champ prévu sur le site.
- Cliquez sur **Verify** pour confirmer et passer à la configuration de la facturation.

![Courriel de vérification contenant le mot de passe à usage unique OTP](../../../../../assets/account-signup/verify-email-otp.webp)

Une fois la vérification terminée, ZSoftly Public Cloud envoie un courriel de bienvenue confirmant
que votre compte est prêt.

![Courriel de bienvenue confirmant que le compte est prêt](../../../../../assets/account-signup/welcome-email.webp)

### Configurer la facturation

Après la vérification de votre courriel, votre compte commence avec l'offre gratuite et le crédit
décrit dans [Crédit de l'offre gratuite](#crédit-de-loffre-gratuite). Vous ne choisissez pas de plan
de paiement à l'inscription, et ZCP ne vous débite rien.

<!-- TODO(ZCP-2046): add new-console screenshots of signup and Activate, taken on QA. -->

### Crédit de l'offre gratuite

Les nouveaux comptes admissibles reçoivent automatiquement **150 $ CA de crédit** à l'inscription.
Une fois la vérification d'identité renforcée réussie, ZCP ajoute **150 $ CA**. Les deux crédits
partagent une même période de validité de **183 jours** à compter de la date d'inscription. Aucune
dépense minimale n'est exigée. Vous n'avez pas à demander ces crédits. Chaque titulaire de compte
reçoit le crédit de l'offre gratuite une seule fois.

ZCP suspend l'utilisation facturable lorsque le crédit est épuisé ou à l'échéance des 183 jours. Si
votre premier crédit est épuisé avant la vérification, réussissez celle-ci pour obtenir le second
crédit et rétablir l'accès. La date de fin ne change pas. L'offre gratuite ne débite pas
automatiquement votre moyen de paiement. L'utilisation payante commence seulement lorsque vous
choisissez un forfait payant. ZCP vérifie alors votre carte sans la débiter.

Le crédit de l'offre gratuite est distinct de votre option de facturation, du crédit à votre compte
et du seuil de facturation postpayée.

#### Comptes ouverts avant l'offre gratuite

Si vous avez ouvert votre compte avant le lancement de l'offre gratuite, vous conservez vos
conditions de crédit promotionnel de lancement. Vous avez reçu un crédit de **100 $ CA** à
l'inscription, valide pendant **30 jours**. Après avoir dépensé **200 $ CA sur des plans de calcul
admissibles**, vous pouvez demander un crédit supplémentaire de **200 $ CA**, valide pendant **60
jours**. Le total peut atteindre **300 $ CA**. Faites la demande depuis l'adresse courriel de votre
compte au moyen de notre [page de contact](https://zsoftly.ca/contact?source=docs&topic=billing).
Indiquez votre **numéro de compte** et la mention **« $200 Credit Request »**. Ce crédit
supplémentaire s'applique aux plans de calcul admissibles, de Small à XLarge. Demandez-le au plus
tard le **31 décembre 2026**.

### Modes de paiement

ZSoftly Public Cloud accepte :

- **Carte** : Visa, Mastercard et American Express, traitées de façon sécurisée par **Stripe**.
- **PayPal** : paiement depuis votre solde PayPal ou un compte lié.
- **Bank Transfer / Wire** : pour les paiements manuels, communiquez avec notre
  [équipe des ventes](https://zsoftly.ca/contact?source=docs&topic=billing). Elle organisera le
  transfert et appliquera les fonds à votre compte sous forme de crédit à votre compte.

Les paiements par carte et PayPal sont en libre-service dans le portail. Les virements bancaires
sont organisés avec l'équipe des ventes.

### Passer à un forfait payant

Pour aller au-delà de l'offre gratuite, choisissez **Activer le forfait payant** dans la console et
enregistrez une carte au moyen de **Stripe**. ZCP vérifie la carte sans la débiter, puis fait passer
votre compte à un forfait payant. Le crédit de l'offre gratuite qui vous reste demeure dans votre
compte. Pour les factures et les paiements par la suite, consultez
[Facturation](/fr/public-cloud/billing).

### Dernières étapes

- Passez attentivement en revue les **Terms & Conditions** de la plateforme.
- Acceptez les conditions pour terminer l'inscription.

### Limites de ressources de départ

Les nouveaux comptes commencent avec 4 vCPU, 8 Go de mémoire, 2 instances et 2 adresses IP
publiques. Ces limites empêchent l'abus du crédit promotionnel et suffisent à la plupart des
premiers projets. Elles restent en place jusqu'à votre premier paiement accepté. Pour en demander
davantage après ce paiement, consultez
[Définir les limites du compte](/fr/public-cloud/getting-started/profile-setup#définir-les-limites-du-compte).

### Se connecter au portail

Une fois votre compte actif, connectez-vous à
[cloud.zcp.zsoftly.ca/login](https://cloud.zcp.zsoftly.ca/login). Saisissez votre **courriel** et
votre **mot de passe** (ou utilisez **GitHub** ou **Google**), réussissez la vérification, puis
cliquez sur **Sign in**.

![Page de connexion du portail ZCP avec les champs courriel et mot de passe](../../../../../assets/account-signup/portal-login.webp)

#### Réinitialiser votre mot de passe

Si vous oubliez votre mot de passe, cliquez sur **Forgot Password?** sur la page de connexion (ou
allez à [cloud.zcp.zsoftly.ca/forgot-password](https://cloud.zcp.zsoftly.ca/forgot-password)).
Saisissez le courriel de votre compte et cliquez sur **Send Reset Link**. Vous recevrez les
instructions de réinitialisation par courriel.

![Page de mot de passe oublié du portail ZCP avec le champ courriel et le bouton Send Reset Link](../../../../../assets/account-signup/portal-forgot-password.webp)

#### Se déconnecter

Pour mettre fin à votre session, utilisez le menu du compte et sélectionnez la déconnexion. Le
portail confirme que vous êtes déconnecté, et vous pouvez vous reconnecter à tout moment.

![Page de confirmation de déconnexion du portail ZCP](../../../../../assets/account-signup/portal-logout.webp)

La configuration d'un compte ZSoftly Public Cloud est un processus simple : inscrivez-vous, vérifiez
votre courriel, configurez la facturation et choisissez le plan de paiement qui correspond à vos
besoins. Une fois ces étapes terminées, vous aurez accès au tableau de bord ZSoftly Public Cloud et
à ses fonctionnalités pour gérer vos ressources efficacement.
