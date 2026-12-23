---
title: Enregistrements CAA
description:
  Choisissez les autorités de certification qui peuvent émettre des certificats pour un domaine avec
  un jeu d’enregistrements CAA dans une zone DNS de ZCP, avec le format des valeurs.
---

Un jeu d’enregistrements `CAA` énumère les autorités de certification qui peuvent émettre des
certificats pour un nom. Une autorité de certification le vérifie avant d’émettre un certificat.
Sans enregistrement `CAA`, toute autorité peut émettre un certificat.

## Champs

| Champ          | Exemple                    | Remarques                                          |
| -------------- | -------------------------- | -------------------------------------------------- |
| Nom            | `@`                        | `@` couvre le nom de la zone et ses sous-domaines. |
| Type           | `CAA`                      |                                                    |
| TTL (secondes) | `3600`                     | De 60 à 86400.                                     |
| Valeurs        | `0 issue "ca.example.com"` | Indicateurs, étiquette et valeur entre guillemets. |

## Ajouter un jeu CAA

1. Ouvrez la zone depuis la page **Zones DNS**.
2. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
3. Entrez le **Nom**, par exemple `@`.
4. Choisissez le **Type** `CAA`.
5. Entrez le **TTL (secondes)**, ou gardez la valeur par défaut.
6. Entrez les **Valeurs**, une par ligne : les indicateurs, l’étiquette et la valeur entre
   guillemets droits, par exemple `0 issue "ca.example.com"`.
7. Sélectionnez **Enregistrer le jeu d’enregistrements**.

Le modèle d’enregistrements **Let's Encrypt certificates only** ajoute les valeurs `issue` et
`issuewild` de cette autorité. Voyez
[Modèles d’enregistrements](/fr/public-cloud/dns/records#modèles-denregistrements).

## Étiquettes

- `issue` : l’autorité peut émettre des certificats pour le nom.
- `issuewild` : l’autorité peut émettre des certificats génériques pour le nom.
- `iodef` : l’adresse où les autorités signalent une demande refusée, comme
  `mailto:security@example.ca`.

## Exemple

| Nom | Type  | TTL (secondes) | Valeurs                                                                                                |
| --- | ----- | -------------- | ------------------------------------------------------------------------------------------------------ |
| `@` | `CAA` | `3600`         | `0 issue "ca.example.com"`<br>`0 issuewild "ca.example.com"`<br>`0 iodef "mailto:security@example.ca"` |

## Vérifier

```bash
dig +short CAA example.ca
```

## Règles

- Les indicateurs sont un nombre de 0 à 255. Utilisez `0`.
- L’étiquette est `issue`, `issuewild` ou `iodef`.
- La valeur est du texte ASCII entre guillemets droits. Elle ne peut contenir ni autre guillemet ni
  barre oblique inverse.
- Avant d’ajouter des enregistrements `CAA`, énumérez chaque autorité qui émet des certificats pour
  le domaine. Sinon, le prochain renouvellement de leurs certificats échouera.

Voir aussi : [TXT](/fr/public-cloud/dns/records/txt),
[Enregistrements DNS](/fr/public-cloud/dns/records)
