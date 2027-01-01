---
title: Architecture de sécurité et d’authentification
description:
  Frontières d’identité entre les sessions Keycloak OIDC, les jetons d’API personnels (zcp_pat_*),
  les jetons du personnel protégés par VPN (zcp_sat_*), la validation MFA et l’isolation de l’API
  publique.
---

ZCP sépare les métadonnées publiques, l’automatisation client en lecture seule, les sessions
interactives du navigateur et les opérations internes du personnel en frontières d’authentification
distinctes.

## Fournisseur d’identité

La connexion interactive repose sur **Keycloak** OpenID Connect (OIDC) à `id.zcp.zsoftly.ca`.

- Toutes les sessions interactives de la console s’authentifient auprès de Keycloak et utilisent des
  jetons au porteur OIDC à portée délimitée.
- L’authentification multifacteur (MFA) protège l’accès au compte, et les actions sensibles exigent
  une vérification renforcée effectuée dans les 15 dernières minutes.

## Frontières d’authentification

| Catégorie d’identifiant          | Préfixe / mécanisme | Portée d’accès                                                                     |
| -------------------------------- | ------------------- | ---------------------------------------------------------------------------------- |
| Points de terminaison publics    | Aucun               | Catalogue public et métadonnées sous `/v1/public/*`                                |
| Jetons d’API personnels          | `zcp_pat_*`         | Accès `GET` en lecture seule sur un compte et les routes clients autorisées        |
| Sessions OIDC interactives       | Keycloak OIDC       | Lecture et écriture dans la console selon le rôle RBAC et les politiques du compte |
| Jetons du personnel (opérateurs) | `zcp_sat_*`         | Flux internes du personnel strictement protégés par VPN, isolés des API clients    |

### Jetons d’API personnels (`zcp_pat_*`)

- Créés uniquement par une personne connectée dans **Mon profil → Jetons d’API** après validation
  d’un second facteur au cours des 15 dernières minutes.
- Liés à un seul compte avec des droits de lecture explicites (compte et activation, facturation et
  utilisation, membres et invitations, domaines, DNS et DNS inverse, certificats).
- Strictement en lecture seule (`GET` uniquement). Toute méthode d’écriture ou route non autorisée
  renvoie `403` avec le code `token_not_permitted`.
- Durée de vie maximale de 365 jours, révocables en tout temps et invalidés automatiquement si leur
  propriétaire quitte le compte ou est désactivé.
- Protection contre la force brute : 20 échecs de vérification en une minute bloquent temporairement
  l’adresse IP source.

### MFA par session et vérification renforcée

Les opérations sensibles exigent un second facteur vérifié au cours des 15 dernières minutes, même
dans une session active de la console :

- Création de jetons d’API personnels
- Suppression d’une zone DNS ou changement d’état DNSSEC
- Invitation, suspension ou retrait de membres d’organisation et modification de politiques IAM
- Modification des contacts de domaine, des serveurs de noms, du verrouillage de transfert, de la
  confidentialité WHOIS ou demande de code d’autorisation

### Isolation des jetons du personnel (`zcp_sat_*`) et zéro exposition publique

L’automatisation interne utilise des jetons du personnel à portée limitée (`zcp_sat_*`), strictement
protégés par VPN et isolés des API clients publiques.

- La documentation publique, le contrat OpenAPI 3.1 client publié
  (`https://api.zcp.zsoftly.ca/v1/openapi.json`), les SDK clients générés et les serveurs MCP
  clients excluent toutes les routes `/v1/staff/*`, `/v1/internal/*`, les webhooks et les routes de
  charges privilégiées.
- Des vérifications automatisées dans `zcp-docs` confirment qu’aucun chemin ni aucune étiquette du
  personnel, interne ou webhook n’apparaît dans la référence API client publiée.

## Frontière de confidentialité de la documentation et de Zstra

Le portail de documentation (`docs.zcp.zsoftly.ca`), son index de recherche, **Demander à Zstra** et
le serveur MCP de documentation en lecture seule (`https://docs.zcp.zsoftly.ca/mcp`) traitent
uniquement la documentation publique. Ils ne demandent et n’acceptent jamais de jeton d’API client,
de jeton de session OIDC ni d’identifiants de compte.

## Documentation connexe

- [Authentification de l’API](/fr/public-cloud/api/authentication/) : créer, envoyer et révoquer les
  jetons `zcp_pat_*`.
- [Vue d’ensemble IAM](/fr/public-cloud/iam/overview/) : comptes, rôles, politiques gérées et
  journaux d’audit.
- [Sécurité du compte](/fr/public-cloud/iam/security/) : configurer la MFA et vérifier les
  paramètres de session.
