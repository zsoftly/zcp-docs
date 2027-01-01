---
title: Créer le compartiment et définir le chiffrement par défaut
description:
  Créez un compartiment de test privé et téléversez des objets avec les valeurs par défaut SSE-S3 et
  SSE-KMS gérées par le service.
---

Poursuivez dans la session Bash de
[Préparer les identifiants](/fr/tutorials/encrypt-object-storage/). Utilisez un nouveau compartiment
pour ce guide sans modifier la politique ni les valeurs par défaut d'un compartiment existant.

## 3. Créer un compartiment privé

```bash
requested_bucket="encryption-demo-$(date +%Y%m%d%H%M%S)"
zcp object-storage bucket create "$storage" --name "$requested_bucket"
read -r -p 'SLUG from the creation output: ' bucket_slug
read -r -p 'NAME from the creation output: ' bucket_name
zcp object-storage bucket set-acl "$storage" "$bucket_name" --acl private
zcp object-storage bucket policy get "$storage" "$bucket_name"
endpoint="https://objects.${ZCP_REGION#os-}.zcp.zsoftly.ca"
work_dir=$(mktemp -d "${TMPDIR:-/tmp}/zcp-encryption.XXXXXX")
printf 'Encryption tutorial sample\n' > "$work_dir/payload.txt"
```

La création affiche `SLUG`, `NAME`, `STATUS` et `CREATED`. Copiez exactement les valeurs retournées,
y compris tout suffixe numérique. Les commandes de chiffrement utilisent le slug, tandis que les
commandes d'objet utilisent le nom S3. La vérification de politique doit signaler l'absence de
politique de compartiment; arrêtez si une politique inattendue s'affiche.

## 4. Utiliser SSE-S3 par défaut

```bash
zcp object-storage bucket encryption enable "$storage" "$bucket_slug" --sse AES256
zcp object-storage bucket encryption status "$storage" "$bucket_slug"
zcp object-storage object put "$storage" "$bucket_name" "$work_dir/payload.txt" --key sse-s3.txt
```

Confirmez `AES256` lors de la lecture de l'état. Le téléversement hérite de cette valeur par défaut
sans option d'objet. Privilégiez les valeurs par défaut du compartiment : une option `AES256` par
objet peut échouer à la première utilisation dans YOW.

## 5. Utiliser SSE-KMS géré par le service par défaut

Cette étape utilise l'identifiant de clé approuvé saisi dans
[Préparer les identifiants](/fr/tutorials/encrypt-object-storage/#1-préparer-les-identifiants). Si
`kms_key_id` est vide ou si vous ne faites plus confiance à cette valeur, arrêtez avant le
téléversement KMS et passez à
[Supprimer uniquement les ressources du tutoriel](/fr/tutorials/encrypt-object-storage-verify-cleanup/#7-supprimer-uniquement-les-ressources-du-tutoriel)
en ignorant les commandes pour `sse-kms.txt`.

```bash
zcp object-storage bucket encryption enable "$storage" "$bucket_slug" \
  --sse aws:kms --sse-kms-key-id "$kms_key_id"
zcp object-storage bucket encryption status "$storage" "$bucket_slug"
zcp object-storage object put "$storage" "$bucket_name" "$work_dir/payload.txt" --key sse-kms.txt
```

Confirmez `aws:kms` et l'identifiant de clé approuvé. Ce changement vise uniquement les
téléversements suivants. L'objet `sse-s3.txt` conserve son chiffrement SSE-S3.

Passez à
[Vérifier les objets chiffrés et nettoyer](/fr/tutorials/encrypt-object-storage-verify-cleanup/).
