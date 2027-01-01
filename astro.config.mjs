// @ts-check
import process from 'node:process';
import { defineConfig, passthroughImageService } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightVersions from 'starlight-versions';
import rehypeMermaid from 'rehype-mermaid';
import aiReadableContent from './src/integrations/ai-readable-content.mjs';
import remarkExplicitHeadingIds from './src/plugins/remark-explicit-heading-ids.mjs';
import remarkMermaid from './src/plugins/remark-mermaid.mjs';
import { tutorialCatalog, tutorialCategories } from './src/data/tutorials.ts';

/** @type {Record<string, string>} */
const frSidebarLabels = {
  Changelog: 'Journal des modifications',
  'All Releases': 'Toutes les versions',
  'ZCP Core v2.0.0': 'ZCP Core v2.0.0',
  'Q3 2026 Platform Update': 'Mise à jour de la plateforme T3 2026',
  Architecture: 'Architecture',
  'DNS & Edge': 'DNS et périphérie',
  'Security & Auth': 'Sécurité et authentification',
  Community: 'Communauté',
  'Join the ZCP Community': 'Rejoindre la communauté ZCP',
  Tutorials: 'Tutoriels',
  Installation: 'Installation',
  Quickstart: 'Démarrage rapide',
  Configuration: 'Configuration',
  Reference: 'Référence',
  'Interactive API Explorer': "Explorateur d'API interactif",
  Authentication: 'Authentification',
  'Terraform & OpenTofu': 'Terraform et OpenTofu',
  'SDKs & MCP': 'SDK et MCP',
  'Native Service Access': 'Accès natif aux services',
  'Getting Started': 'Premiers pas',
  Introduction: 'Introduction',
  'Move to the New Console': 'Passer à la nouvelle console',
  'Account Signup': 'Création de compte',
  Containers: 'Conteneurs',
  'Container Apps & Jobs': 'Applications et tâches de conteneurs',
  'Container Registry': 'Registre de conteneurs',
  Account: 'Compte',
  'Resource Tags': 'Étiquettes de ressources',
  'Activity & Quotas': 'Activité et quotas',
  Security: 'Sécurité',
  'TLS Certificates': 'Certificats TLS',
  'Key Management (KMS)': 'Gestion des clés (KMS)',
  'Secrets Manager': 'Gestionnaire de secrets',
  'Parameter Store': 'Magasin de paramètres',
  'Publisher Guide': 'Guide des éditeurs',
  'Cost Management': 'Gestion des coûts',
  'Profile Setup': 'Configuration du profil',
  'Product Names': 'Noms de produits',
  Regions: 'Régions',
  'Regional Service Availability': 'Disponibilité des services par région',
  Projects: 'Projets',
  Overview: "Vue d'ensemble",
  Users: 'Utilisateurs',
  'Roles & Permissions': 'Rôles et autorisations',
  'Account Security': 'Sécurité du compte',
  Compute: 'Calcul',
  'Operating System Images': 'Images des systèmes d’exploitation',
  'Create Instance': 'Créer une instance',
  'Instance Overview': "Vue d'ensemble de l'instance",
  'Plan Names': 'Noms des plans',
  'Templates and ISOs': 'Modèles et ISO',
  'Instance Types': "Types d'instances",
  'Connect via SSH': 'Connexion par SSH',
  'Connect via RDP': 'Connexion par RDP',
  'Console Access': 'Accès console',
  'Power Management': "Gestion de l'alimentation",
  'Activity Logs': "Journaux d'activité",
  'Instance Settings': "Paramètres de l'instance",
  Debian: 'Debian',
  'Block Storage': 'Stockage bloc',
  'Resize Plan': 'Redimensionner le plan',
  'Change OS': 'Changer le système',
  Firewall: 'Pare-feu',
  Networks: 'Réseaux',
  'Port Forwarding': 'Redirection de ports',
  'Startup Scripts': 'Scripts de démarrage',
  'SSH Keys': 'Clés SSH',
  'Load Balancer': 'Répartiteur de charge',
  'Affinity Groups': "Groupes d'affinité",
  'Auto Scaling': "Mise à l'échelle automatique",
  'VM Snapshots': 'Instantanés de VM',
  Backups: 'Sauvegardes',
  Networking: 'Réseautage',
  'Public Network': 'Réseau public',
  Create: 'Créer',
  'Public IPs': 'IP publiques',
  'Egress Rules': 'Règles de sortie',
  'SMTP Port 25': 'Port SMTP 25',
  VPC: 'VPC',
  'Create VPC': 'Créer un VPC',
  'Add Subnet': 'Ajouter un sous-réseau',
  'Network ACLs': 'ACL réseau',
  'VPN Gateway': 'Passerelle VPN',
  'VPN Users': 'Utilisateurs VPN',
  Storage: 'Stockage',
  'Create Volume': 'Créer un volume',
  'Storage Types and Resilience': 'Types de stockage et résilience',
  'Volume Snapshots': 'Instantanés de volume',
  'Object Storage': 'Stockage objet',
  'Create Bucket': 'Créer un compartiment',
  'Access Keys': "Clés d'accès",
  'S3 API Usage': "Utilisation de l'API S3",
  'CLI & Advanced Features': 'CLI et fonctionnalités avancées',
  'Managed Databases': 'Bases de données gérées',
  'Create a Database': 'Créer une base de données',
  'Connect to a Database': 'Se connecter à une base de données',
  'Network Access': 'Accès réseau',
  'Plan and Storage': 'Forfait et stockage',
  'Back Up and Restore': 'Sauvegarder et restaurer',
  'Monitor and Manage': 'Surveiller et gérer',
  'Delete a Database': 'Supprimer une base de données',
  Kubernetes: 'Kubernetes',
  'Create Cluster': 'Créer un cluster',
  'Cluster Overview': "Vue d'ensemble du cluster",
  'kubectl Access': 'Accès kubectl',
  'Dashboard Access': 'Accès au tableau de bord',
  DNS: 'DNS',
  Domains: 'Domaines',
  Records: 'Enregistrements',
  'A and AAAA': 'A et AAAA',
  Examples: 'Exemples',
  Marketplace: 'Marketplace',
  Store: 'Boutique',
  Databases: 'Bases de données',
  'Web Stacks': 'Piles Web',
  'Monitoring & Automation': 'Surveillance et automatisation',
  'Developer Tools': 'Outils de développement',
  'DevOps & Source Control': 'DevOps et contrôle de source',
  'Networking & VPN': 'Réseautage et VPN',
  'Control Panels': 'Panneaux de contrôle',
  'Security & Identity': 'Sécurité et identité',
  'E-commerce': 'Commerce électronique',
  'AI & Agents': 'IA et agents',
  'Business Apps': "Applications d'affaires",
  'Desktop Environments': 'Environnements de bureau',
  'Private Cloud': 'Nuage privé',
  'Platform Components': 'Composants de plateforme',
  'After Deployment': 'Après le déploiement',
  'Accessing CloudStack': 'Accéder à CloudStack',
  'VPN Access': 'Accès VPN',
  'Zone Setup': 'Configuration des zones',
  'Apache CloudStack': 'Apache CloudStack',
  OpenStack: 'OpenStack',
  'Ceph Storage': 'Stockage Ceph',
  'VPN Connectivity': 'Connectivité VPN',
  'Identity & SSO': 'Identité et SSO',
  Support: 'Soutien',
  'Cloud Storage': 'Stockage infonuagique',
  'Provisioning a Cluster': 'Provisionner un cluster',
  'Accessing Your Cluster': 'Accéder à votre cluster',
  'Object Storage (S3)': 'Stockage objet (S3)',
  'Block Storage (RBD)': 'Stockage bloc (RBD)',
  'File Storage (CephFS)': 'Stockage fichier (CephFS)',
  'Replication & DR': 'Réplication et reprise après sinistre',
  'Performance & Tiering': 'Performance et hiérarchisation',
  'Ceph Versions': 'Versions de Ceph',
  Billing: 'Facturation',
  Troubleshooting: 'Dépannage',
  'Detach/Delete Blocked by Snapshot': 'Détachement/suppression bloqués par un instantané',
  // BEGIN GENERATED software-fr-labels (scripts/sync-software-guides.mjs). Do not edit by hand.
  Admins: 'Administrateurs',
  Agents: 'Agents',
  'Release Notes': 'Notes de version',
  Software: 'Logiciels',
  // END GENERATED software-fr-labels
};

/**
 * @param {any[]} items
 * @returns {any[]}
 */
