---
title: CLI et fonctionnalités avancées
sidebar_position: 4
---

:::caution

**Compatibilité API CMP v1 héritée** : `zcp-cli` (`v1.3.1`, 46 commandes) cible l'**API CMP v1
héritée** avec des jetons au porteur générés sur `https://cloud.zcp.zsoftly.ca` (**Compte** ->
**Clés API**) pour le plan de contrôle et effectue les opérations sur les compartiments et objets
contre le point de terminaison S3. Elle ne prend **pas** encore en charge les routes Core v2 `/v1/*`
ni les jetons personnels Core v2 (`zcp_pat_*`). Pour gérer les clés et identités S3 dans Core v2,
utilisez l'[API REST Core v2](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/object-storage) ou des
outils S3 directs (AWS CLI / SDK S3).

:::

Le CLI `zcp` gère les instances de stockage objet via le plan de contrôle hérité et exécute les
opérations de compartiment et d'objet contre le point de terminaison S3. Les commandes publiées
résolvent encore l'instance et valident les métadonnées des clés d'accès dans le plan de contrôle.
Les commandes de chiffrement résolvent aussi le slug du compartiment dans le plan de contrôle.

L'accès S3 direct nécessite seulement le point de terminaison régional, la clé d'accès, la clé
secrète et le nom littéral du compartiment. Il n'exige pas l'importation du compartiment dans ZCP.
Utilisez l'AWS CLI ou un SDK S3 pour ce flux. Voir
[Utilisation de l'API S3](/fr/public-cloud/storage/object-storage/s3-usage/).

Gérez le chiffrement par les API et outils en ligne de commande. L'interface du portail ne propose
aucun réglage de chiffrement.

Installez et configurez d'abord le CLI. Voir [Installation](/fr/public-cloud/cli/installation) et
[Configuration](/fr/public-cloud/cli/configuration). Le fournisseur infonuagique pour le stockage
objet est sélectionné automatiquement; vous choisissez seulement une **région** et un **projet**.

## Où chaque fonctionnalité est disponible

| Capacité                                                        | Portail | CLI `zcp` | API / SDK S3 |
| --------------------------------------------------------------- | :-----: | :-------: | :----------: |
| Créer / lister / redimensionner / supprimer une instance        |   ✅    |    ✅     |      —       |
| Gérer les clés d'accès S3                                       |   ✅    |    ✅     |      —       |
| Bascule de mise à l'échelle automatique                         |   ✅    |     —     |      —       |
| Créer / lister / supprimer un compartiment                      |   ✅    |    ✅     |      ✅      |
| Téléverser / télécharger / supprimer des objets                 |   ✅    |    ✅     |      ✅      |
| Dossiers (préfixes de clé)                                      |   ✅    |    ✅     |      ✅      |
| Rendre un compartiment public                                   |   ✅    |    ✅     |      ✅      |
| Gestion des versions : activer / suspendre / état               |   ✅    |    ✅     |      ✅      |
| **Verrou d'objet (WORM) à la création du compartiment**         |   ✅    |  prévu¹   |      ✅      |
| **Lister / télécharger / supprimer / restaurer des _versions_** |    —    |    ✅     |      ✅      |
| **URL de téléchargement pré-signée** (`object url`)             |    —    |    ✅     |      ✅      |
| **URL de téléversement pré-signée** (`object put-url`)          |    —    |    ✅     |      ✅      |
| **Copie / déplacement côté serveur**                            |    —    |    ✅     |      ✅      |
| **Stat d'objet** (HEAD : taille, type, ETag, métadonnées)       |    —    |    ✅     |      ✅      |
| **Type de contenu et métadonnées au téléversement**             |    —    |    ✅     |      ✅      |
| **Étiquettes de compartiment et d'objet**                       |    —    |    ✅     |      ✅      |
| **Chiffrement par défaut (SSE-S3 / SSE-KMS)**                   |    —    |    ✅²    |      ✅      |
| **Chiffrement avec clé fournie par le client (SSE-C)**          |    —    |     —     |      ✅      |
| **Politique de compartiment brute** (get/set/delete)            |    —    |    ✅     |      ✅      |
| **Règles de cycle de vie / d'expiration**                       |    —    |    ✅     |      ✅      |
| **Règles CORS**                                                 |    —    |    ✅     |      ✅      |
| **Nettoyage des téléversements multiparties incomplets**        |    —    |    ✅     |      ✅      |
| **Vider un compartiment / purger toutes les versions**          |    —    |    ✅     |      ✅      |

¹ Le verrou d'objet ne peut être activé qu'à la création d'un compartiment. Le portail le prend en
charge dès aujourd'hui; la prise en charge dans le CLI est prévue (voir la note en fin de page).
Vous pouvez aussi l'activer directement contre le point de terminaison S3 avec un SDK lors de la
création du compartiment.

² Les commandes de chiffrement du CLI ZCP exigent un enregistrement de compartiment dans le plan de
contrôle. Les requêtes directes AWS CLI et SDK S3 ne l'exigent pas. Voir
[Chiffrement côté serveur facultatif](#chiffrement-côté-serveur-facultatif).

Tout ce qui est marqué **CLI / API S3 seulement** est aussi accessible via n'importe quel SDK
compatible S3. Voir [Utilisation de l'API S3](/fr/public-cloud/storage/object-storage/s3-usage/)
pour des exemples par langage.

## Référence des commandes

`<storage>` est l'identifiant (slug) de l'instance de stockage objet et `<key>` la clé d'un objet.
`<bucket>` désigne le **nom** du compartiment pour toutes les commandes qui atteignent la passerelle
S3, et son slug uniquement pour `bucket delete`. Affichez les deux avec
`zcp object-storage bucket list <storage>`. La plateforme ajoute un suffixe numérique à la création,
donc aucun des deux n'est le nom que vous avez saisi. Voir
[Utilisation de l'API S3](/fr/public-cloud/storage/object-storage/s3-usage/). Ajoutez `-o json` (ou
`-o yaml`) à n'importe quelle commande pour une sortie lisible par machine, et `-y` pour ignorer les
invites de confirmation.

:::note

Les commandes de stockage objet exigent une **région** et un **projet**. Le stockage objet utilise
ses propres régions : `os-yul` / `os-yow` (et non les régions de calcul `yul-1`/`yow-1`).
Définissez-les avec `--region`/`--project`, `ZCP_REGION`/`ZCP_PROJECT`, ou une valeur par défaut du
profil (`zcp profile add`). Par exemple : `export ZCP_REGION=os-yow ZCP_PROJECT=default-9` avant les
commandes ci-dessous.

:::

### Instance

```bash
zcp object-storage list                       # lister les instances
zcp object-storage get <storage>              # détails + point de terminaison S3
zcp object-storage keys list <storage>        # métadonnées des clés d'accès
zcp object-storage keys create <storage>      # copiez le secret dans les cinq minutes
zcp object-storage keys delete <storage> <key-id> -y  # révoquez une clé active non finale
zcp object-storage resize <storage> --size 200
zcp object-storage delete <storage> -y

# Créer — choisissez une région de stockage objet (os-yul / os-yow) et un plan
zcp plan object-storage                        # lister les plans + tailles + prix
zcp object-storage create \
  --name my-store --project default \
  --region os-yow --billing-cycle hourly --plan o2100g
```

| Option (`create`)    | Description                                                                      |
| -------------------- | -------------------------------------------------------------------------------- |
| `--name`             | Nom de l'instance (requis)                                                       |
| `--region`           | Région de stockage objet : `os-yul` ou `os-yow` (requis)                         |
| `--billing-cycle`    | p. ex. `hourly`, `monthly` (requis)                                              |
| `--project`          | Identifiant de projet (ou `ZCP_PROJECT`)                                         |
| `--plan`             | Plan issu de `zcp plan object-storage` (la catégorie de stockage en est déduite) |
| `--storage-gb`       | Taille personnalisée en Go (alternative à `--plan` ; min. 60)                    |
| `--storage-category` | Remplacer la catégorie de stockage (rarement nécessaire)                         |

### Compartiment

```bash
zcp object-storage bucket list <storage>
zcp object-storage bucket get <storage> <bucket>
zcp object-storage bucket create <storage> --name my-bucket
zcp object-storage bucket empty <storage> <bucket> -y           # supprimer objets + versions
zcp object-storage bucket delete <storage> <bucket> --purge -y  # --purge purge d'abord les versions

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

# Chiffrement par défaut (l'argument compartiment est le slug du plan de contrôle)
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

Valeurs de `set-acl` : `private`, `public-read`, `public-read-write`. Le cycle de vie accepte
`--days` (versions courantes), `--noncurrent-days` (anciennes versions) et `--abort-multipart-days`
; combinez avec `--prefix` pour limiter à un préfixe de clé.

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

# Copie / déplacement côté serveur (sans aller-retour télécharger/téléverser)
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

| Option           | Commandes                    | Description                                                      |
| ---------------- | ---------------------------- | ---------------------------------------------------------------- |
| `--key`          | `put`                        | Clé de l'objet distant (par défaut le nom du fichier local)      |
| `--content-type` | `put`                        | Type de contenu (détecté depuis l'extension si omis)             |
| `--metadata k=v` | `put`                        | Métadonnées utilisateur (`x-amz-meta-*`), répétable              |
| `--dest`         | `download`                   | Fichier ou répertoire local                                      |
| `--version-id`   | `download`, `delete`, `stat` | Cibler une version d'objet précise                               |
| `--expires`      | `url`, `put-url`             | Durée de validité du lien (p. ex. `30m`, `24h` ; max `168h`/7 j) |
| `--prefix`       | `versions`                   | Limiter à un préfixe de clé                                      |

:::tip

Les URL pré-signées (`object url` / `object put-url`) vous permettent de transmettre un objet unique
à quelqu'un sans partager d'identifiants ni rendre tout le compartiment public. Le lien fonctionne
jusqu'à son expiration (max 7 jours), même sur un compartiment privé.

:::

## Chiffrement côté serveur facultatif

Le chiffrement facultatif SSE-S3 et SSE-KMS géré par le service est disponible dans YUL et YOW pour
les compartiments neufs et existants. Privilégiez les valeurs par défaut du compartiment pour les
téléversements suivants. Modifier ou retirer une valeur par défaut laisse les objets existants
inchangés.

Avec la CLI v1.3.1, définissez une valeur par défaut sur le compartiment, téléversez sans surcharge
de chiffrement, puis vérifiez les métadonnées et le téléchargement. Suivez
[Chiffrer le stockage objet avec la CLI](/fr/tutorials/encrypt-object-storage/) pour les
identifiants, commandes et le nettoyage.

Les commandes publiées de la CLI ZCP résolvent le stockage et le compartiment via le plan de
contrôle. Pour un accès S3 direct, utilisez l'AWS CLI ou un SDK S3 avec votre point de terminaison,
clé d'accès, clé secrète et nom de compartiment.

## Pas encore dans le CLI

- **Verrou d'objet (WORM)** : activez-le à la création d'un compartiment dans le portail ou
  directement contre le point de terminaison S3 avec un SDK.
- **Mise à l'échelle automatique** de l'instance : utilisez le portail.
- **Accès direct au point de terminaison** sans enregistrement dans le plan de contrôle : utilisez
  l'AWS CLI ou un SDK S3.
- **Chiffrement avec clé fournie par le client (SSE-C)** : utilisez l'AWS CLI ou un SDK S3. Voir
  [Chiffrement avec clé fournie par le client](/fr/public-cloud/storage/object-storage/s3-usage/#chiffrement-avec-clé-fournie-par-le-client-sse-c).

Tout le reste indiqué dans le tableau ci-dessus est entièrement pris en charge par `zcp`
aujourd'hui.
