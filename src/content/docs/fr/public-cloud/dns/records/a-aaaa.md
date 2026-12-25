---
title: Enregistrements A et AAAA
description:
  Faites pointer un nom vers une adresse IPv4 avec un jeu d’enregistrements A, ou vers une adresse
  IPv6 avec un jeu d’enregistrements AAAA, dans une zone DNS de ZCP.
---

Un jeu d’enregistrements `A` fait pointer un nom vers une ou plusieurs adresses **IPv4**. Un jeu
d’enregistrements `AAAA` fait pointer un nom vers une ou plusieurs adresses **IPv6**.

## Champs

| Champ          | Exemple                          | Remarques                                   |
| -------------- | -------------------------------- | ------------------------------------------- |
| Nom            | `@` ou `www`                     | `@` est le nom de la zone lui-même.         |
| Type           | `A` ou `AAAA`                    |                                             |
| TTL (secondes) | `3600`                           | De 60 à 86400.                              |
| Valeurs        | `203.0.113.10` ou `2001:db8::10` | Une adresse par ligne, jusqu’à 100 par jeu. |

## Ajouter un jeu A ou AAAA

1. Ouvrez la zone depuis la page **Zones DNS**.
2. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
3. Entrez le **Nom**, par exemple `www`.
4. Choisissez le **Type** : `A` pour IPv4 ou `AAAA` pour IPv6.
5. Entrez le **TTL (secondes)**, ou gardez la valeur par défaut.
6. Entrez les **Valeurs** : une adresse par ligne, par exemple `203.0.113.10`.
7. Sélectionnez **Enregistrer le jeu d’enregistrements**.

Pour faire pointer le nom de la zone et `www` vers un même serveur en une étape, utilisez le modèle
d’enregistrements **Website**. Il ajoute un jeu `A`, un jeu `AAAA` facultatif et un `CNAME` qui fait
de `www` un alias du nom de la zone. Voyez
[Modèles d’enregistrements](/fr/public-cloud/dns/records#modèles-denregistrements).

## Exemple

| Nom    | Type   | TTL (secondes) | Valeurs                          |
| ------ | ------ | -------------- | -------------------------------- |
| `@`    | `A`    | `3600`         | `203.0.113.10`                   |
| `www`  | `A`    | `3600`         | `203.0.113.10`<br>`203.0.113.11` |
| `ipv6` | `AAAA` | `3600`         | `2001:db8::10`                   |

## Vérifier

```bash
dig +short A www.example.ca
dig +short AAAA ipv6.example.ca
```

## Règles

- Une valeur `A` est une adresse IPv4. Une valeur `AAAA` est une adresse IPv6.
- Regroupez les adresses d’un même nom dans un seul jeu. Pour ajouter une adresse, sélectionnez
  **Modifier** sur le jeu et ajoutez une ligne. Voyez
  [Plusieurs valeurs par nom et par type](/fr/public-cloud/dns/records#plusieurs-valeurs-par-nom-et-par-type).
- Publiez un jeu `A` et un jeu `AAAA` sous le même nom pour servir les clients IPv4 et IPv6.
- Faites pointer le nom de la zone lui-même vers une adresse avec `A` ou `AAAA`. Un `CNAME` n’y est
  pas permis.

Voir aussi : [CNAME](/fr/public-cloud/dns/records/cname),
[Exemples pratiques](/fr/public-cloud/dns/examples),
[Enregistrements DNS](/fr/public-cloud/dns/records)
