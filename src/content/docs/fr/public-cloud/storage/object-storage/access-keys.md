---
title: Clés d'accès
sidebar_position: 2
---

## Clés d'accès au stockage d’objets

Les clés d'accès S3 permettent à tout outil ou SDK compatible S3 d'accéder à vos compartiments. Les
clés appartiennent à votre compte dans une région, et chaque clé donne accès à tous les
compartiments du compte dans cette région. Seul le propriétaire du compte peut créer, remplacer ou
supprimer des clés. Les autres membres voient les identifiants des clés.

### Points de terminaison S3

| Région         | Point de terminaison                 |
| -------------- | ------------------------------------ |
| YUL (Montréal) | `https://objects.yul.zcp.zsoftly.ca` |
| YOW (Ottawa)   | `https://objects.yow.zcp.zsoftly.ca` |

Utilisez le point de terminaison de la région où se trouve le compartiment. L'onglet **Accès** d'un
compartiment affiche son **URL** complète, soit le point de terminaison suivi du nom du
compartiment.

### Créer une clé d'accès

1. Choisissez votre région dans l'en-tête de la console.
2. Dans le menu latéral, sous **Stockage**, ouvrez **Stockage objet (S3)**, puis **Clés d'accès**.
3. Cliquez sur **Créer une clé d’accès**.
4. Si la console vous demande de confirmer votre identité, cliquez sur **Se reconnecter**, utilisez
   votre second facteur, puis réessayez. La création et le remplacement d'une clé exigent un second
   facteur datant d'au plus 15 minutes.
5. Copiez la **Clé d’accès** et la **Clé secrète**, puis cliquez sur **Terminé**.

:::caution

La console affiche la clé secrète une seule fois. Vous ne pouvez plus la relire. Si vous la perdez,
remplacez la clé.

:::

Une première clé peut déjà exister après la création de votre premier compartiment. Dans la liste,
la mention **Utilisée par vos compartiments** désigne la clé qu'ils utilisent.

### Remplacer ou supprimer une clé

Un compte peut détenir un nombre limité de clés, cinq par défaut.

- **Remplacer** : cliquez sur **Remplacer** sur la ligne de la clé, puis sur **Remplacer la clé**.
  Une nouvelle clé prend sa place et l'ancienne cesse de fonctionner immédiatement. Vos
  compartiments continuent de fonctionner.
- **Supprimer** : cliquez sur **Supprimer** sur la ligne de la clé, puis sur **Supprimer la clé**.
  La clé cesse de fonctionner immédiatement. Vous ne pouvez pas supprimer la seule clé du compte.
  Remplacez-la plutôt.

Pour faire la rotation d'une clé sans interruption, créez une seconde clé, mettez à jour chaque
application qui utilise l'ancienne clé, puis supprimez l'ancienne clé.

Si une clé affiche **Remplacement incomplet. Contactez le soutien.**, communiquez avec le soutien
avant de modifier une clé.

:::caution

Le CLI `zcp` et le fournisseur Terraform cessent de fonctionner au moment du passage à la nouvelle
console. Gérez les clés dans la console.

:::

### Utiliser les identifiants avec AWS CLI

`<ACCESS_KEY_ID>` représente votre clé d’accès et `<SECRET_ACCESS_KEY>` sa clé secrète. Remplacez
ces valeurs dans les exemples ci-dessous.

Configurez un profil nommé pour votre stockage d’objets ZSoftly :

```bash
aws configure --profile zsoftly
# AWS Access Key ID: <ACCESS_KEY_ID>
# AWS Secret Access Key: <SECRET_ACCESS_KEY>
# Default region name: (leave blank)
# Default output format: json
```

Passez ensuite le point de terminaison lors de l'exécution des commandes :

```bash
# YUL (Montreal)
aws s3 ls --profile zsoftly --endpoint-url https://objects.yul.zcp.zsoftly.ca

# YOW (Ottawa)
aws s3 ls --profile zsoftly --endpoint-url https://objects.yow.zcp.zsoftly.ca
```

### Utiliser les identifiants avec des variables d'environnement

```bash
export AWS_ACCESS_KEY_ID="<ACCESS_KEY_ID>"
export AWS_SECRET_ACCESS_KEY="<SECRET_ACCESS_KEY>"

# Set the endpoint for your region
export AWS_ENDPOINT_URL="https://objects.yul.zcp.zsoftly.ca"
```

Voir aussi : [Créer un compartiment](/fr/public-cloud/storage/object-storage/create-bucket),
[Utilisation de S3](/fr/public-cloud/storage/object-storage/s3-usage/)
