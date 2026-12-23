---
sidebar_position: 3
title: Configuration du profil
description:
  Réglez votre nom, votre langue et l'apparence, gérez vos méthodes de connexion, et consultez les
  limites et l'activité de votre compte dans la console ZCP.
---

Votre profil contient votre nom, vos préférences de console et vos méthodes de connexion. Il vous
appartient et vous suit dans chaque compte que vous utilisez. Les limites, l'activité et la
facturation appartiennent à chaque compte.

## Modifier votre nom et vos préférences

1. Ouvrez **Mon profil**, puis **Paramètres**.
2. Sous **Votre profil**, entrez votre **Prénom** et votre **Nom**, puis sélectionnez **Enregistrer
   le nom**.
3. Choisissez votre **Langue**. Elle détermine la langue de la console et de ses courriels.
4. Choisissez une **Apparence** : **Système** suit votre appareil, tandis que **Clair** et
   **Sombre** conservent votre choix.
5. Choisissez un **Style** : **Épuré** affiche une seule surface, et **Classique** place chaque
   groupe sur une carte.
6. Choisissez un **Format régional** et un **Fuseau horaire**. Ils changent l'affichage des dates,
   des heures et des nombres dans la console. Les factures et les tarifs gardent leur devise et leur
   heure.

La console enregistre ces préférences dans votre navigateur. Vous ne pouvez pas encore les
enregistrer dans votre profil. Réglez-les de nouveau dans chaque autre navigateur.

Votre adresse courriel reçoit les messages de connexion et de sécurité. Si votre nom ou votre
adresse courriel est en lecture seule,
[communiquez avec le soutien](/fr/troubleshooting#joindre-le-soutien) pour le modifier. N'incluez
aucun mot de passe ni code de vérification dans votre demande.

## Gérer vos méthodes de connexion

1. Ouvrez **Mon profil**, puis **Authentification**.
2. Choisissez **Changer le mot de passe**, **Configurer une application d’authentification**,
   **Enregistrer une clé de sécurité** ou **Enregistrer une clé d’accès**.
3. Suivez les instructions sur la page de connexion. Si vous annulez, recommencez dans
   **Authentification**.

La console ne demande jamais votre mot de passe ni vos codes. Chaque changement se fait sur la page
de connexion.

Si la connexion demande un deuxième code, utilisez votre application d'authentification. Gardez-la
sur un appareil que vous sauvegardez. Si vous la perdez, le soutien ZSoftly ne peut pas encore
rétablir l'accès à votre compte client.

## Créer un jeton d'API

Ouvrez **Mon profil**, puis **Jetons d’API**, pour créer un jeton d'API personnel. Un jeton peut
lire vos comptes, la facturation, l'utilisation, l'équipe, les domaines, le DNS et les certificats.
Il ne peut pas encore créer ni modifier de ressources. La création d'un jeton demande votre deuxième
facteur.

## Limites du compte

Chaque nouveau compte commence avec ces limites :

- **4** vCPU
- **8 Go** de mémoire
- **2** instances
- **2** adresses IPv4 publiques

Activer le forfait payant, vérifier votre identité ou ajouter une carte ne change pas ces limites.
Elles restent en place jusqu'au premier paiement réussi du compte. Le crédit du forfait gratuit et
les autres crédits promotionnels ne comptent pas comme un paiement.

Pour consulter vos limites :

1. Ouvrez **Limites** dans la navigation. La page **Limites du compte** liste chaque ressource avec
   ce qui est **Utilisé**, la **Limite** et ce qui est **Disponible**.
2. Une ressource proche de sa limite est signalée **Près de la limite**. Une limite non définie
   affiche **Illimité**.

Certaines limites couvrent tout le compte, dans toutes les régions, et d'autres s'appliquent
séparément dans chaque région :

- **Tout le compte, toutes les régions :** vCPU, mémoire, instances, adresses IPv4 publiques,
  volumes, stockage principal, instantanés, réseaux, modèles et grappes Kubernetes.
- **Chaque région séparément :** applications et tâches de conteneurs (processeur, mémoire,
  instances ou pods, et stockage du registre).

Le stockage d’objets a un quota par compartiment, et non une limite de compte.

Après votre premier paiement réussi, vous pouvez demander une hausse :

1. Sur la page **Limites du compte**, sélectionnez **Demander une hausse** sur la ligne de la
   ressource.
2. Entrez la **Limite demandée**. La mémoire est en Mio et le stockage en Gio, comme sur la page
   **Limites du compte**. Sélectionnez **Ajouter une autre limite** pour modifier plusieurs limites.
3. Sélectionnez **Envoyer la demande**.

Suivez vos demandes dans **Mes demandes**, sous l'onglet **Augmentations de quotas**. Rien ne change
dans votre compte tant que nous n'avons pas approuvé une demande. Notre équipe examine chaque
demande. Nous examinons les fortes augmentations une à une. Certaines sont temporaires. Une
augmentation est gratuite. Vous payez les tarifs habituels pour ce que vous utilisez.

## Consulter l'activité du compte

Ouvrez **Activité** dans la navigation. La page liste les opérations exécutées pour votre compte, de
la plus récente à la plus ancienne. Chaque ligne indique quand elle a été exécutée, l'**Action**, la
ressource visée et son **État** : En cours, Réussie, Échec ou Annulée. Une tâche en échec affiche sa
**Raison**.

Choisissez les colonnes à afficher dans le menu du tableau. La page d'une instance a aussi une
section **Activité** avec les tâches de cette instance.

## Facturation et équipe

- Pour ajouter une carte, consulter les factures et voir l'utilisation, ouvrez **Facturation**.
  Consultez [Facturation](/fr/public-cloud/billing).
- Pour inviter des membres dans une organisation, ouvrez **Équipe**. Seul un propriétaire peut
  inviter.
