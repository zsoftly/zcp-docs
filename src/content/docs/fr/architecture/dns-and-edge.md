---
title: Architecture DNS et périphérie
description:
  Séparation entre le DNS public faisant autorité (PowerDNS derrière dnsdist), le DNS scindé interne
  (OPNsense Unbound) et les zones Cloudflare externes.
---

ZSoftly exploite trois plans DNS distincts ayant chacun un rôle précis. Cette séparation évite toute
confusion entre les zones hébergées des clients, les enregistrements d’infrastructure de la
plateforme et les domaines externes.

## Les trois plans DNS

| Plan DNS                                   | Logiciel / fournisseur      | Portée                                                         |
| ------------------------------------------ | --------------------------- | -------------------------------------------------------------- |
| DNS public faisant autorité (`zsoftly.ca`) | PowerDNS derrière `dnsdist` | `zsoftly.ca`, `zcp.zsoftly.ca` et toutes les zones clients ZCP |
| DNS scindé interne                         | OPNsense Unbound            | Points de terminaison privés et résolution interne par VPN     |
| Domaine externe (`zsoftly.com`)            | Cloudflare                  | Enregistrements externes explicitement configurés seulement    |

### 1. DNS public faisant autorité (PowerDNS derrière `dnsdist`)

ZSoftly exploite sa propre infrastructure DNS publique faisant autorité avec **PowerDNS** derrière
**`dnsdist`**, publiée sur `ns1.zsoftly.ca` et `ns2.zsoftly.ca`.

- Sert tous les enregistrements publics de `zsoftly.ca` et `zcp.zsoftly.ca`
  (`console.zcp.zsoftly.ca`, `api.zcp.zsoftly.ca`, `docs.zcp.zsoftly.ca`, `id.zcp.zsoftly.ca`).
- Sert chaque zone DNS client créée dans le service DNS hébergé de ZCP, y compris la signature
  DNSSEC et la génération des enregistrements DS.
- Fonctionne indépendamment de Cloudflare. Les modifications apportées aux zones clients ZCP et à
  `zsoftly.ca` sont servies directement par les serveurs de noms faisant autorité de ZSoftly.

### 2. DNS scindé interne (OPNsense Unbound)

Les services privés de la plateforme et les points de terminaison réservés aux opérateurs se
résolvent par les instances régionales **OPNsense Unbound** plutôt que par le DNS public.

- Les opérateurs connectés par VPN reçoivent des adresses privées pour les hôtes de gestion interne.
- Les noms d’hôtes internes et les services réservés au personnel n’apparaissent jamais dans les
  zones publiques faisant autorité.

### 3. Exception de domaine externe (`zsoftly.com` sur Cloudflare)

**Cloudflare** est utilisé uniquement là où il est explicitement configuré pour des domaines
externes comme `zsoftly.com`. Cloudflare n’est pas le fournisseur DNS faisant autorité pour
`zsoftly.ca`, `zcp.zsoftly.ca` ni les zones clients hébergées sur ZCP.

## Déléguer un domaine enregistré chez Cloudflare Registrar

Si un domaine client est détenu chez **Cloudflare Registrar** et que vous souhaitez héberger son DNS
sur ZCP, tenez compte d’une limite propre à ce registraire : Cloudflare Registrar n’autorise pas les
serveurs de noms tiers au sommet du domaine.

Deux options s’offrent à vous :

1. **Déléguer un sous-domaine** (par exemple `app.example.ca`) : créez la zone du sous-domaine dans
   ZCP et ajoutez des enregistrements `NS` pointant vers `ns1.zsoftly.ca` et `ns2.zsoftly.ca` dans
   Cloudflare DNS.
2. **Transférer le domaine** vers ZCP ou un autre registraire prenant en charge les serveurs de noms
   personnalisés au sommet, puis déléguez le sommet à `ns1.zsoftly.ca` et `ns2.zsoftly.ca`.

## Documentation connexe

- [Vue d’ensemble du DNS](/fr/public-cloud/dns/overview/) : créer des zones, prouver la propriété et
  activer DNSSEC.
- [Domaines](/fr/public-cloud/dns/domains/) : enregistrer, transférer et connecter des domaines.
- [Vue d’ensemble de l’architecture](/fr/architecture/overview/) : domaines canoniques et régions.
