---
title: Chiffrer le stockage objet avec la CLI
description:
  Vérifiez les valeurs par défaut SSE-S3 et SSE-KMS gérées par le service avec la CLI ZCP.
---

Utilisez la CLI ZCP v1.3.1 et une instance de stockage objet existante dans YUL ou YOW. Ce tutoriel
en trois parties crée un compartiment de test privé, vérifie SSE-S3 et SSE-KMS géré par le service,
puis nettoie les ressources créées. Les compartiments existants prennent aussi en charge le
chiffrement. Modifier les valeurs par défaut laisse les objets existants inchangés. L'interface du
portail ne propose aucun réglage de chiffrement.

## 1. Préparer les identifiants

Installez et authentifiez la [CLI](/fr/public-cloud/cli/installation/) avec votre
[profil de compte](/fr/public-cloud/cli/configuration/). Installez aussi
l'[AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) pour
vérifier les métadonnées. Exécutez ces commandes dans une session Bash privée sans enregistrement de
terminal ni sortie de débogage :

```bash
set +x
unset ZCP_DEBUG
zcp version
zcp project list
export ZCP_REGION=os-yul # Use os-yow for Ottawa.
read -r -p 'Project slug: ' ZCP_PROJECT
export ZCP_PROJECT
zcp object-storage list
read -r -p 'Existing storage slug: ' storage
zcp object-storage keys list "$storage"
```

Le jeton au porteur du compte autorise les requêtes au plan de contrôle. Une paire distincte de clé
d'accès et clé secrète S3 autorise les requêtes d'objets. Un identifiant de clé SSE-KMS sélectionne
une clé de chiffrement gérée par le service.

Avant de créer quoi que ce soit, obtenez l'identifiant de clé KMS gérée par le service approuvé pour
votre région auprès du soutien ZSoftly. Il ne s'agit pas de votre clé d'accès ni de votre clé
secrète S3, et ce tutoriel ne crée ni n'importe de clés de chiffrement. Si vous ne pouvez pas
obtenir cet identifiant, arrêtez ici sans créer de clé S3 supplémentaire ni de compartiment de test.

```bash
read -r -p 'Approved service-managed KMS key ID: ' kms_key_id
```

## 2. Créer une clé S3 supplémentaire

Chaque espace de stockage autorise au plus deux clés actives. Poursuivez uniquement si un
emplacement est libre. Ne révoquez jamais une clé applicative existante pour libérer de la place. Le
nouveau secret reste visible cinq minutes seulement.

```bash
zcp object-storage keys create "$storage"
read -r -p 'New key ID (for cleanup): ' temporary_key_id
read -r -s -p 'New S3 access key: ' ZCP_S3_ACCESS_KEY
printf '\n'
read -r -s -p 'New S3 secret key: ' ZCP_S3_SECRET_KEY
printf '\n'
export ZCP_S3_ACCESS_KEY ZCP_S3_SECRET_KEY
export AWS_ACCESS_KEY_ID="$ZCP_S3_ACCESS_KEY"
export AWS_SECRET_ACCESS_KEY="$ZCP_S3_SECRET_KEY"
export AWS_DEFAULT_REGION="$ZCP_REGION"
unset AWS_SESSION_TOKEN AWS_SECURITY_TOKEN
```

Saisissez les nouvelles valeurs sans les enregistrer dans l'historique ni dans un fichier. Gardez
cette session ouverte. La CLI vérifie les métadonnées du stockage et de la clé. L'accès S3 direct
utilise les identifiants du point de terminaison et le nom littéral du compartiment. Voir
[Clés d'accès](/fr/public-cloud/storage/object-storage/access-keys/) pour la rotation.

Passez à
[Créer le compartiment et définir le chiffrement par défaut](/fr/tutorials/encrypt-object-storage-defaults/).
