---
title: Enregistrements NS
description:
  Déléguez un sous-domaine d’une zone DNS de ZCP à d’autres serveurs de noms avec un jeu
  d’enregistrements NS. Consultez aussi les règles des enregistrements NS.
---

Un jeu d’enregistrements `NS` sous le nom de la zone délègue un sous-domaine à d’autres serveurs de
noms. Ces serveurs de noms répondent ensuite pour le sous-domaine.

ZCP garde les enregistrements `NS` du nom de la zone lui-même. La console les marque **Géré par
ZSoftly**. Pour faire pointer votre domaine vers ZCP, réglez ses serveurs de noms chez le
registraire. Voyez
[Faire pointer le domaine vers la zone](/fr/public-cloud/dns/overview#faire-pointer-le-domaine-vers-la-zone).

## Champs

| Champ          | Exemple           | Remarques                                       |
| -------------- | ----------------- | ----------------------------------------------- |
| Nom            | `dev`             | Le sous-domaine. Jamais `@` ni un nom avec `*`. |
| Type           | `NS`              |                                                 |
| TTL (secondes) | `3600`            | De 60 à 86400.                                  |
| Valeurs        | `ns1.example.com` | Le nom d’hôte d’un serveur de noms par ligne.   |

## Déléguer un sous-domaine

1. Ouvrez la zone depuis la page **Zones DNS**.
2. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
3. Entrez le **Nom** du sous-domaine, par exemple `dev` pour `dev.example.ca`.
4. Choisissez le **Type** `NS`.
5. Entrez le **TTL (secondes)**, ou gardez la valeur par défaut.
6. Entrez les **Valeurs** : le nom d’hôte de chaque serveur de noms sur sa propre ligne, par exemple
   `ns1.example.com` et `ns2.example.com`.
7. Sélectionnez **Enregistrer le jeu d’enregistrements**.

## Exemple

| Nom   | Type | TTL (secondes) | Valeurs                                |
| ----- | ---- | -------------- | -------------------------------------- |
| `dev` | `NS` | `3600`         | `ns1.example.com`<br>`ns2.example.com` |

## Vérifier

```bash
dig +short NS dev.example.ca
```

## Règles

- Un jeu `NS` ne peut pas être défini sur le nom de la zone lui-même ni sur un nom générique.
- Énumérez au moins deux serveurs de noms si l’autre fournisseur en donne deux ou plus.
- Les valeurs sont des noms d’hôte, pas des adresses IP.
- Une fois un sous-domaine délégué, ses enregistrements se trouvent sur les autres serveurs de noms.
  Les enregistrements que vous ajoutez dans cette zone pour des noms sous ce sous-domaine ne sont
  pas utilisés.

Voir aussi : [Vue d’ensemble du DNS](/fr/public-cloud/dns/overview),
[Enregistrements DNS](/fr/public-cloud/dns/records)
