---
title: Notes de version ZCP Core v2.0.0
description:
  Portail de documentation unifié, explorateur d’API interactif Scalar autonome, assistant IA Zxtra,
  serveur MCP de documentation en lecture seule et regroupement OpenAPI 3.1 par service.
---

**Date de publication** : janvier 2027

ZCP Core v2.0.0 unifie la documentation client et l’expérience développeur sur
`docs.zcp.zsoftly.ca`, tout en maintenant la rétrocompatibilité complète de chaque route `/v1/*`.

## Nouveautés

### Portail de documentation unifié et architecture de l’information

- `docs.zcp.zsoftly.ca` devient le portail de documentation client unique en anglais et en français
  canadien (`fr-CA`).
- La navigation principale s’organise autour de sept piliers : **Premiers pas**, **Produits**,
  **Développeurs**, **Architecture**, **Tutoriels**, **Dépannage** et **Notes de version**.
- Une nouvelle section [Architecture](/fr/architecture/overview/) décrit les domaines canoniques
  ZCP, les régions d’Ottawa (`YOW1`) et de Montréal (`YUL1`), les plans DNS
  ([PowerDNS derrière `dnsdist`, Unbound interne et exception Cloudflare](/fr/architecture/dns-and-edge/))
  ainsi que les [frontières d’authentification](/fr/architecture/security-and-auth/).
- Les pages de présentation de produits intègrent des liens directs **Ouvrir dans la console** et
  une barre d’accès rapide uniforme couvrant Console, CLI, API, Terraform, SDK et IA (Zxtra et MCP).
- Les signets existants vers `/docs/en/...` et `/docs/fr/...` redirigent directement vers les pages
  canoniques correspondantes.

### Explorateur d’API interactif Scalar autonome

- Remplacement de l’ancienne interface Swagger UI par l’**Explorateur d’API interactif** autonome
  propulsé par Scalar sur
  [`https://api.zcp.zsoftly.ca/v1/docs?lang=fr`](https://api.zcp.zsoftly.ca/v1/docs?lang=fr), relié
  au hub API sur [/fr/public-cloud/api/reference/](/fr/public-cloud/api/reference/).
- Audit des 377 opérations clients réparties sur 290 chemins `/v1/*` dans le contrat OpenAPI 3.1.0,
  avec suppression de la catégorie générique `default` au profit de 34 groupes de services.
- Le serveur API principal est normalisé sur `https://api.zcp.zsoftly.ca` et les chemins `/v1/*`
  demeurent stables indépendamment du numéro de version de ZCP Core.
- Des vérifications automatisées garantissent qu’aucune route `/v1/staff/*`, `/v1/internal/*` ni
  aucun webhook n’apparaît dans le contrat client publié.

### Assistant IA Zxtra et serveur MCP de documentation en lecture seule

- **Demander à Zxtra** est intégré dans l’en-tête, la table des matières, la page d’accueil et
  l’explorateur d’API autonome pour répondre aux questions sur la documentation et les routes en
  anglais et en français avec des citations cliquables.
- Un serveur MCP de documentation en lecture seule est offert à `https://docs.zcp.zsoftly.ca/mcp`
  sans identifiants clients.
- Les fichiers `/llms.txt`, `/fr/llms.txt` et `/llms-full.txt` excluent désormais les archives V1 et
  les journaux internes Hub afin que les outils d’IA n’indexent que la documentation ZCP courante.

### Isolation de l’archive V1

- La documentation de l’ancienne console reste accessible sous `/v1/` et `/fr/v1/` avec un bandeau
  d’archive permanent renvoyant vers la documentation V2 courante.
- Les pages d’archive V1 émettent `<meta name="robots" content="noindex, follow">` et omettent les
  liens Markdown alternatifs afin que la recherche par défaut et les réponses d’IA se concentrent
  sur la version courante.

## Notes de mise à niveau et compatibilité

- Aucun changement cassant sur les chemins `/v1/*`. Les clients existants qui appellent
  `https://api.zcp.zsoftly.ca/v1/...` continuent de fonctionner sans modification.
- Mettez à jour vos signets pointant vers `https://api.zcp.zsoftly.ca/api/docs/nimbo` ou
  `https://api.zcp.zsoftly.ca/api/docs/ceph` vers
  [https://docs.zcp.zsoftly.ca/fr/public-cloud/api/reference/](/fr/public-cloud/api/reference/).

Voir aussi : [Journal complet](/fr/changelog/),
[Référence de l’API ZSoftly Cloud](/fr/public-cloud/api/reference/).
