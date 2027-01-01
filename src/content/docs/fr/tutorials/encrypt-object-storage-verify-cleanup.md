---
title: Vérifier les objets chiffrés et nettoyer
description:
  Vérifiez les métadonnées de chiffrement et les téléchargements, puis supprimez uniquement le
  compartiment et la clé temporaire du tutoriel.
---

Poursuivez dans la même session depuis
[Définir le chiffrement par défaut](/fr/tutorials/encrypt-object-storage-defaults/).

## 6. Vérifier les métadonnées et les octets téléchargés

```bash
for object_key in sse-s3.txt sse-kms.txt; do
  aws s3api head-object --endpoint-url "$endpoint" --bucket "$bucket_name" \
    --key "$object_key" --query '[ServerSideEncryption,SSEKMSKeyId]' &&
  zcp object-storage object download "$storage" "$bucket_name" "$object_key" \
    --dest "$work_dir/$object_key" &&
  cmp "$work_dir/payload.txt" "$work_dir/$object_key" &&
  printf 'Downloaded bytes match for %s\n' "$object_key" || break
done
```

Attendez-vous à `AES256` pour le premier objet et à `aws:kms` avec l'identifiant de clé approuvé
pour le second. Chaque appel `cmp` se termine avec succès et sans sortie lorsque les octets
correspondent. Examinez tout écart de métadonnées, erreur de téléchargement ou différence avant
d'utiliser ce flux sur des données réelles.

## Limites de copie et de téléversement multipartite

Les valeurs par défaut d'un compartiment ne réécrivent pas les objets existants. Une copie en une
seule requête sans paramètres de chiffrement n'hérite pas de la valeur par défaut de la destination.
Le service refuse les copies en une requête avec en-têtes de chiffrement ou depuis une source
chiffrée. Utilisez une copie multipartite chiffrée ou téléchargez puis téléversez de nouveau.
Définissez le chiffrement dès l'amorce d'un téléversement ou d'une copie multipartite. Voir
[Utilisation de l'API S3](/fr/public-cloud/storage/object-storage/s3-usage/).

## 7. Supprimer uniquement les ressources du tutoriel

Exécutez cette section uniquement pour le compartiment et la clé créés pendant ce tutoriel.
Conservez chaque clé d'origine, chaque compartiment existant et chaque objet applicatif. N'utilisez
pas `--purge` ni une commande de vidage globale.

```bash
zcp object-storage object delete "$storage" "$bucket_name" sse-s3.txt -y
zcp object-storage object delete "$storage" "$bucket_name" sse-kms.txt -y
zcp object-storage object list "$storage" "$bucket_name"
zcp object-storage object versions "$storage" "$bucket_name"
```

Confirmez que les deux listes ne contiennent plus aucun objet, version ni marqueur de suppression,
puis supprimez le compartiment vide :

```bash
zcp object-storage bucket delete "$storage" "$bucket_slug"
zcp object-storage bucket list "$storage"
```

Poursuivez uniquement si la suppression a réussi et que le compartiment n'apparaît plus dans la
liste. Sinon, conservez la clé supplémentaire et ses identifiants dans cette session pour corriger
le problème et réessayer.

Avant de révoquer la clé supplémentaire, vérifiez son identifiant :

```bash
zcp object-storage keys list "$storage"
printf 'Key ID to revoke: %s\n' "$temporary_key_id"
```

L'identifiant doit correspondre à celui affiché à
l'[étape 2](/fr/tutorials/encrypt-object-storage/#2-créer-une-clé-s3-supplémentaire) et ne doit pas
apparaître dans la liste obtenue à l'étape 1. Arrêtez si vous ne pouvez pas vérifier les deux
conditions.

```bash
zcp object-storage keys delete "$storage" "$temporary_key_id" -y
zcp object-storage keys list "$storage"
rm -f -- "$work_dir/payload.txt" "$work_dir/sse-s3.txt" "$work_dir/sse-kms.txt"
rmdir -- "$work_dir"
unset ZCP_S3_ACCESS_KEY ZCP_S3_SECRET_KEY AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY
```

Confirmez que la clé supplémentaire est révoquée et que la clé active d'origine reste en place.
Fermez la session shell.