function translateSidebar(items) {
  return items.map((item) => {
    if (typeof item === 'string' || !('label' in item)) return item;

    const translation = frSidebarLabels[item.label];
    const translated = translation
      ? { ...item, translations: { 'fr-CA': translation, ...(item.translations ?? {}) } }
      : { ...item };

    if ('items' in translated && Array.isArray(translated.items)) {
      translated.items = translateSidebar(translated.items);
    }

    return translated;
  });
}

export default defineConfig({
  // Baked into the sitemap, every canonical link and every hreflang alternate. A
  // build that picks up the wrong value still renders correctly but points every
  // crawler at another host. prd (production) builds leave PUBLIC_SITE_URL unset
  // and fall back to the canonical host below; dev and stg set it to their own.
  // Never default it to anything else. .github/scripts/verify-sitemap.sh checks
  // the built output against the host the build was meant for.
  site: process.env.PUBLIC_SITE_URL ?? 'https://docs.zcp.zsoftly.ca',
  // OS image pages moved from /compute/ to /operating-systems/; keep old URLs alive.
  // Console /docs/en/* and /docs/fr/* routes redirect to their canonical Starlight pages.
  redirects: {
    // Legacy OS, compute, Kubernetes, V1 root, and developer routes
    '/public-cloud/compute/windows-11': '/public-cloud/operating-systems/windows-11/',
    '/public-cloud/compute/windows-server': '/public-cloud/operating-systems/windows-server/',
    '/fr/public-cloud/compute/windows-11': '/fr/public-cloud/operating-systems/windows-11/',
    '/fr/public-cloud/compute/windows-server': '/fr/public-cloud/operating-systems/windows-server/',
    '/public-cloud/compute/vms': '/public-cloud/compute/',
    '/fr/public-cloud/compute/vms': '/fr/public-cloud/compute/',
    '/public-cloud/kubernetes/dashboard-access': '/v1/public-cloud/kubernetes/dashboard-access/',
    '/fr/public-cloud/kubernetes/dashboard-access':
      '/fr/v1/public-cloud/kubernetes/dashboard-access/',
    '/v1': '/v1/public-cloud/getting-started/introduction/',
    '/fr/v1': '/fr/v1/public-cloud/getting-started/introduction/',
    '/developers': '/public-cloud/api/reference/',
    '/developers/api': '/public-cloud/api/reference/',
    '/developers/cli': '/public-cloud/cli/installation/',
    '/developers/sdk': '/public-cloud/api/sdks-and-mcp/',
    '/developers/mcp': '/public-cloud/api/sdks-and-mcp/',
    '/developers/terraform': '/public-cloud/api/terraform-opentofu/',
    '/fr/developers': '/fr/public-cloud/api/reference/',
    '/fr/developers/api': '/fr/public-cloud/api/reference/',
    '/fr/developers/cli': '/fr/public-cloud/cli/installation/',
    '/fr/developers/sdk': '/fr/public-cloud/api/sdks-and-mcp/',
    '/fr/developers/mcp': '/fr/public-cloud/api/sdks-and-mcp/',
    '/fr/developers/terraform': '/fr/public-cloud/api/terraform-opentofu/',

    // Consolidated Console /docs/* roots
    '/docs': '/',
    '/docs/en': '/',
    '/docs/fr': '/fr/',

    // English console docs
    '/docs/en/start/getting-started': '/public-cloud/getting-started/quickstart/',
    '/docs/en/start/agents': '/public-cloud/api/sdks-and-mcp/',
    '/docs/en/start/getting-help': '/public-cloud/support/',
    '/docs/en/support': '/public-cloud/support/',
    '/docs/en/compute/instances': '/public-cloud/compute/',
    '/docs/en/compute/images': '/public-cloud/operating-systems/',
    '/docs/en/containers/kubernetes': '/public-cloud/kubernetes/',
    '/docs/en/containers/container-apps': '/public-cloud/containers/',
    '/docs/en/containers/container-jobs': '/public-cloud/containers/',
    '/docs/en/containers/registry': '/public-cloud/registry/',
    '/docs/en/databases/managed-databases': '/public-cloud/databases/',
    '/docs/en/storage/storage': '/public-cloud/storage/',
    '/docs/en/storage/object-storage': '/public-cloud/storage/object-storage/create-bucket/',
    '/docs/en/networking/networking': '/public-cloud/networking/',
    '/docs/en/domains/domains': '/public-cloud/dns/domains/',
    '/docs/en/domains/dns': '/public-cloud/dns/overview/',
    '/docs/en/dns/dns': '/public-cloud/dns/overview/',
    '/docs/en/backup/backups': '/public-cloud/backups-snapshots/backups/',
    '/docs/en/security/ssh-keys': '/public-cloud/compute/settings/ssh-keys/',
    '/docs/en/security/certificates': '/public-cloud/security/certificates/',
    '/docs/en/security/kms': '/public-cloud/security/kms/',
    '/docs/en/security/secrets': '/public-cloud/security/secrets/',
    '/docs/en/security/parameters': '/public-cloud/security/parameters/',
    '/docs/en/billing/cost-management': '/public-cloud/billing/cost-management/',
    '/docs/en/account/billing-and-usage': '/public-cloud/billing/',
    '/docs/en/account/account-lifecycle': '/public-cloud/getting-started/account-signup/',
    '/docs/en/account/authentication-policy': '/public-cloud/iam/security/',
    '/docs/en/account/activity-and-limits': '/public-cloud/account/activity-and-limits/',
    '/docs/en/account/team': '/public-cloud/iam/overview/',
    '/docs/en/account/tags': '/public-cloud/account/tags/',

    // French console docs
    '/docs/fr/start/getting-started': '/fr/public-cloud/getting-started/quickstart/',
    '/docs/fr/start/agents': '/fr/public-cloud/api/sdks-and-mcp/',
    '/docs/fr/start/getting-help': '/fr/public-cloud/support/',
    '/docs/fr/support': '/fr/public-cloud/support/',
    '/docs/fr/compute/instances': '/fr/public-cloud/compute/',
    '/docs/fr/compute/images': '/fr/public-cloud/operating-systems/',
    '/docs/fr/containers/kubernetes': '/fr/public-cloud/kubernetes/',
    '/docs/fr/containers/container-apps': '/fr/public-cloud/containers/',
    '/docs/fr/containers/container-jobs': '/fr/public-cloud/containers/',
    '/docs/fr/containers/registry': '/fr/public-cloud/registry/',
    '/docs/fr/databases/managed-databases': '/fr/public-cloud/databases/',
    '/docs/fr/storage/storage': '/fr/public-cloud/storage/',
    '/docs/fr/storage/object-storage': '/fr/public-cloud/storage/object-storage/create-bucket/',
    '/docs/fr/networking/networking': '/fr/public-cloud/networking/',
    '/docs/fr/domains/domains': '/fr/public-cloud/dns/domains/',
    '/docs/fr/domains/dns': '/fr/public-cloud/dns/overview/',
    '/docs/fr/dns/dns': '/fr/public-cloud/dns/overview/',
    '/docs/fr/backup/backups': '/fr/public-cloud/backups-snapshots/backups/',
    '/docs/fr/security/ssh-keys': '/fr/public-cloud/compute/settings/ssh-keys/',
    '/docs/fr/security/certificates': '/fr/public-cloud/security/certificates/',
    '/docs/fr/security/kms': '/fr/public-cloud/security/kms/',
    '/docs/fr/security/secrets': '/fr/public-cloud/security/secrets/',
    '/docs/fr/security/parameters': '/fr/public-cloud/security/parameters/',
    '/docs/fr/billing/cost-management': '/fr/public-cloud/billing/cost-management/',
    '/docs/fr/account/billing-and-usage': '/fr/public-cloud/billing/',
    '/docs/fr/account/account-lifecycle': '/fr/public-cloud/getting-started/account-signup/',
    '/docs/fr/account/authentication-policy': '/fr/public-cloud/iam/security/',
    '/docs/fr/account/activity-and-limits': '/fr/public-cloud/account/activity-and-limits/',
    '/docs/fr/account/team': '/fr/public-cloud/iam/overview/',
    '/docs/fr/account/tags': '/fr/public-cloud/account/tags/',

    // Legacy pre-category flat console doc routes (EN)
    '/docs/instances': '/public-cloud/compute/',
    '/docs/images': '/public-cloud/operating-systems/',
    '/docs/kubernetes': '/public-cloud/kubernetes/',
    '/docs/container-apps': '/public-cloud/containers/',
    '/docs/container-jobs': '/public-cloud/containers/',
    '/docs/registry': '/public-cloud/registry/',
    '/docs/managed-databases': '/public-cloud/databases/',
    '/docs/storage': '/public-cloud/storage/',
    '/docs/object-storage': '/public-cloud/storage/object-storage/create-bucket/',
    '/docs/networking': '/public-cloud/networking/',
    '/docs/domains': '/public-cloud/dns/domains/',
    '/docs/dns': '/public-cloud/dns/overview/',
    '/docs/backups': '/public-cloud/backups-snapshots/backups/',
    '/docs/ssh-keys': '/public-cloud/compute/settings/ssh-keys/',
    '/docs/certificates': '/public-cloud/security/certificates/',
    '/docs/kms': '/public-cloud/security/kms/',
    '/docs/secrets': '/public-cloud/security/secrets/',
    '/docs/parameters': '/public-cloud/security/parameters/',
    '/docs/billing-and-usage': '/public-cloud/billing/',
    '/docs/cost-management': '/public-cloud/billing/cost-management/',
    '/docs/team': '/public-cloud/iam/overview/',
    '/docs/tags': '/public-cloud/account/tags/',
    '/docs/activity-and-limits': '/public-cloud/account/activity-and-limits/',
    '/docs/getting-started': '/public-cloud/getting-started/quickstart/',
    '/docs/agents': '/public-cloud/api/sdks-and-mcp/',
    '/docs/support': '/public-cloud/support/',

    // Legacy pre-category flat console doc routes (FR)
    '/docs/fr/instances': '/fr/public-cloud/compute/',
    '/docs/fr/images': '/fr/public-cloud/operating-systems/',
    '/docs/fr/kubernetes': '/fr/public-cloud/kubernetes/',
    '/docs/fr/container-apps': '/fr/public-cloud/containers/',
    '/docs/fr/container-jobs': '/fr/public-cloud/containers/',
    '/docs/fr/registry': '/fr/public-cloud/registry/',
    '/docs/fr/managed-databases': '/fr/public-cloud/databases/',
    '/docs/fr/storage': '/fr/public-cloud/storage/',
    '/docs/fr/object-storage': '/fr/public-cloud/storage/object-storage/create-bucket/',
    '/docs/fr/networking': '/fr/public-cloud/networking/',
    '/docs/fr/domains': '/fr/public-cloud/dns/domains/',
    '/docs/fr/dns': '/fr/public-cloud/dns/overview/',
    '/docs/fr/backups': '/fr/public-cloud/backups-snapshots/backups/',
    '/docs/fr/ssh-keys': '/fr/public-cloud/compute/settings/ssh-keys/',
    '/docs/fr/certificates': '/fr/public-cloud/security/certificates/',
    '/docs/fr/kms': '/fr/public-cloud/security/kms/',
    '/docs/fr/secrets': '/fr/public-cloud/security/secrets/',
    '/docs/fr/parameters': '/fr/public-cloud/security/parameters/',
    '/docs/fr/billing-and-usage': '/fr/public-cloud/billing/',
    '/docs/fr/cost-management': '/fr/public-cloud/billing/cost-management/',
    '/docs/fr/team': '/fr/public-cloud/iam/overview/',
    '/docs/fr/tags': '/fr/public-cloud/account/tags/',
    '/docs/fr/activity-and-limits': '/fr/public-cloud/account/activity-and-limits/',
    '/docs/fr/getting-started': '/fr/public-cloud/getting-started/quickstart/',
    '/docs/fr/agents': '/fr/public-cloud/api/sdks-and-mcp/',

    // Directory routes without index.md (EN)
    '/public-cloud': '/public-cloud/getting-started/introduction/',
    '/public-cloud/getting-started': '/public-cloud/getting-started/introduction/',
    '/public-cloud/api': '/public-cloud/api/reference/',
    '/public-cloud/cli': '/public-cloud/cli/installation/',
    '/public-cloud/dns': '/public-cloud/dns/overview/',
    '/public-cloud/iam': '/public-cloud/iam/overview/',
    '/public-cloud/security': '/public-cloud/security/certificates/',
    '/public-cloud/account': '/public-cloud/account/tags/',
    '/public-cloud/backups-snapshots': '/public-cloud/backups-snapshots/backups/',
    '/public-cloud/compute/settings': '/public-cloud/compute/settings/block-storage/',
    '/public-cloud/networking/public-network': '/public-cloud/networking/public-network/overview/',
    '/public-cloud/networking/vpc': '/public-cloud/networking/vpc/create-vpc/',
    '/public-cloud/storage/block-storage': '/public-cloud/storage/block-storage/create-volume/',
    '/public-cloud/storage/object-storage': '/public-cloud/storage/object-storage/create-bucket/',
    '/architecture': '/architecture/overview/',
    '/private-cloud': '/private-cloud/overview/',
    '/private-cloud/getting-started': '/private-cloud/getting-started/after-deployment/',
    '/private-cloud/reference': '/private-cloud/reference/apache-cloudstack/',
    '/cloud-storage': '/cloud-storage/overview/',
    '/cloud-storage/getting-started': '/cloud-storage/getting-started/provisioning/',
    '/cloud-storage/reference': '/cloud-storage/reference/object-storage/',

    // Directory routes without index.md (FR)
    '/fr/public-cloud': '/fr/public-cloud/getting-started/introduction/',
    '/fr/public-cloud/getting-started': '/fr/public-cloud/getting-started/introduction/',
    '/fr/public-cloud/api': '/fr/public-cloud/api/reference/',
    '/fr/public-cloud/cli': '/fr/public-cloud/cli/installation/',
    '/fr/public-cloud/dns': '/fr/public-cloud/dns/overview/',
    '/fr/public-cloud/iam': '/fr/public-cloud/iam/overview/',
    '/fr/public-cloud/security': '/fr/public-cloud/security/certificates/',
    '/fr/public-cloud/account': '/fr/public-cloud/account/tags/',
    '/fr/public-cloud/backups-snapshots': '/fr/public-cloud/backups-snapshots/backups/',
    '/fr/public-cloud/compute/settings': '/fr/public-cloud/compute/settings/block-storage/',
    '/fr/public-cloud/networking/public-network':
      '/fr/public-cloud/networking/public-network/overview/',
    '/fr/public-cloud/networking/vpc': '/fr/public-cloud/networking/vpc/create-vpc/',
    '/fr/public-cloud/storage/block-storage':
      '/fr/public-cloud/storage/block-storage/create-volume/',
    '/fr/public-cloud/storage/object-storage':
      '/fr/public-cloud/storage/object-storage/create-bucket/',
    '/fr/architecture': '/fr/architecture/overview/',
    '/fr/private-cloud': '/fr/private-cloud/overview/',
    '/fr/private-cloud/getting-started': '/fr/private-cloud/getting-started/after-deployment/',
    '/fr/private-cloud/reference': '/fr/private-cloud/reference/apache-cloudstack/',
    '/fr/cloud-storage': '/fr/cloud-storage/overview/',
    '/fr/cloud-storage/getting-started': '/fr/cloud-storage/getting-started/provisioning/',
    '/fr/cloud-storage/reference': '/fr/cloud-storage/reference/object-storage/',
  },
  // Screenshots in src/assets are already optimized .webp exported at display
  // size, so skip Sharp's build-time re-encoding — it produced near-identical
  // files (one output was larger than its source) and required a native libvips
  // binary the Dokploy build host's CPU can't run (no x86-64-v2). Passthrough
  // still content-hashes filenames and infers width/height (via image-size, not
  // Sharp), so caching and layout-shift prevention are unaffected. Mermaid's
  // Chromium-rendered SVGs don't go through this path either.
  image: { service: passthroughImageService() },
  // Build-time Mermaid. remarkMermaid rewrites mermaid code fences to
  // <pre class="mermaid"> so Expressive Code ignores them; rehype-mermaid then
  // renders static inline SVG via Playwright/Chromium — no client JS, no CSP
  // change. Diagrams are single-theme (build-time SVG can't follow the toggle).
  markdown: {
    processor: unified({
      remarkPlugins: [remarkExplicitHeadingIds, remarkMermaid],
      rehypePlugins: [
        [rehypeMermaid, { strategy: 'inline-svg', mermaidConfig: { theme: 'neutral' } }],
      ],
    }),
  },
  integrations: [
    aiReadableContent(),
    starlight({
      title: {
        en: 'ZCP Docs',
        fr: 'Documentation ZCP',
      },
      locales: {
        root: { label: 'English', lang: 'en' },
        fr: { label: 'Français', lang: 'fr-CA' },
      },
      // Fails the build on broken internal links (404s, bad anchors).
      // errorOnRelativeLinks: false — our content uses relative links (./page,
      // ../section) which resolve correctly; we only want to catch real breakage.
      // V1 keeps the legacy CMP docs unchanged at /v1/ (and /fr/v1/); the current docs at the
      // unprefixed URLs describe the new CMP, so existing links keep resolving.
      plugins: [
        starlightVersions({
          current: { label: 'Latest stable (V2)' },
          // Pages that are the same for both CMPs stay unversioned.
          exclude: ['', 'fr/'].flatMap((locale) =>
            [
              'index.mdx',
              'sitemap.mdx',
              'architecture/**',
              'changelog/**',
              'community/**',
              'private-cloud/**',
              'cloud-storage/**',
              'software/**',
            ].map((pattern) => `${locale}${pattern}`)
          ),
          versions: [{ slug: 'v1', label: 'V1 Legacy Archive' }],
        }),
        starlightLinksValidator({ errorOnRelativeLinks: false }),
      ],
      logo: {
        light: './public/zcp-wordmark-color.svg',
        dark: './public/zcp-wordmark-reversed-alt.svg',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      lastUpdated: true,
      // Use the site-level 404 page so missing docs links keep the same
      // branded recovery experience as the marketing site.
      disable404Route: true,
      // Expressive Code is configured via ec.config.mjs in the project root.
      // astro-expressive-code auto-discovers that file via loadEcConfigFile()
      // in its astro:config:setup hook — no expressiveCode key is needed here.
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/zsoftly/zcp-docs',
        },
      ],
      customCss: ['./src/styles/tokens.css', './src/styles/custom.css'],
      components: {
        Head: './src/overrides/Head.astro',
        Header: './src/overrides/Header.astro',
        Hero: './src/overrides/Hero.astro',
        ThemeSelect: './src/overrides/ThemeSelect.astro',
        SocialIcons: './src/overrides/SocialIcons.astro',
        Sidebar: './src/overrides/Sidebar.astro',
        Footer: './src/overrides/Footer.astro',
        MobileMenuFooter: './src/overrides/MobileMenuFooter.astro',
        TableOfContents: './src/overrides/TableOfContents.astro',
        PageFrame: './src/overrides/PageFrame.astro',
        Search: './src/overrides/Search.astro',
      },
      sidebar: translateSidebar([
        // ── Release Notes ──────────────────────────────────────
        {
          label: 'Release Notes',
          collapsed: true,
          items: [
            { label: 'All Releases', slug: 'changelog' },
            { label: 'ZCP Core v2.0.0', slug: 'changelog/zcp-core-v2-0-0' },
            { label: 'Q3 2026 Platform Update', slug: 'changelog/q3-2026-platform-update' },
          ],
        },

        // ── Architecture ───────────────────────────────────────
        {
          label: 'Architecture',
          collapsed: false,
          items: [
            { label: 'Overview', slug: 'architecture/overview' },
            { label: 'DNS & Edge', slug: 'architecture/dns-and-edge' },
            { label: 'Security & Auth', slug: 'architecture/security-and-auth' },
          ],
        },

        // ── Community ──────────────────────────────────────────
        {
          label: 'Community',
          collapsed: false,
          items: [{ label: 'Join the ZCP Community', slug: 'community' }],
        },

        // ── Tutorials ──────────────────────────────────────────
        // Grouped by category from src/data/tutorials.ts, the same list the overview page uses.
        {
          label: 'Tutorials',
          collapsed: false,
          items: [
            { label: 'Overview', slug: 'tutorials' },
            ...tutorialCategories.map((category) => ({
              label: category.label.en,
              translations: { 'fr-CA': category.label.fr },
              collapsed: true,
              items: tutorialCatalog
                .filter((tutorial) => tutorial.category === category.id)
                .map((tutorial) => ({
                  label: tutorial.sidebarLabel.en,
                  translations: { 'fr-CA': tutorial.sidebarLabel.fr },
                  slug: `tutorials/${tutorial.slug}`,
                })),
            })),
          ],
        },

        // ── CLI ────────────────────────────────────────────────
        {
          label: 'CLI',
          collapsed: true,
          items: [
            { label: 'Installation', slug: 'public-cloud/cli/installation' },
            { label: 'Quickstart', slug: 'public-cloud/cli/quickstart' },
            { label: 'Configuration', slug: 'public-cloud/cli/configuration' },
            { label: 'Reference', slug: 'public-cloud/cli/reference' },
          ],
        },

        // ── API ────────────────────────────────────────────────
        {
          label: 'API',
          collapsed: true,
          items: [
            { label: 'Authentication', slug: 'public-cloud/api/authentication' },
            { label: 'Quickstart', slug: 'public-cloud/api/quickstart' },
            { label: 'SDKs & MCP', slug: 'public-cloud/api/sdks-and-mcp' },
            { label: 'Native Service Access', slug: 'public-cloud/api/native-access' },
            { label: 'Terraform & OpenTofu', slug: 'public-cloud/api/terraform-opentofu' },
            { label: 'Reference', slug: 'public-cloud/api/reference' },
            {
              label: 'Interactive API Explorer',
              link: 'https://api.zcp.zsoftly.ca/v1/docs',
            },
          ],
        },

        // ── ZCP — Public Cloud ─────────────────────────────────
        {
          label: 'ZCP',
          collapsed: false,
          items: [
            {
              label: 'Getting Started',
              collapsed: false,
              items: [
                { label: 'Introduction', slug: 'public-cloud/getting-started/introduction' },
                {
                  label: 'Move to the New Console',
                  slug: 'public-cloud/getting-started/new-console',
                },
                { label: 'Account Signup', slug: 'public-cloud/getting-started/account-signup' },
                { label: 'Profile Setup', slug: 'public-cloud/getting-started/profile-setup' },
                { label: 'Regions', slug: 'public-cloud/getting-started/regions' },
                {
                  label: 'Regional Service Availability',
                  slug: 'public-cloud/getting-started/regional-service-availability',
                },
                { label: 'Product Names', slug: 'public-cloud/getting-started/product-names' },
                { label: 'Quickstart', slug: 'public-cloud/getting-started/quickstart' },
              ],
            },
            { label: 'Projects', slug: 'public-cloud/projects' },
            {
              label: 'Account',
              collapsed: true,
              items: [
                { label: 'Resource Tags', slug: 'public-cloud/account/tags' },
                { label: 'Activity & Quotas', slug: 'public-cloud/account/activity-and-limits' },
              ],
            },
            {
              label: 'IAM',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'public-cloud/iam/overview' },
                { label: 'Users', slug: 'public-cloud/iam/users' },
                { label: 'Roles & Permissions', slug: 'public-cloud/iam/roles' },
                { label: 'Account Security', slug: 'public-cloud/iam/security' },
              ],
            },
            {
              label: 'Security',
              collapsed: true,
              items: [
                { label: 'TLS Certificates', slug: 'public-cloud/security/certificates' },
                { label: 'Key Management (KMS)', slug: 'public-cloud/security/kms' },
                { label: 'Secrets Manager', slug: 'public-cloud/security/secrets' },
                { label: 'Parameter Store', slug: 'public-cloud/security/parameters' },
              ],
            },
            {
              label: 'Compute',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'public-cloud/compute' },
                { label: 'Create Instance', slug: 'public-cloud/compute/create-instance' },
                { label: 'Instance Overview', slug: 'public-cloud/compute/instance-overview' },
                {
                  label: 'Templates and ISOs',
                  slug: 'public-cloud/compute/templates-and-isos',
                },
                { label: 'Plan Names', slug: 'public-cloud/compute/plan-names' },
                { label: 'Instance Types', slug: 'public-cloud/compute/instance-types' },
                { label: 'Connect via SSH', slug: 'public-cloud/compute/connect-ssh' },
                { label: 'Connect via RDP', slug: 'public-cloud/compute/connect-rdp' },
                { label: 'Console Access', slug: 'public-cloud/compute/console-access' },
                { label: 'Power Management', slug: 'public-cloud/compute/power-management' },
                { label: 'Activity Logs', slug: 'public-cloud/compute/activity-logs' },
                {
                  label: 'Instance Settings',
                  collapsed: true,
                  items: [
                    { label: 'Block Storage', slug: 'public-cloud/compute/settings/block-storage' },
                    { label: 'Resize Plan', slug: 'public-cloud/compute/settings/resize-plan' },
                    { label: 'Change OS', slug: 'public-cloud/compute/settings/change-os' },
                    { label: 'Firewall', slug: 'public-cloud/compute/settings/firewall' },
                    { label: 'Networks', slug: 'public-cloud/compute/settings/networks' },
                    {
                      label: 'Port Forwarding',
                      slug: 'public-cloud/compute/settings/port-forwarding',
                    },
                    {
                      label: 'Startup Scripts',
                      slug: 'public-cloud/compute/settings/startup-scripts',
                    },
                    { label: 'SSH Keys', slug: 'public-cloud/compute/settings/ssh-keys' },
                  ],
                },
                { label: 'Load Balancer', slug: 'public-cloud/load-balancer' },
                { label: 'Affinity Groups', slug: 'public-cloud/affinity-groups' },
                { label: 'Auto Scaling', slug: 'public-cloud/auto-scaling' },
                { label: 'VM Snapshots', slug: 'public-cloud/backups-snapshots/vm-snapshots' },
                { label: 'Backups', slug: 'public-cloud/backups-snapshots/backups' },
              ],
            },
            {
              label: 'Operating System Images',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'public-cloud/operating-systems' },
                { label: 'Ubuntu', slug: 'public-cloud/operating-systems/ubuntu' },
                { label: 'Debian', slug: 'public-cloud/operating-systems/debian' },
                { label: 'Rocky Linux', slug: 'public-cloud/operating-systems/rocky-linux' },
                { label: 'AlmaLinux', slug: 'public-cloud/operating-systems/alma-linux' },
                { label: 'Oracle Linux', slug: 'public-cloud/operating-systems/oracle-linux' },
                { label: 'Windows 11 Pro', slug: 'public-cloud/operating-systems/windows-11' },
                { label: 'Windows Server', slug: 'public-cloud/operating-systems/windows-server' },
              ],
            },
            {
              label: 'Networking',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'public-cloud/networking' },
                {
                  label: 'Public Network',
                  collapsed: true,
                  items: [
                    { label: 'Create', slug: 'public-cloud/networking/public-network/create' },
                    { label: 'Overview', slug: 'public-cloud/networking/public-network/overview' },
                    {
                      label: 'Public IPs',
                      slug: 'public-cloud/networking/public-network/public-ips',
                    },
                    {
                      label: 'Egress Rules',
                      slug: 'public-cloud/networking/public-network/egress-rules',
                    },
                    {
                      label: 'SMTP Port 25',
                      slug: 'public-cloud/networking/public-network/smtp-port-25',
                    },
                  ],
                },
                {
                  label: 'VPC',
                  collapsed: true,
                  items: [
                    { label: 'Create VPC', slug: 'public-cloud/networking/vpc/create-vpc' },
                    { label: 'Add Subnet', slug: 'public-cloud/networking/vpc/add-subnet' },
                    { label: 'Network ACLs', slug: 'public-cloud/networking/vpc/network-acls' },
                    { label: 'Public IPs', slug: 'public-cloud/networking/vpc/public-ips' },
                    { label: 'VPN Gateway', slug: 'public-cloud/networking/vpc/site-vpn' },
                    { label: 'VPN Users', slug: 'public-cloud/networking/vpc/vpn-users' },
                  ],
                },
              ],
            },
            {
              label: 'Storage',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'public-cloud/storage' },
                {
                  label: 'Block Storage',
                  collapsed: true,
                  items: [
                    {
                      label: 'Create Volume',
                      slug: 'public-cloud/storage/block-storage/create-volume',
                    },
                    {
                      label: 'Storage Types and Resilience',
                      slug: 'public-cloud/storage/block-storage/storage-types',
                    },
                    {
                      label: 'Volume Snapshots',
                      slug: 'public-cloud/storage/block-storage/snapshots',
                    },
                  ],
                },
                {
                  label: 'Object Storage',
                  collapsed: true,
                  items: [
                    {
                      label: 'Create Bucket',
                      slug: 'public-cloud/storage/object-storage/create-bucket',
                    },
                    {
                      label: 'Access Keys',
                      slug: 'public-cloud/storage/object-storage/access-keys',
                    },
                    { label: 'S3 API Usage', slug: 'public-cloud/storage/object-storage/s3-usage' },
                    {
                      label: 'CLI & Advanced Features',
                      slug: 'public-cloud/storage/object-storage/cli',
                    },
                  ],
                },
              ],
            },
            {
              label: 'Managed Databases',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'public-cloud/databases' },
                { label: 'Create a Database', slug: 'public-cloud/databases/create-database' },
                { label: 'Connect to a Database', slug: 'public-cloud/databases/connect' },
                { label: 'Network Access', slug: 'public-cloud/databases/network-access' },
                { label: 'Plan and Storage', slug: 'public-cloud/databases/scale' },
                { label: 'Back Up and Restore', slug: 'public-cloud/databases/backups-restore' },
                { label: 'Monitor and Manage', slug: 'public-cloud/databases/manage' },
                { label: 'Delete a Database', slug: 'public-cloud/databases/delete-database' },
              ],
            },
            {
              label: 'Kubernetes',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'public-cloud/kubernetes' },
                { label: 'Create Cluster', slug: 'public-cloud/kubernetes/create-cluster' },
                { label: 'Cluster Overview', slug: 'public-cloud/kubernetes/cluster-overview' },
                { label: 'kubectl Access', slug: 'public-cloud/kubernetes/kubectl-access' },
              ],
            },
            {
              label: 'Containers',
              collapsed: true,
              items: [
                { label: 'Container Apps & Jobs', slug: 'public-cloud/containers' },
                { label: 'Container Registry', slug: 'public-cloud/registry' },
              ],
            },
            {
              label: 'DNS',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'public-cloud/dns/overview' },
                { label: 'Domains', slug: 'public-cloud/dns/domains' },
                {
                  label: 'Records',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/dns/records' },
                    { label: 'A and AAAA', slug: 'public-cloud/dns/records/a-aaaa' },
                    { label: 'CNAME', slug: 'public-cloud/dns/records/cname' },
                    { label: 'MX', slug: 'public-cloud/dns/records/mx' },
                    { label: 'TXT', slug: 'public-cloud/dns/records/txt' },
                    { label: 'CAA', slug: 'public-cloud/dns/records/caa' },
                    { label: 'NS', slug: 'public-cloud/dns/records/ns' },
                  ],
                },
                { label: 'CLI', slug: 'public-cloud/dns/cli' },
                { label: 'API', slug: 'public-cloud/dns/api' },
                { label: 'Examples', slug: 'public-cloud/dns/examples' },
                { label: 'Troubleshooting', slug: 'public-cloud/dns/troubleshooting' },
              ],
            },
            {
              label: 'Marketplace',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'public-cloud/marketplace' },
                { label: 'Publisher Guide', slug: 'public-cloud/marketplace/publisher' },
                {
                  label: 'Databases',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/databases' },
                    { label: 'MongoDB 8.0', slug: 'public-cloud/marketplace/mongodb' },
                    { label: 'MariaDB 11.8', slug: 'public-cloud/marketplace/mariadb' },
                    { label: 'MySQL', slug: 'public-cloud/marketplace/mysql' },
                    { label: 'PostgreSQL', slug: 'public-cloud/marketplace/postgresql' },
                    { label: 'Valkey 9.1', slug: 'public-cloud/marketplace/valkey' },
                    { label: 'Elasticsearch 9', slug: 'public-cloud/marketplace/elasticsearch' },
                    { label: 'InfluxDB 2', slug: 'public-cloud/marketplace/influxdb' },
                    { label: 'Supabase', slug: 'public-cloud/marketplace/supabase' },
                    { label: 'Qdrant', slug: 'public-cloud/marketplace/qdrant' },
                    { label: 'NocoDB', slug: 'public-cloud/marketplace/nocodb' },
                    { label: 'SeaweedFS', slug: 'public-cloud/marketplace/seaweedfs' },
                    { label: 'Neo4j', slug: 'public-cloud/marketplace/neo4j' },
                    { label: 'ClickHouse', slug: 'public-cloud/marketplace/clickhouse' },
                  ],
                },
                {
                  label: 'Web Stacks',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/web-stacks' },
                    { label: 'WordPress', slug: 'public-cloud/marketplace/wordpress' },
                    { label: 'LAMP Stack', slug: 'public-cloud/marketplace/lamp' },
                    { label: 'LEMP Stack', slug: 'public-cloud/marketplace/lemp' },
                    {
                      label: 'Nginx Proxy Manager',
                      slug: 'public-cloud/marketplace/nginx-proxy-manager',
                    },
                    { label: 'Nginx', slug: 'public-cloud/marketplace/nginx' },
                    { label: 'HAProxy', slug: 'public-cloud/marketplace/haproxy' },
                    { label: 'Apache Tomcat', slug: 'public-cloud/marketplace/apache-tomcat' },
                    { label: 'Drupal', slug: 'public-cloud/marketplace/drupal' },
                    { label: 'Ghost', slug: 'public-cloud/marketplace/ghost' },
                    { label: 'Wiki.js', slug: 'public-cloud/marketplace/wikijs' },
                  ],
                },
                {
                  label: 'Monitoring & Automation',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/monitoring-automation' },
                    { label: 'Grafana', slug: 'public-cloud/marketplace/grafana' },
                    { label: 'n8n', slug: 'public-cloud/marketplace/n8n' },
                    { label: 'Prometheus', slug: 'public-cloud/marketplace/prometheus' },
                    { label: 'Zabbix', slug: 'public-cloud/marketplace/zabbix' },
                    { label: 'Uptime Kuma', slug: 'public-cloud/marketplace/uptime-kuma' },
                    { label: 'Beszel', slug: 'public-cloud/marketplace/beszel' },
                    { label: 'Gatus', slug: 'public-cloud/marketplace/gatus' },
                  ],
                },
                {
                  label: 'Developer Tools',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/developer-tools' },
                    { label: 'Docker', slug: 'public-cloud/marketplace/docker' },
                    { label: 'Node.js 24', slug: 'public-cloud/marketplace/nodejs' },
                    { label: 'OpenClaw', slug: 'public-cloud/marketplace/openclaw' },
                    { label: 'Portainer', slug: 'public-cloud/marketplace/portainer' },
                    { label: 'Coolify', slug: 'public-cloud/marketplace/coolify' },
                    { label: 'Rancher', slug: 'public-cloud/marketplace/rancher' },
                    { label: 'K3s', slug: 'public-cloud/marketplace/k3s' },
                    { label: 'RabbitMQ', slug: 'public-cloud/marketplace/rabbitmq' },
                    { label: 'Apache Kafka', slug: 'public-cloud/marketplace/apache-kafka' },
                    { label: 'Directus', slug: 'public-cloud/marketplace/directus' },
                  ],
                },
                {
                  label: 'DevOps & Source Control',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/devops-source-control' },
                    { label: 'GitLab CE 19.1', slug: 'public-cloud/marketplace/gitlab' },
                    { label: 'Jenkins', slug: 'public-cloud/marketplace/jenkins' },
                    { label: 'Forgejo', slug: 'public-cloud/marketplace/forgejo' },
                    { label: 'Nexus', slug: 'public-cloud/marketplace/nexus' },
                    { label: 'Artifactory', slug: 'public-cloud/marketplace/artifactory' },
                    { label: 'Harbor', slug: 'public-cloud/marketplace/harbor' },
                    { label: 'Gitea', slug: 'public-cloud/marketplace/gitea' },
                  ],
                },
                {
                  label: 'Networking & VPN',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/networking-vpn' },
                    { label: 'Tailscale', slug: 'public-cloud/marketplace/tailscale' },
                    { label: 'NetBird', slug: 'public-cloud/marketplace/netbird' },
                    { label: 'Headplane', slug: 'public-cloud/marketplace/headplane' },
                    { label: 'OPNsense', slug: 'public-cloud/marketplace/opnsense' },
                    {
                      label: 'Technitium DNS Server',
                      slug: 'public-cloud/marketplace/technitium-dns-server',
                    },
                    { label: 'WG-Easy', slug: 'public-cloud/marketplace/wg-easy' },
                  ],
                },
                {
                  label: 'Control Panels',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/control-panels' },
                    { label: 'cPanel', slug: 'public-cloud/marketplace/cpanel' },
                    { label: 'Pterodactyl', slug: 'public-cloud/marketplace/pterodactyl' },
                    { label: 'Pelican Panel', slug: 'public-cloud/marketplace/pelican-panel' },
                  ],
                },
                {
                  label: 'Security & Identity',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/security-identity' },
                    { label: 'Authentik', slug: 'public-cloud/marketplace/authentik' },
                    { label: 'Keycloak', slug: 'public-cloud/marketplace/keycloak' },
                    { label: 'OpenBao', slug: 'public-cloud/marketplace/openbao' },
                    { label: 'Vaultwarden', slug: 'public-cloud/marketplace/vaultwarden' },
                  ],
                },
                {
                  label: 'E-commerce',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/e-commerce' },
                    { label: 'Bagisto', slug: 'public-cloud/marketplace/bagisto' },
                    { label: 'Medusa', slug: 'public-cloud/marketplace/medusa' },
                  ],
                },
                {
                  label: 'AI & Agents',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/ai-agents' },
                    {
                      label: 'Agent Orchestrator',
                      slug: 'public-cloud/marketplace/agent-orchestrator',
                    },
                    { label: 'Dify', slug: 'public-cloud/marketplace/dify' },
                    { label: 'Herdr', slug: 'public-cloud/marketplace/herdr' },
                    { label: 'HermesAgent', slug: 'public-cloud/marketplace/hermesagent' },
                    { label: 'Ollama', slug: 'public-cloud/marketplace/ollama' },
                    {
                      label: 'OpenHands Agent Canvas',
                      slug: 'public-cloud/marketplace/openhands',
                    },
                    { label: 'Orca', slug: 'public-cloud/marketplace/orca' },
                    { label: 'Paperclip', slug: 'public-cloud/marketplace/paperclip' },
                  ],
                },
                {
                  label: 'Business Apps',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/business-apps' },
                    { label: 'ERPNext', slug: 'public-cloud/marketplace/erpnext' },
                    { label: 'IceWarp', slug: 'public-cloud/marketplace/icewarp' },
                    { label: 'Mattermost', slug: 'public-cloud/marketplace/mattermost' },
                    { label: 'Zammad', slug: 'public-cloud/marketplace/zammad' },
                  ],
                },
                {
                  label: 'Desktop Environments',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'public-cloud/marketplace/desktop-environments' },
                    {
                      label: 'Ubuntu GNOME Desktop',
                      slug: 'public-cloud/marketplace/ubuntu-gnome-desktop',
                    },
                    {
                      label: 'Ubuntu KDE Desktop',
                      slug: 'public-cloud/marketplace/ubuntu-kde-desktop',
                    },
                  ],
                },
              ],
            },
            { label: 'Store', slug: 'public-cloud/store' },
          ],
        },

        // ── ZPCP — Private Cloud ───────────────────────────────
        {
          label: 'ZPCP',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'private-cloud/overview' },
            { label: 'Platform Components', slug: 'private-cloud/platform-components' },
            {
              label: 'Getting Started',
              collapsed: true,
              items: [
                {
                  label: 'After Deployment',
                  slug: 'private-cloud/getting-started/after-deployment',
                },
                {
                  label: 'Accessing CloudStack',
                  slug: 'private-cloud/getting-started/accessing-cloudstack',
                },
                { label: 'VPN Access', slug: 'private-cloud/getting-started/vpn-access' },
                { label: 'Zone Setup', slug: 'private-cloud/getting-started/zone-setup' },
              ],
            },
            {
              label: 'Reference',
              collapsed: true,
              items: [
                { label: 'Apache CloudStack', slug: 'private-cloud/reference/apache-cloudstack' },
                { label: 'OpenStack', slug: 'private-cloud/reference/openstack' },
                { label: 'Ceph Storage', slug: 'private-cloud/reference/ceph-storage' },
                { label: 'VPN Connectivity', slug: 'private-cloud/reference/vpn-connectivity' },
                { label: 'Identity & SSO', slug: 'private-cloud/reference/identity-sso' },
              ],
            },
            { label: 'Support', slug: 'private-cloud/reference/support' },
          ],
        },

        // ── ZCS — Cloud Storage ────────────────────────────────
        {
          label: 'ZCS',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'cloud-storage/overview' },
            {
              label: 'Getting Started',
              collapsed: true,
              items: [
                {
                  label: 'Provisioning a Cluster',
                  slug: 'cloud-storage/getting-started/provisioning',
                },
                {
                  label: 'Accessing Your Cluster',
                  slug: 'cloud-storage/getting-started/accessing-your-cluster',
                },
              ],
            },
            {
              label: 'Reference',
              collapsed: true,
              items: [
                { label: 'Object Storage (S3)', slug: 'cloud-storage/reference/object-storage' },
                { label: 'Block Storage (RBD)', slug: 'cloud-storage/reference/block-storage' },
                { label: 'File Storage (CephFS)', slug: 'cloud-storage/reference/file-storage' },
                { label: 'Replication & DR', slug: 'cloud-storage/reference/replication-dr' },
                {
                  label: 'Performance & Tiering',
                  slug: 'cloud-storage/reference/performance-tiering',
                },
                { label: 'Ceph Versions', slug: 'cloud-storage/reference/ceph-versions' },
              ],
            },
          ],
        },

        // ── Software ───────────────────────────────────────────
        // Product guides synced from their source repositories. See docs/software-guides.md.
        // BEGIN GENERATED software-sidebar (scripts/sync-software-guides.mjs). Do not edit by hand.
        {
          label: 'Software',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'software' },
            {
              label: 'NorthStar',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'software/northstar' },
                {
                  label: 'Users',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/northstar/users' },
                    {
                      label: 'Create an Issue',
                      slug: 'software/northstar/users/create-an-issue',
                      translations: { 'fr-CA': 'Créer un ticket' },
                    },
                    {
                      label: 'Projects and Boards',
                      slug: 'software/northstar/users/projects-and-boards',
                      translations: { 'fr-CA': 'Projets et tableaux' },
                    },
                    {
                      label: 'Project Overview',
                      slug: 'software/northstar/users/project-overview',
                      translations: { 'fr-CA': 'Vue d’ensemble du projet' },
                    },
                    {
                      label: 'Project Templates',
                      slug: 'software/northstar/users/project-templates',
                      translations: { 'fr-CA': 'Modèles de projet' },
                    },
                    {
                      label: 'Daily Standup and Scrum of Scrums',
                      slug: 'software/northstar/users/coordination',
                      translations: { 'fr-CA': 'Mêlée quotidienne et mêlée des mêlées' },
                    },
                    {
                      label: 'Views and Filters',
                      slug: 'software/northstar/users/views-and-filters',
                      translations: { 'fr-CA': 'Vues et filtres' },
                    },
                    {
                      label: 'Work on an Issue',
                      slug: 'software/northstar/users/work-on-an-issue',
                      translations: { 'fr-CA': 'Travailler sur un ticket' },
                    },
                    {
                      label: 'Backlog and Sprints',
                      slug: 'software/northstar/users/backlog-and-sprints',
                      translations: { 'fr-CA': 'Carnet de travail et sprints' },
                    },
                    {
                      label: 'Teams, Release Trains and Program Increments',
                      slug: 'software/northstar/users/teams-trains-and-pis',
                      translations: {
                        'fr-CA': 'Équipes, trains de livraison et incréments de programme',
                      },
                    },
                    {
                      label: 'Roadmap and Epics',
                      slug: 'software/northstar/users/roadmap-and-epics',
                      translations: { 'fr-CA': 'Feuille de route et épopées' },
                    },
                    {
                      label: 'Releases',
                      slug: 'software/northstar/users/releases',
                      translations: { 'fr-CA': 'Versions' },
                    },
                    {
                      label: 'Recurring Tasks',
                      slug: 'software/northstar/users/recurring-tasks',
                      translations: { 'fr-CA': 'Tâches récurrentes' },
                    },
                    {
                      label: 'My Work and To Do',
                      slug: 'software/northstar/users/my-work-and-to-do',
                      translations: { 'fr-CA': 'Mon travail et ma liste de tâches' },
                    },
                    {
                      label: 'Dashboards and Reports',
                      slug: 'software/northstar/users/dashboards-and-reports',
                      translations: { 'fr-CA': 'Tableaux de bord et rapports' },
                    },
                    {
                      label: 'Retrospectives',
                      slug: 'software/northstar/users/retrospectives',
                      translations: { 'fr-CA': 'Rétrospectives' },
                    },
                    {
                      label: 'OKRs, Portfolio, Risks, Meetings, Documents and Timesheets',
                      slug: 'software/northstar/users/leadership',
                      translations: {
                        'fr-CA':
                          'Objectifs, portefeuille, risques, réunions, documents et feuilles de temps',
                      },
                    },
                    {
                      label: 'Notifications',
                      slug: 'software/northstar/users/notifications',
                      translations: { 'fr-CA': 'Notifications' },
                    },
                    {
                      label: 'Roles and Permissions',
                      slug: 'software/northstar/users/roles-and-permissions',
                      translations: { 'fr-CA': 'Rôles et autorisations' },
                    },
                  ],
                },
                {
                  label: 'Admins',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/northstar/admins' },
                    {
                      label: 'Board Roles',
                      slug: 'software/northstar/admins/board-roles',
                      translations: { 'fr-CA': 'Rôles des tableaux' },
                    },
                    {
                      label: 'Project Settings',
                      slug: 'software/northstar/admins/project-settings',
                      translations: { 'fr-CA': 'Paramètres de projet' },
                    },
                    {
                      label: 'Work Types',
                      slug: 'software/northstar/admins/work-types',
                      translations: { 'fr-CA': 'Types de travail' },
                    },
                    {
                      label: 'Release Settings',
                      slug: 'software/northstar/admins/release-settings',
                      translations: { 'fr-CA': 'Paramètres de livraison' },
                    },
                    {
                      label: 'GitHub Sync',
                      slug: 'software/northstar/admins/github-sync',
                      translations: { 'fr-CA': 'Synchronisation avec GitHub' },
                    },
                    {
                      label: 'Audit Log',
                      slug: 'software/northstar/admins/audit-log',
                      translations: { 'fr-CA': 'Journal d’audit' },
                    },
                    {
                      label: 'Configure Zxtra',
                      slug: 'software/northstar/admins/zxtra',
                      translations: { 'fr-CA': 'Configurer Zxtra' },
                    },
                  ],
                },
              ],
            },
            {
              label: 'NorthStar ITSM',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'software/northstar-itsm' },
                {
                  label: 'Users',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/northstar-itsm/users' },
                    {
                      label: 'Raise a Request',
                      slug: 'software/northstar-itsm/users/raise-a-request',
                    },
                    {
                      label: 'Track Your Requests',
                      slug: 'software/northstar-itsm/users/track-your-requests',
                    },
                  ],
                },
                {
                  label: 'Agents',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/northstar-itsm/agents' },
                    {
                      label: 'Work the Queue',
                      slug: 'software/northstar-itsm/agents/work-the-queue',
                    },
                    {
                      label: 'Work a Ticket',
                      slug: 'software/northstar-itsm/agents/work-a-ticket',
                    },
                    {
                      label: 'Service Requests and Response Times',
                      slug: 'software/northstar-itsm/agents/service-requests-and-slas',
                    },
                    {
                      label: 'Approve Requests',
                      slug: 'software/northstar-itsm/agents/approve-requests',
                    },
                    {
                      label: 'Change Management',
                      collapsed: true,
                      items: [
                        { label: 'Overview', slug: 'software/northstar-itsm/agents/change' },
                        {
                          label: 'Change Risk and Approval',
                          slug: 'software/northstar-itsm/agents/change/risk-and-approval',
                        },
                        {
                          label: 'Change Calendar',
                          slug: 'software/northstar-itsm/agents/change/change-calendar',
                        },
                      ],
                    },
                    {
                      label: 'Channels',
                      collapsed: true,
                      items: [
                        { label: 'Overview', slug: 'software/northstar-itsm/agents/channels' },
                        {
                          label: 'Requests by Email',
                          slug: 'software/northstar-itsm/agents/channels/requests-by-email',
                        },
                      ],
                    },
                    {
                      label: 'Incident Management',
                      collapsed: true,
                      items: [
                        { label: 'Overview', slug: 'software/northstar-itsm/agents/incident' },
                        {
                          label: 'Severity',
                          slug: 'software/northstar-itsm/agents/incident/severity',
                        },
                        {
                          label: 'Major Incidents and Post-Incident Reviews',
                          slug: 'software/northstar-itsm/agents/incident/major-incidents-and-reviews',
                        },
                        {
                          label: 'Problems',
                          slug: 'software/northstar-itsm/agents/incident/problems',
                        },
                      ],
                    },
                    {
                      label: 'Knowledge Base',
                      collapsed: true,
                      items: [
                        { label: 'Overview', slug: 'software/northstar-itsm/agents/knowledge' },
                        {
                          label: 'Find an Answer',
                          slug: 'software/northstar-itsm/agents/knowledge/find-an-answer',
                        },
                        {
                          label: 'Publish an Article',
                          slug: 'software/northstar-itsm/agents/knowledge/publish-an-article',
                        },
                      ],
                    },
                    {
                      label: 'On-Call',
                      collapsed: true,
                      items: [
                        { label: 'Overview', slug: 'software/northstar-itsm/agents/oncall' },
                        {
                          label: 'See Who Is on Call',
                          slug: 'software/northstar-itsm/agents/oncall/see-who-is-on-call',
                        },
                        {
                          label: 'Pages and Escalation',
                          slug: 'software/northstar-itsm/agents/oncall/pages-and-escalation',
                        },
                      ],
                    },
                    { label: 'Reports', slug: 'software/northstar-itsm/agents/reports' },
                    {
                      label: 'Services and Configuration Items',
                      slug: 'software/northstar-itsm/agents/services',
                    },
                  ],
                },
                {
                  label: 'Admins',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/northstar-itsm/admins' },
                    { label: 'Modules', slug: 'software/northstar-itsm/admins/modules' },
                    { label: 'Roles', slug: 'software/northstar-itsm/admins/roles' },
                    {
                      label: 'Request Types and Approvers',
                      slug: 'software/northstar-itsm/admins/request-types-and-approvers',
                    },
                    {
                      label: 'Request Statuses and Colours',
                      slug: 'software/northstar-itsm/admins/request-statuses',
                    },
                    {
                      label: 'Response-Time Alerts',
                      slug: 'software/northstar-itsm/admins/response-time-alerts',
                    },
                    {
                      label: 'Automation and Workflows',
                      slug: 'software/northstar-itsm/admins/automation-and-workflows',
                    },
                    {
                      label: 'Data Retention',
                      slug: 'software/northstar-itsm/admins/data-retention',
                    },
                    {
                      label: 'Conversation Intake',
                      slug: 'software/northstar-itsm/admins/conversation-intake',
                    },
                  ],
                },
              ],
            },
            {
              label: 'ZSoftly Chat',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'software/chat' },
                {
                  label: 'Users',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/chat/users' },
                    { label: 'Layout and Display', slug: 'software/chat/users/layout-and-display' },
                    { label: 'Conversations', slug: 'software/chat/users/conversations' },
                    {
                      label: 'Reminders and Saved Messages',
                      slug: 'software/chat/users/reminders-and-saved-messages',
                    },
                    { label: 'Mentions', slug: 'software/chat/users/mentions' },
                    { label: 'GIFs and Stickers', slug: 'software/chat/users/gifs-and-stickers' },
                    { label: 'Huddles', slug: 'software/chat/users/huddles' },
                    {
                      label: 'Meetings and Meeting Notes',
                      slug: 'software/chat/users/meetings-and-meeting-notes',
                    },
                    { label: 'Notes', slug: 'software/chat/users/notes' },
                    {
                      label: 'Notifications and Sounds',
                      slug: 'software/chat/users/notifications-and-sounds',
                    },
                    {
                      label: 'Status, Availability and Remote Work',
                      slug: 'software/chat/users/status-and-remote-work',
                    },
                    { label: 'Apps and / Commands', slug: 'software/chat/users/apps-and-commands' },
                    { label: 'Install the App', slug: 'software/chat/users/install-the-app' },
                  ],
                },
                {
                  label: 'Admins',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/chat/admins' },
                    {
                      label: 'User Groups and Broadcast Mentions',
                      slug: 'software/chat/admins/user-groups-and-mentions',
                    },
                    { label: 'Apps and Alerts', slug: 'software/chat/admins/apps-and-alerts' },
                    { label: 'GIFs and Stickers', slug: 'software/chat/admins/gifs-and-stickers' },
                    {
                      label: 'Status From Approved Leave',
                      slug: 'software/chat/admins/status-from-leave',
                    },
                    { label: 'Read Receipts', slug: 'software/chat/admins/read-receipts' },
                  ],
                },
              ],
            },
            {
              label: 'ZSoftly Workspace',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'software/workspace' },
                {
                  label: 'Users',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/workspace/users' },
                    {
                      label: 'Connect Your Hub Account',
                      slug: 'software/workspace/users/connect-your-hub-account',
                    },
                    { label: 'The Inbox', slug: 'software/workspace/users/the-inbox' },
                    {
                      label: 'Search and Link Previews',
                      slug: 'software/workspace/users/search-and-link-previews',
                    },
                    {
                      label: 'ZSoftly Meet',
                      slug: 'software/workspace/users/zsoftly-meet',
                      translations: { 'fr-CA': 'ZSoftly Meet' },
                    },
                    {
                      label: 'Mail, Calendar and Documents',
                      slug: 'software/workspace/users/mail-calendar-and-documents',
                    },
                    {
                      label: 'ZSoftly Mail on Its Own',
                      slug: 'software/workspace/users/zsoftly-mail-on-its-own',
                      translations: { 'fr-CA': 'ZSoftly Mail seul' },
                    },
                    {
                      label: 'ZSoftly Calendar on Its Own',
                      slug: 'software/workspace/users/zsoftly-calendar-on-its-own',
                      translations: { 'fr-CA': 'ZSoftly Calendar seul' },
                    },
                    {
                      label: 'Move Your Calendar and Contacts From Zoho to Workspace',
                      slug: 'software/workspace/users/move-from-zoho',
                    },
                    { label: 'Your Settings', slug: 'software/workspace/users/settings' },
                    {
                      label: 'Calendar Sharing',
                      slug: 'software/workspace/users/calendar-sharing',
                      translations: { 'fr-CA': 'Partage de calendrier' },
                    },
                  ],
                },
                {
                  label: 'Admins',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/workspace/admins' },
                    {
                      label: 'The Workspace Admin Console',
                      slug: 'software/workspace/admins/admin-console',
                    },
                    {
                      label: 'Settings and Policies',
                      slug: 'software/workspace/admins/settings-and-policies',
                    },
                    {
                      label: 'Calendar Sharing',
                      slug: 'software/workspace/admins/calendar-sharing',
                      translations: { 'fr-CA': 'Partage de calendrier' },
                    },
                    {
                      label: 'Meeting Recording, Transcription and AI',
                      slug: 'software/workspace/admins/meeting-capture',
                      translations: { 'fr-CA': 'Enregistrement, transcription et IA des réunions' },
                    },
                  ],
                },
              ],
            },
            {
              label: 'ZSoftly CRM',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'software/crm' },
                {
                  label: 'Users',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/crm/users' },
                    { label: 'Work With Leads', slug: 'software/crm/users/work-with-leads' },
                    { label: 'Work With Deals', slug: 'software/crm/users/work-with-deals' },
                  ],
                },
                {
                  label: 'Admins',
                  collapsed: true,
                  items: [{ label: 'Overview', slug: 'software/crm/admins' }],
                },
              ],
            },
            {
              label: 'ZSoftly Hub',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'software/hub' },
                {
                  label: 'Users',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'software/hub/users' },
                    { label: 'Your Inbox', slug: 'software/hub/users/your-inbox' },
                    {
                      label: 'Your Week and Time Off',
                      slug: 'software/hub/users/your-week-and-time-off',
                    },
                    { label: 'Pay Calendar', slug: 'software/hub/users/pay-calendar' },
                    { label: 'Company Figures', slug: 'software/hub/users/company-figures' },
                    { label: 'My Settings', slug: 'software/hub/users/my-settings' },
                  ],
                },
                {
                  label: 'Admins',
                  collapsed: true,
                  items: [{ label: 'Overview', slug: 'software/hub/admins' }],
                },
              ],
            },
            {
              label: 'Release Notes',
              collapsed: true,
              items: [
                { label: 'Hub v0.10.38', slug: 'changelog/hub-v0-10-38' },
                { label: 'Hub v0.10.35', slug: 'changelog/hub-v0-10-35' },
                { label: 'Hub v0.10.34', slug: 'changelog/hub-v0-10-34' },
                { label: 'Hub v0.10.31', slug: 'changelog/hub-v0-10-31' },
                { label: 'Hub v0.10.30', slug: 'changelog/hub-v0-10-30' },
                { label: 'Hub v0.10.25', slug: 'changelog/hub-v0-10-25' },
                { label: 'Hub v0.10.22', slug: 'changelog/hub-v0-10-22' },
                { label: 'Hub v0.10.19', slug: 'changelog/hub-v0-10-19' },
                { label: 'Hub v0.10.18', slug: 'changelog/hub-v0-10-18' },
              ],
            },
          ],
        },
        // END GENERATED software-sidebar

        // ── Billing ────────────────────────────────────────────
        {
          label: 'Billing',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'public-cloud/billing' },
            { label: 'Cost Management', slug: 'public-cloud/billing/cost-management' },
          ],
        },

        // ── Support ────────────────────────────────────────────
        {
          label: 'Support',
          items: [{ label: 'Support', slug: 'public-cloud/support' }],
        },

        // ── Troubleshooting ────────────────────────────────────
        {
          label: 'Troubleshooting',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'troubleshooting' },
            {
              label: 'Detach/Delete Blocked by Snapshot',
              slug: 'troubleshooting/detach-blocked-by-snapshot',
            },
          ],
        },
      ]),

      // Algolia DocSearch — uncomment once credentials are issued
      // See: https://starlight.astro.build/guides/site-search/
      // algolia: {
      //   appId: 'REPLACE_WITH_APP_ID',
      //   apiKey: 'REPLACE_WITH_SEARCH_API_KEY',
      //   indexName: 'REPLACE_WITH_INDEX_NAME',
      // },
    }),
  ],
});
