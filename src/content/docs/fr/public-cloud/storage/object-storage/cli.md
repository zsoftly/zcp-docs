---
title: CLI et fonctionnalités avancées
sidebar_position: 4
---

:::caution

L’outil en ligne de commande `zcp`, le fournisseur Terraform et l’API de l’ancienne CMP fonctionnent
seulement avec l’ancienne CMP. La nouvelle console ne les prend pas en charge. Pour lire cette page
pour l’ancienne CMP, choisissez **V1 Legacy CMP** dans le menu des versions. Consultez
[API, CLI et Terraform](/fr/public-cloud/getting-started/new-console#api-cli-et-terraform).

:::

Le CLI `zcp` gère les instances de stockage d’objets par le plan de contrôle ZSoftly. Il effectue
les opérations sur les compartiments et les objets contre le point de terminaison S3. Les commandes
publiées du CLI recherchent toujours l’instance dans le plan de contrôle et valident les métadonnées
de ses clés d’accès. Les commandes de chiffrement résolvent aussi le slug du compartiment dans le
plan de contrôle.

L’accès S3 direct demande seulement le point de terminaison régional, la clé d’accès, la clé secrète
et le nom littéral du compartiment. Il n’exige pas d’importer ni d’associer un compartiment dans
ZCP. Utilisez AWS CLI ou un SDK S3 pour ce flux. Voir
[Utilisation de l’API S3](/fr/public-cloud/storage/object-storage/s3-usage/).

Gérez le chiffrement avec les API et les outils en ligne de commande. L’interface du portail n’offre
aucun réglage de chiffrement.

Installez et configurez d’abord le CLI. Voir [Installation](/fr/public-cloud/cli/installation) et
[Configuration](/fr/public-cloud/cli/configuration). Le fournisseur infonuagique du stockage
d’objets est sélectionné automatiquement. Vous choisissez seulement une **région** et un **projet**.

## Où chaque fonctionnalité est disponible

| Capacité                                                        | Portail | CLI `zcp` | API / SDK S3 |
| --------------------------------------------------------------- | :-----: | :-------: | :----------: |
| Créer / lister / redimensionner / supprimer une instance        |   ✅    |    ✅     |      —       |
| Gérer les clés d’accès S3                                       |   ✅    |    ✅     |      —       |
| Bascule de mise à l’échelle automatique                         |   ✅    |     —     |      —       |
| Créer / lister / supprimer un compartiment                      |   ✅    |    ✅     |      ✅      |
| Téléverser / télécharger / supprimer des objets                 |   ✅    |    ✅     |      ✅      |
| Dossiers (préfixes de clé)                                      |   ✅    |    ✅     |      ✅      |
| Rendre un compartiment public                                   |   ✅    |    ✅     |      ✅      |
| Gestion des versions : activer / suspendre / état               |   ✅    |    ✅     |      ✅      |
| **Verrou d’objet (WORM) à la création du compartiment**         |   ✅    |  prévu¹   |      ✅      |
| **Lister / télécharger / supprimer / restaurer des _versions_** |    —    |    ✅     |      ✅      |
| **URL de téléchargement pré-signée** (`object url`)             |    —    |    ✅     |      ✅      |
| **URL de téléversement pré-signée** (`object put-url`)          |    —    |    ✅     |      ✅      |
| **Copie / déplacement côté serveur**                            |    —    |    ✅     |      ✅      |
| **Stat d’objet** (HEAD : taille, type, ETag, métadonnées)       |    —    |    ✅     |      ✅      |
| **Type de contenu et métadonnées au téléversement**             |    —    |    ✅     |      ✅      |
| **Étiquettes de compartiment et d’objet**                       |    —    |    ✅     |      ✅      |
| **Chiffrement par défaut (SSE-S3 / SSE-KMS)**                   |    —    |    ✅²    |      ✅      |
| **Chiffrement avec clé fournie par le client (SSE-C)**          |    —    |     —     |      ✅      |
| **Politique de compartiment brute** (get/set/delete)            |    —    |    ✅     |      ✅      |
| **Règles de cycle de vie / d’expiration**                       |    —    |    ✅     |      ✅      |
| **Règles CORS**                                                 |    —    |    ✅     |      ✅      |
| **Nettoyage des téléversements multiparties incomplets**        |    —    |    ✅     |      ✅      |
| **Vider un compartiment / purger toutes les versions**          |    —    |    ✅     |      ✅      |

¹ Le verrou d’objet ne peut être activé qu’à la création d’un compartiment. Le portail le prend en
charge aujourd’hui. La prise en charge dans le CLI est prévue (voir la note en fin de page). Vous
pouvez aussi l’activer directement contre le point de terminaison S3 avec un SDK, à la création du
compartiment.

² Les commandes de chiffrement publiées du CLI ZCP exigent un enregistrement du compartiment dans le
plan de contrôle. Les requêtes directes avec AWS CLI ou un SDK S3 ne l’exigent pas. Voir
[Chiffrement côté serveur facultatif](#chiffrement-côté-serveur-facultatif).

Tout ce qui est marqué **CLI / API S3 seulement** est aussi accessible avec n’importe quel SDK
compatible S3. Voir [Utilisation de l’API S3](/fr/public-cloud/storage/object-storage/s3-usage/)
pour des exemples par langage.

## Référence des commandes

`<storage>` est le slug de l’instance de stockage d’objets et `<key>` la clé d’un objet. `<bucket>`
désigne le **nom** du compartiment pour toutes les commandes qui passent par le point de terminaison
S3, et son slug seulement pour `bucket delete` et `bucket encryption`. Affichez les deux avec
`zcp object-storage bucket list <storage>`. La plateforme ajoute un suffixe numérique à la création,
donc aucun des deux n’est le nom que vous avez saisi. Voir
[Utilisation de l’API S3](/fr/public-cloud/storage/object-storage/s3-usage/#trouver-le-nom-de-votre-compartiment).
Ajoutez `-o json` (ou `-o yaml`) à n’importe quelle commande pour une sortie lisible par machine, et
`-y` pour ignorer les invites de confirmation.

:::note

Les commandes de stockage d’objets exigent une **région** et un **projet**. Le stockage d’objets
utilise ses propres régions : `os-yul` / `os-yow` (et non les régions de calcul `yul-1`/`yow-1`).
Définissez-les avec `--region`/`--project`, `ZCP_REGION`/`ZCP_PROJECT`, ou une valeur par défaut du
profil (`zcp profile add`). Par exemple : `export ZCP_REGION=os-yow ZCP_PROJECT=default-9` avant les
commandes ci-dessous.

:::

### Instance

```bash
zcp object-storage list                       # lister les instances
zcp object-storage get <storage>              # détails + point de terminaison S3
zcp object-storage keys list <storage>        # métadonnées des clés d’accès
zcp object-storage keys create <storage>      # copiez le secret dans les cinq minutes
zcp object-storage keys delete <storage> <key-id> -y  # révoquer une clé active non finale
zcp object-storage resize <storage> --size 200
zcp object-storage delete <storage> -y

# Créer : choisissez une région de stockage d’objets (os-yul / os-yow) et un plan
zcp plan object-storage                        # lister les plans + tailles + prix
zcp object-storage create \
  --name my-store --project default \
  --region os-yow --billing-cycle hourly --plan o2100g
```

| Option (`create`)    | Description                                                                      |
| -------------------- | -------------------------------------------------------------------------------- |
| `--name`             | Nom de l’instance (requis)                                                       |
| `--region`           | Région de stockage d’objets : `os-yul` ou `os-yow` (requis)                      |
| `--billing-cycle`    | p. ex. `hourly`, `monthly` (requis)                                              |
| `--project`          | Slug du projet (ou `ZCP_PROJECT`)                                                |
| `--plan`             | Plan issu de `zcp plan object-storage` (la catégorie de stockage en est déduite) |
| `--storage-gb`       | Taille personnalisée en Go (au lieu de `--plan`; min. 60)                        |
| `--storage-category` | Remplacer la catégorie de stockage (rarement nécessaire)                         |

### Compartiment

```bash
zcp object-storage bucket list <storage>
zcp object-storage bucket get <storage> <bucket>
zcp object-storage bucket create <storage> --name my-bucket
zcp object-storage bucket empty <storage> <bucket> -y           # supprimer objets + versions
zcp object-storage bucket delete <storage> <bucket> --purge -y  # --purge vide d’abord les versions

# Public / privé (applique une politique de compartiment S3)
zcp object-storage bucket set-acl <storage> <bucket> --acl public-read
zcp object-storage bucket set-acl <storage> <bucket> --acl private

# Gestion des versions
zcp object-storage bucket versioning enable  <storage> <bucket>
zcp object-storage bucket versioning suspend <storage> <bucket>
zcp object-storage bucket versioning status  <storage> <bucket>

# Politique de compartiment S3 brute (accès fin)
zcp object-storage bucket policy get    <storage> <bucket>            # -o yaml pris en charge
zcp object-storage bucket policy set    <storage> <bucket> --file policy.json
zcp object-storage bucket policy delete <storage> <bucket>

# Étiquettes
zcp object-storage bucket tag set    <storage> <bucket> --tag env=prod --tag team=data
zcp object-storage bucket tag get    <storage> <bucket>
zcp object-storage bucket tag delete <storage> <bucket>

# Chiffrement par défaut (l’argument compartiment est le slug du plan de contrôle)
zcp object-storage bucket encryption enable  <storage> <bucket> --sse AES256
zcp object-storage bucket encryption enable  <storage> <bucket> --sse aws:kms --sse-kms-key-id <service-managed-key-id>
zcp object-storage bucket encryption status  <storage> <bucket>
zcp object-storage bucket encryption disable <storage> <bucket>

# Cycle de vie (expiration automatique)
zcp object-storage bucket lifecycle expire <storage> <bucket> --days 30 [--prefix logs/]
zcp object-storage bucket lifecycle expire <storage> <bucket> --noncurrent-days 7 --abort-multipart-days 3
zcp object-storage bucket lifecycle get    <storage> <bucket>          # -o yaml pris en charge
zcp object-storage bucket lifecycle delete <storage> <bucket>

# CORS (applications web)
zcp object-storage bucket cors set    <storage> <bucket> --origin '*' --method GET --method PUT --max-age 3600
zcp object-storage bucket cors get    <storage> <bucket>
zcp object-storage bucket cors delete <storage> <bucket>

# Téléversements multiparties incomplets (espace occupé par des téléversements échoués)
zcp object-storage bucket uploads list  <storage> <bucket>
zcp object-storage bucket uploads abort <storage> <bucket> <key>
```

Valeurs de `set-acl` : `private`, `public-read`, `public-read-write`. Le cycle de vie accepte
`--days` (versions courantes), `--noncurrent-days` (anciennes versions) et `--abort-multipart-days`.
Combinez-les avec `--prefix` pour limiter la règle à un préfixe de clé.

### Objet

```bash
zcp object-storage object list  <storage> <bucket>
zcp object-storage object stat  <storage> <bucket> <key>          # taille, type, ETag, métadonnées
zcp object-storage object put   <storage> <bucket> ./file.bin --key data/file.bin \
    --content-type application/octet-stream --metadata owner=alice
zcp object-storage object download <storage> <bucket> <key> --dest ./file.bin
zcp object-storage object delete   <storage> <bucket> <key> -y

# URL partageables (aucun identifiant requis du côté du destinataire)
zcp object-storage object url     <storage> <bucket> <key> --expires 24h   # lien de téléchargement
zcp object-storage object put-url <storage> <bucket> <key> --expires 30m   # lien de téléversement (curl -T)

# Copie / déplacement côté serveur (sans aller-retour de téléchargement et de téléversement)
zcp object-storage object copy <storage> <src-bucket> <src-key> <dst-bucket> <dst-key>
zcp object-storage object move <storage> <src-bucket> <src-key> <dst-bucket> <dst-key>

# Étiquettes
zcp object-storage object tag set <storage> <bucket> <key> --tag kind=report

# Flux de gestion des versions (requiert : bucket versioning enable)
zcp object-storage object versions <storage> <bucket> [--prefix p/]        # lister versions + marqueurs de suppression
zcp object-storage object download <storage> <bucket> <key> --version-id <id>
zcp object-storage object delete   <storage> <bucket> <key> --version-id <id>
zcp object-storage object restore  <storage> <bucket> <key>                # restaurer (retirer le dernier marqueur de suppression)
```

| Option           | Commandes                    | Description                                                     |
| ---------------- | ---------------------------- | --------------------------------------------------------------- |
| `--key`          | `put`                        | Clé de l’objet distant (par défaut le nom du fichier local)     |
| `--content-type` | `put`                        | Type de contenu (détecté depuis l’extension si omis)            |
| `--metadata k=v` | `put`                        | Métadonnées utilisateur (`x-amz-meta-*`), répétable             |
| `--dest`         | `download`                   | Fichier ou répertoire local                                     |
| `--version-id`   | `download`, `delete`, `stat` | Cibler une version d’objet précise                              |
| `--expires`      | `url`, `put-url`             | Durée de validité du lien (p. ex. `30m`, `24h`; max `168h`/7 j) |
| `--prefix`       | `versions`                   | Limiter à un préfixe de clé                                     |

:::tip

Les URL pré-signées (`object url` / `object put-url`) vous permettent de transmettre un seul objet
sans partager d’identifiants ni rendre tout le compartiment public. Le lien fonctionne jusqu’à son
expiration (7 jours au maximum), même sur un compartiment privé.

:::

## Chiffrement côté serveur facultatif

:::caution

Le chiffrement côté serveur avec SSE-S3 ou SSE-KMS n’est pas encore disponible dans la nouvelle
console. Ne définissez pas de chiffrement par défaut sur un compartiment.

:::

Dans l’ancienne CMP, le SSE-S3 facultatif et le SSE-KMS géré par le service étaient offerts pour les
compartiments nouveaux et existants. Privilégiez le chiffrement par défaut du compartiment pour les
téléversements suivants. Modifier ou retirer un chiffrement par défaut ne change pas les objets ni
les versions existants.

Avec le CLI v1.3.0, définissez un chiffrement par défaut sur le compartiment, téléversez sans
remplacer le chiffrement, puis vérifiez les métadonnées et la correspondance des téléchargements. Le
SSE-S3 et le SSE-KMS géré par le service prennent tous deux en charge ce flux. Suivez
[Chiffrer le stockage d’objets avec le CLI](/tutorials/encrypt-object-storage/) (en anglais) pour
les identifiants, les commandes et le nettoyage. Définissez `ZCP_S3_ACCESS_KEY` et
`ZCP_S3_SECRET_KEY` avec une paire de clés d’accès active pour l’instance choisie. Le jeton porteur
du compte autorise les requêtes au plan de contrôle.

Les commandes publiées du CLI ZCP résolvent toujours l’instance et le compartiment par le plan de
contrôle. Le CLI n’offre pas de mode d’accès direct au point de terminaison. Pour un accès S3
direct, utilisez AWS CLI ou un SDK S3 avec votre point de terminaison, votre clé d’accès, votre clé
secrète et le nom du compartiment. Voir
[Chiffrement côté serveur facultatif](/fr/public-cloud/storage/object-storage/s3-usage/#chiffrement-côté-serveur-facultatif)
pour des exemples avec AWS CLI et les limites des copies et des téléversements multiparties. Aucune
étape dans le portail n’est requise.

## Pas encore dans le CLI

- **Verrou d’objet (WORM)** : activez-le à la création d’un compartiment dans le portail, ou
  directement contre le point de terminaison S3 avec un SDK. La prise en charge dans le CLI est
  prévue.
- **Mise à l’échelle automatique** de l’instance : utilisez le portail.
- **Accès direct au point de terminaison** sans instance ni enregistrement de compartiment dans le
  plan de contrôle : utilisez AWS CLI ou un SDK S3.
- **Chiffrement avec clé fournie par le client (SSE-C)** : utilisez AWS CLI ou un SDK S3. Voir
  [Chiffrement avec clé fournie par le client](/fr/public-cloud/storage/object-storage/s3-usage/#chiffrement-avec-clé-fournie-par-le-client-sse-c).

Tout le reste indiqué dans le tableau ci-dessus est entièrement pris en charge par `zcp`
aujourd’hui.
