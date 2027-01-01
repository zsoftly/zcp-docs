---
title: Vue d’ensemble de l’architecture
description:
  Architecture axée sur l’API de la plateforme infonuagique ZSoftly (ZCP), régions canadiennes,
  domaines canoniques, stabilité des chemins /v1 et services de documentation auto-hébergés.
---

La plateforme infonuagique ZSoftly (ZCP) est une plateforme infonuagique souveraine canadienne
exploitée à Ottawa (`YOW1`) et à Montréal (`YUL1`). Chaque flux client, de la console Web aux
intégrations automatisées, s’appuie sur un contrat OpenAPI 3.1 versionné et hébergé sur
l’infrastructure exploitée par ZSoftly.

## Domaines canoniques

ZCP expose quatre noms d’hôte principaux pour les clients sous `zcp.zsoftly.ca` :

| Nom d’hôte               | Rôle                                                                           |
| ------------------------ | ------------------------------------------------------------------------------ |
| `console.zcp.zsoftly.ca` | Console Web pour les comptes, le calcul, le réseau, le stockage et le DNS      |
| `api.zcp.zsoftly.ca`     | Point de terminaison HTTPS principal (`/v1/*`) et explorateur d’API interactif |
| `docs.zcp.zsoftly.ca`    | Portail unifié, assistant Zstra et serveur MCP en lecture seule                |
| `id.zcp.zsoftly.ca`      | Fournisseur d’identité Keycloak OpenID Connect (OIDC)                          |

Les anciens alias comme `cloud.zsoftly.ca` et `cloud.zsoftly.ca/api` restent actifs pour les signets
et intégrations existants. Les nouvelles intégrations doivent utiliser les noms d’hôte canoniques
`*.zcp.zsoftly.ca`.

## Régions et résidence des données

ZCP exploite deux régions canadiennes indépendantes :

- **Ottawa (`YOW1`)** : calcul, réseautage, stockage bloc, stockage objet et services gérés.
- **Montréal (`YUL1`)** : calcul, réseautage, stockage bloc, stockage objet et services gérés.

Les services de niveau compte comme l’IAM, la facturation, l’enregistrement de domaines et le DNS
hébergé s’appliquent à l’ensemble du compte plutôt qu’à une seule région de calcul. Les ressources
régionales demeurent dans la région choisie dans l’en-tête de la console ou la requête API.
Consultez la
[disponibilité des services par région](/fr/public-cloud/getting-started/regional-service-availability/)
pour connaître l’état par région.

## Conception axée sur l’API et stabilité `/v1/*`

Le contrat de l’API client est publié en tant que spécification OpenAPI 3.1.0 sur
`https://api.zcp.zsoftly.ca/v1/openapi.json`, présenté de façon interactive dans Scalar sur
`https://api.zcp.zsoftly.ca/v1/docs?lang=fr` et indexé par service sur
[/fr/public-cloud/api/reference/](/fr/public-cloud/api/reference/).

- **Stabilité des chemins** : chaque route de l’API client reste sous `/v1/*`, indépendamment du
  numéro de version de la plateforme ZCP. ZCP Core v2.0.0 continue de servir les routes `/v1/*` sans
  rompre les clients existants.
- **Évolution additive** : de nouveaux champs facultatifs apparaissent dans les réponses `/v1` au
  fil du temps. Les clients doivent ignorer les champs inconnus.
- **Outils générés** : les trousses SDK et le serveur MCP d’API client sont générés à partir du
  contrat OpenAPI 3.1 publié afin que la documentation, les types et les points de terminaison
  restent synchronisés.
- **Frontière publique stricte** : les routes du personnel, d’administration, internes, de webhooks
  et de charges privilégiées sont exclues du contrat OpenAPI public et de tous les outils clients.

## Documentation et surfaces IA auto-hébergées

Toutes les surfaces de documentation s’exécutent sur l’infrastructure gérée par ZSoftly, sans CDN
tiers ni plateforme documentaire payante :

| Adresse                                                      | Rôle                                                       |
| ------------------------------------------------------------ | ---------------------------------------------------------- |
| `https://docs.zcp.zsoftly.ca/fr/`                            | Portail Astro Starlight en anglais et en français canadien |
| `https://docs.zcp.zsoftly.ca/fr/public-cloud/api/reference/` | Hub de référence API ZSoftly Cloud et répertoire services  |
| `https://api.zcp.zsoftly.ca/v1/docs?lang=fr`                 | Explorateur d’API interactif autonome (Scalar)             |
| `https://docs.zcp.zsoftly.ca/fr/llms.txt`                    | Index de découverte IA en français canadien                |
| `https://docs.zcp.zsoftly.ca/llms-full.txt`                  | Export Markdown complet de la documentation ZCP courante   |
| `https://docs.zcp.zsoftly.ca/mcp`                            | Serveur MCP de documentation en lecture seule (sans jeton) |
| `https://api.zcp.zsoftly.ca/v1/openapi.json`                 | Spécification OpenAPI 3.1 lisible par machine              |

**Zstra** fournit une assistance documentaire sourcée dans le portail, dans l’explorateur d’API
autonome et via le point de terminaison `/mcp` en lecture seule. L’assistance documentaire ne
demande jamais d’identifiants d’infrastructure client et reste distincte d’un serveur MCP d’API
client authentifié.

## Prochaines étapes

- [Architecture DNS et périphérie](/fr/architecture/dns-and-edge/) : DNS public faisant autorité,
  DNS scindé interne et exceptions de domaines.
- [Sécurité et authentification](/fr/architecture/security-and-auth/) : Keycloak OIDC, jetons d’API
  personnels, frontières des jetons du personnel et validation MFA.
- [Référence de l’API ZSoftly Cloud](/fr/public-cloud/api/reference/) : consulter
  l’authentification, les codes d’erreur et lancer l’explorateur d’API interactif sur
  `https://api.zcp.zsoftly.ca/v1/docs?lang=fr`.
