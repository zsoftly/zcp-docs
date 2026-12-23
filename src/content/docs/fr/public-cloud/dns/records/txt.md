---
title: Enregistrements TXT
description:
  Publiez du texte avec un jeu d’enregistrements TXT dans une zone DNS de ZCP, pour SPF, DKIM, DMARC
  et la vérification de domaine, avec le format des valeurs et les limites.
---

Un jeu d’enregistrements `TXT` publie du texte sous un nom. Les serveurs de courriel lisent les
valeurs SPF, DKIM et DMARC dans des enregistrements `TXT`. Beaucoup de services demandent une valeur
`TXT` pour prouver qu’un domaine vous appartient.

## Champs

| Champ          | Exemple          | Remarques                                |
| -------------- | ---------------- | ---------------------------------------- |
| Nom            | `@`, `_dmarc`    | `@` est le nom de la zone lui-même.      |
| Type           | `TXT`            |                                          |
| TTL (secondes) | `3600`           | De 60 à 86400.                           |
| Valeurs        | `v=spf1 mx -all` | Le texte lui-même, une valeur par ligne. |

## Ajouter un jeu TXT

1. Ouvrez la zone depuis la page **Zones DNS**.
2. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
3. Entrez le **Nom**, par exemple `@` ou `_dmarc`.
4. Choisissez le **Type** `TXT`.
5. Entrez le **TTL (secondes)**, ou gardez la valeur par défaut.
6. Entrez les **Valeurs**, une par ligne : le texte lui-même, sans guillemets.
7. Sélectionnez **Enregistrer le jeu d’enregistrements**.

Pour SPF, DKIM et DMARC, les modèles d’enregistrements **SPF**, **DKIM key** et **DMARC** composent
la valeur pour vous. Voyez
[Modèles d’enregistrements](/fr/public-cloud/dns/records#modèles-denregistrements).

## Exemple

| Nom                    | Type  | TTL (secondes) | Valeurs                                           |
| ---------------------- | ----- | -------------- | ------------------------------------------------- |
| `@`                    | `TXT` | `3600`         | `v=spf1 mx -all`<br>`example-verification=abc123` |
| `_dmarc`               | `TXT` | `3600`         | `v=DMARC1; p=none; rua=mailto:dmarc@example.ca`   |
| `selector1._domainkey` | `TXT` | `3600`         | `v=DKIM1; k=rsa; p=MIIBIjANBgkq...`               |

## Vérifier

```bash
dig +short TXT example.ca
dig +short TXT _dmarc.example.ca
```

`dig` affiche chaque valeur entre guillemets. Les guillemets font partie du format de la réponse
DNS, pas de la valeur.

## Règles

- Écrivez la valeur sans guillemets. ZCP découpe une longue valeur en parties, comme le DNS l’exige.
- Une valeur peut contenir jusqu’à 4080 octets.
- Regroupez les valeurs d’un même nom dans un seul jeu. Pour ajouter une valeur, sélectionnez
  **Modifier** sur le jeu et ajoutez une ligne.
- Gardez une seule valeur SPF par nom. Avec deux valeurs SPF, la vérification SPF échoue sur le
  serveur destinataire.

Voir aussi : [MX](/fr/public-cloud/dns/records/mx),
[Exemples pratiques](/fr/public-cloud/dns/examples),
[Enregistrements DNS](/fr/public-cloud/dns/records)
