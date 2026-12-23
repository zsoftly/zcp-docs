---
sidebar_position: 2
title: Création de compte
---

## Guide de création d'un compte ZSoftly Public Cloud

Ce guide vous accompagne étape par étape pour créer un compte ZSoftly Public Cloud, configurer la
facturation et vérifier votre compte.

:::tip[Commencer à bâtir gratuitement]

Avec le forfait gratuit, les nouveaux comptes admissibles reçoivent **150 $ CA de crédit** à
l'inscription. Ils reçoivent **150 $ CA** de plus une fois la vérification d'identité renforcée
réussie. Les deux crédits partagent une même période de validité de **183 jours** à compter de
l'inscription. Consultez [Crédit du forfait gratuit](#crédit-du-forfait-gratuit).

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

Après la vérification de votre courriel, votre compte commence avec le forfait gratuit et le crédit
décrit dans [Crédit du forfait gratuit](#crédit-du-forfait-gratuit). Vous ne choisissez pas d'option
de facturation à l'inscription, et ZCP ne vous débite rien.

### Crédit du forfait gratuit

Les nouveaux comptes admissibles reçoivent automatiquement **150 $ CA de crédit** à l'inscription.
Une fois la vérification d'identité renforcée réussie, ZCP ajoute **150 $ CA**. Les deux crédits
partagent une même période de validité de **183 jours** à compter de la date d'inscription. Aucune
dépense minimale n'est exigée. Vous n'avez pas à demander ces crédits. Chaque titulaire de compte
reçoit le crédit du forfait gratuit une seule fois.

ZCP suspend l'utilisation facturable lorsque le crédit est épuisé ou à l'échéance des 183 jours. Si
votre premier crédit est épuisé avant la vérification, réussissez celle-ci pour obtenir le second
crédit et rétablir l'accès. La date de fin ne change pas. Le forfait gratuit ne débite pas
automatiquement votre moyen de paiement. L'utilisation payante commence seulement lorsque vous
choisissez un forfait payant. ZCP vérifie alors votre carte sans la débiter.

Le crédit du forfait gratuit est distinct du crédit de compte acheté.

#### Comptes ouverts avant le forfait gratuit

Si vous avez ouvert votre compte avant le lancement du forfait gratuit, vous conservez vos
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
- **Bank Transfer / Wire** : consultez
  [Payer d'avance par virement bancaire](/fr/public-cloud/billing#payer-davance-par-virement-bancaire).

Votre carte sert à activer un forfait payant et à acheter des domaines et d'autres produits de
tiers. Vous payez les factures et achetez du crédit de compte par virement bancaire.

### Passer à un forfait payant

Pour aller au-delà du forfait gratuit, choisissez **Activer le forfait payant** dans la console et
enregistrez une carte au moyen de **Stripe**. ZCP vérifie la carte sans la débiter, puis fait passer
votre compte à un forfait payant. Le crédit du forfait gratuit qui vous reste demeure dans votre
compte. Pour les factures et les paiements par la suite, consultez
[Facturation](/fr/public-cloud/billing).

### Dernières étapes

- Passez attentivement en revue les **Terms & Conditions** de la plateforme.
- Acceptez les conditions pour terminer l'inscription.

### Limites de ressources de départ

Chaque nouveau compte commence avec 4 vCPU, 8 Go de mémoire, 2 instances et 2 adresses IP publiques.
Ces limites préviennent les abus et suffisent à la plupart des premiers projets. Activer un forfait
payant, faire vérifier votre identité ou ajouter une carte ne les modifie pas. Elles restent en
place jusqu'à votre premier paiement accepté. Après ce paiement, ouvrez **Limites du compte** dans
la console et sélectionnez **Demander une hausse**. Notre équipe examine chaque demande. **Limites
du compte** affiche aussi vos limites et votre utilisation actuelles.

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

Inscrivez-vous et vérifiez votre courriel. Votre compte commence alors avec le forfait gratuit, et
vous gérez vos ressources dans la console.
