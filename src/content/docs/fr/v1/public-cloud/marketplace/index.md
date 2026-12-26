---
title: Marketplace
tableOfContents: false
slug: fr/v1/public-cloud/marketplace
---

Les images de la Marketplace ZCP sont des modèles de machine virtuelle préconfigurés qui se
déploient en quelques minutes depuis la console ZCP. La plupart des images Linux sont fournies sur
**Ubuntu 24.04 LTS** avec un service de premier démarrage qui termine la configuration
automatiquement. OPNsense est l'exception basée sur FreeBSD et se configure depuis sa console.

<div class="mp-stats">
  <div class="mp-stat">
    <span class="mp-num">70</span>
    <span class="mp-label">images actives</span>
  </div>
  <div class="mp-stat">
    <span class="mp-num">0</span>
    <span class="mp-label">à venir</span>
  </div>
  <div class="mp-stat">
    <span class="mp-num">10</span>
    <span class="mp-label">catégories</span>
  </div>
  <div class="mp-stat">
    <span class="mp-num mp-num--sm">Premier démarrage</span>
    <span class="mp-label">configuration automatique</span>
  </div>
</div>

<form class="mp-view-switch" aria-label="Affichage de la Marketplace">
  <fieldset>
    <legend>Affichage</legend>
    <span class="mp-view-switch__options">
      <label>
        <input type="radio" name="marketplace-layout" value="grid" checked>
        Grille
      </label>
      <label>
        <input type="radio" name="marketplace-layout" value="list">
        Liste
      </label>
    </span>
  </fieldset>
</form>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
  </div>
  <h2 class="mp-cat-title">Les plus populaires</h2>
</div>
<div class="service-grid mp-featured">

  <a href="/v1/public-cloud/marketplace/openclaw" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/openclaw.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OpenClaw</p>
      <p class="service-desc">Assistant IA personnel auto-hébergé et passerelle multicanal.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/wordpress" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/wordpress.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">WordPress</p>
      <p class="service-desc">CMS le plus populaire au monde, avec pile LAMP préconfigurée</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/docker" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/docker.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Docker</p>
      <p class="service-desc">Moteur de conteneurs avec Docker CE et Docker Compose préinstallés</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/cpanel" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/cpanel.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">cPanel</p>
      <p class="service-desc">Panneau de contrôle d'hébergement web standard avec WHM</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/gitlab" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/gitlab.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">GitLab CE 19.1</p>
      <p class="service-desc">Plateforme DevOps auto-hébergée avec Git, CI/CD et suivi des tickets</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/n8n" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/n8n.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">n8n</p>
      <p class="service-desc">Plateforme d'automatisation de workflows avec éditeur visuel à nœuds</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/netbird" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/netbird.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">NetBird</p>
      <p class="service-desc">Réseau superposé WireGuard open source avec connexions pair à pair</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/postgresql" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/postgresql.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">PostgreSQL</p>
      <p class="service-desc">Base de données relationnelle open source avancée et très extensible</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/mariadb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mariadb.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">MariaDB 11.8</p>
      <p class="service-desc">Base de données relationnelle open source et remplacement direct de MySQL</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/grafana" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/grafana.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Grafana</p>
      <p class="service-desc">Plateforme open source pour visualiser les métriques, les journaux et les traces</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
  </div>
  <h2 class="mp-cat-title">Panneaux de contrôle</h2>
</div>
<div class="service-grid mp-solo">

  <a href="/v1/public-cloud/marketplace/cpanel" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/cpanel.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">cPanel</p>
      <p class="service-desc">Panneau de contrôle d'hébergement web standard avec WHM. Gérez les sites web, le courriel, le DNS et les bases de données depuis une interface unique</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
  </div>
  <h2 class="mp-cat-title">Serveurs web</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/lamp" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/lamp.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">LAMP Stack</p>
      <p class="service-desc">Linux, Apache, MariaDB et PHP. La pile classique pour applications web</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/lemp" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/lemp.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">LEMP Stack</p>
      <p class="service-desc">Linux, Nginx, MariaDB et PHP. Pile haute performance avec Docker Compose</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nginx-proxy-manager" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nginx-proxy-manager.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Nginx Proxy Manager</p>
      <p class="service-desc">Gestion du proxy inverse et de SSL avec une interface web simple.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nginx" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nginx.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Nginx</p>
      <p class="service-desc">Serveur web et proxy inverse haute performance.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/haproxy" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/haproxy.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">HAProxy</p>
      <p class="service-desc">Répartiteur de charge TCP et HTTP fiable et haute performance.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/apache-tomcat" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/apache-tomcat.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Apache Tomcat</p>
      <p class="service-desc">Conteneur de servlets Java pour exécuter des applications web.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
  </div>
  <h2 class="mp-cat-title">CMS</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/wordpress" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/wordpress.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">WordPress</p>
      <p class="service-desc">Système de gestion de contenu le plus populaire au monde, avec pile LAMP complète</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/drupal" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/drupal.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Drupal</p>
      <p class="service-desc">CMS open source flexible pour les sites et applications riches en contenu.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/ghost" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/ghost.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Ghost</p>
      <p class="service-desc">Plateforme de publication pour les infolettres, les blogues et les abonnements.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>
  </div>
  <h2 class="mp-cat-title">Bureaux distants</h2>
</div>
<div class="service-grid">

  <a href="/fr/v1/public-cloud/marketplace/ubuntu-gnome-desktop" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/ubuntugnome.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Ubuntu GNOME</p>
      <p class="service-desc">Accédez au bureau Ubuntu à distance avec GNOME et le protocole RDP.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/ubuntu-kde-desktop" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/ubuntukde.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Ubuntu KDE</p>
      <p class="service-desc">Bureau Ubuntu avec KDE Plasma et XRDP pour l'accès distant.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
  </div>
  <h2 class="mp-cat-title">Outils développeur</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/docker" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/docker.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Docker</p>
      <p class="service-desc">Moteur de conteneurs avec Docker CE et Docker Compose préinstallés</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nodejs" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nodejs.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Node.js 24</p>
      <p class="service-desc">Environnement Node.js LTS avec PM2 pour la gestion persistante des processus</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/gitlab" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/gitlab.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">GitLab CE 19.1</p>
      <p class="service-desc">Plateforme DevOps auto-hébergée avec Git, CI/CD et suivi des tickets dans une seule application</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/jenkins" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/jenkins.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Jenkins</p>
      <p class="service-desc">Serveur d'automatisation pour compiler, tester et déployer.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/forgejo" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/forgejo.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Forgejo</p>
      <p class="service-desc">Forge Git auto-hébergée légère, dérivée de Gitea.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/portainer" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/portainer.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Portainer</p>
      <p class="service-desc">Interface web pour gérer Docker, Swarm et Kubernetes.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/coolify" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/coolify.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Coolify</p>
      <p class="service-desc">PaaS auto-hébergé pour déployer des applications, des bases de données et des services.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/rancher" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/rancher.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Rancher</p>
      <p class="service-desc">Gérez des clusters Kubernetes depuis une console web unique.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/k3s" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/k3s.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">K3s</p>
      <p class="service-desc">Distribution Kubernetes légère pour le développement, les environnements de test et les déploiements edge.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/rabbitmq" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/rabbitmq.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">RabbitMQ</p>
      <p class="service-desc">Broker de messages fiable pour les files d'attente et les applications événementielles.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/apache-kafka" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/apache-kafka.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Apache Kafka</p>
      <p class="service-desc">Plateforme distribuée de diffusion d'événements pour les données en temps réel.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nexus" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nexus.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Nexus</p>
      <p class="service-desc">Dépôt universel d'artefacts pour les builds et les dépendances.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/artifactory" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/artifactory.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Artifactory</p>
      <p class="service-desc">Dépôt d'artefacts JFrog pour les binaires et les paquets.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/harbor" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/harbor.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Harbor</p>
      <p class="service-desc">Registre de conteneurs sécurisé avec analyse des vulnérabilités.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/gitea" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/gitea.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Gitea</p>
      <p class="service-desc">Service Git auto-hébergé léger.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/directus" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/directus.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Directus</p>
      <p class="service-desc">CMS headless et plateforme de données reposant sur des bases SQL.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/pterodactyl" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/pterodactyl.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Pterodactyl</p>
      <p class="service-desc">Gérez des serveurs de jeu dans des conteneurs isolés avec un panneau web.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/pelican-panel" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/pelican-panel.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Pelican Panel</p>
      <p class="service-desc">Panneau de contrôle open source moderne et rapide pour les serveurs de jeu.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>
  </div>
  <h2 class="mp-cat-title">Bases de données</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/mariadb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mariadb.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">MariaDB 11.8</p>
      <p class="service-desc">Base de données relationnelle open source et remplacement direct de MySQL</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/postgresql" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/postgresql.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">PostgreSQL</p>
      <p class="service-desc">Base de données relationnelle open source avancée et très extensible</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/mysql" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mysql.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">MySQL</p>
      <p class="service-desc">Base de données relationnelle open source la plus déployée au monde</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/valkey" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/valkey.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Valkey 9.1</p>
      <p class="service-desc">Stockage de données en mémoire haute performance, compatible Redis</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/elasticsearch" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/elasticsearch.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Elasticsearch 9</p>
      <p class="service-desc">Moteur distribué de recherche et d'analyse basé sur Apache Lucene</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/influxdb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/influxdb.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">InfluxDB 2</p>
      <p class="service-desc">Base de données de séries temporelles conçue pour les métriques et les analyses en temps réel</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/mongodb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mongodb.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">MongoDB 8.0</p>
      <p class="service-desc">Base de données NoSQL orientée documents pour le stockage flexible de données semblables à JSON</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/supabase" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/supabase.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Supabase</p>
      <p class="service-desc">Solution open source de remplacement de Firebase bâtie sur PostgreSQL.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/qdrant" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/qdrant.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Qdrant</p>
      <p class="service-desc">Base de données vectorielle pour la recherche sémantique et les pipelines de récupération IA.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nocodb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nocodb.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">NocoDB</p>
      <p class="service-desc">Solution open source de remplacement d'Airtable qui transforme les bases de données en tables.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/seaweedfs" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/seaweedfs.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">SeaweedFS</p>
      <p class="service-desc">Stockage distribué rapide de fichiers avec stockage d'objets compatible S3.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/neo4j" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/neo4j.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Neo4j</p>
      <p class="service-desc">Base de données graphe pour les données connectées et les requêtes de relations.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/clickhouse" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/clickhouse.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">ClickHouse</p>
      <p class="service-desc">Base de données orientée colonnes rapide pour les analyses en temps réel (OLAP).</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
  </div>
  <h2 class="mp-cat-title">Applications métier</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/n8n" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/n8n.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">n8n</p>
      <p class="service-desc">Plateforme d'automatisation de workflows avec éditeur visuel à nœuds</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/medusa" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/medusa.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Medusa</p>
      <p class="service-desc">Moteur de commerce headless axé sur les API pour les boutiques en ligne personnalisées.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/bagisto" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/bagisto.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Bagisto</p>
      <p class="service-desc">Plateforme d'e-commerce Laravel open source pour les boutiques en ligne.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/erpnext" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/erpnext.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">ERPNext</p>
      <p class="service-desc">CRM, comptabilité, RH et stocks dans une seule suite open source.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/zammad" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/zammad.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Zammad</p>
      <p class="service-desc">Centre d'assistance et billetterie auto-hébergés pour le soutien à la clientèle.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/mattermost" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mattermost.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Mattermost</p>
      <p class="service-desc">Plateforme auto-hébergée de messagerie et de collaboration d'équipe.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/icewarp" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/icewarp.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">IceWarp</p>
      <p class="service-desc">Suite professionnelle pour e-mail, chat, vidéo, fichiers et collaboration.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/wikijs" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/wikijs.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Wiki.js</p>
      <p class="service-desc">Plateforme moderne auto-hébergée de wiki et de documentation.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  </div>
  <h2 class="mp-cat-title">Sécurité et VPN</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/netbird" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/netbird.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">NetBird</p>
      <p class="service-desc">Réseau superposé WireGuard open source avec connexions pair à pair</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/tailscale" class="service-card">
    <div class="mp-brand-icon">
      <img class="icon-for-light" src="/icons/marketplace/v1/tailscale.svg" alt="" width="26" height="26" aria-hidden="true">
      <img class="icon-for-dark" src="/icons/marketplace/v1/tailscale-light.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Tailscale</p>
      <p class="service-desc">VPN basé sur WireGuard sans configuration pour connecter des appareils et des serveurs</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/headplane" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/headplane.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Headplane</p>
      <p class="service-desc">Interface web pour gérer votre réseau Headscale auto-hébergé.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/opnsense" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/opnsense.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OPNsense</p>
      <p class="service-desc">Plateforme open source de pare-feu et de routage basée sur FreeBSD.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/technitium-dns-server" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/technitium.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Technitium DNS</p>
      <p class="service-desc">Serveur DNS autoritaire, résolveur et console d'administration web.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/keycloak" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/keycloak.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Keycloak</p>
      <p class="service-desc">Gestion open source des identités et des accès avec SSO.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/authentik" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/authentik.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Authentik</p>
      <p class="service-desc">Fournisseur d'identité flexible pour SSO, OAuth et SAML.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/vaultwarden" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/vaultwarden.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Vaultwarden</p>
      <p class="service-desc">Gestionnaire de mots de passe léger, auto-hébergé et compatible avec Bitwarden.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/openbao" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/openbao.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OpenBao</p>
      <p class="service-desc">Gestion open source des secrets et chiffrement des données.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/wg-easy" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/wg-easy.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">WG-Easy</p>
      <p class="service-desc">Le moyen le plus simple d'exécuter un VPN WireGuard avec une interface web.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
  </div>
  <h2 class="mp-cat-title">Surveillance</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/grafana" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/grafana.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Grafana</p>
      <p class="service-desc">Plateforme open source pour visualiser les métriques, les journaux et les traces</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/prometheus" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/prometheus.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Prometheus</p>
      <p class="service-desc">Outil de collecte de métriques et d'alerte pour l'infrastructure.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/zabbix" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/zabbix.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Zabbix</p>
      <p class="service-desc">Surveillance d'infrastructure et d'applications de niveau entreprise.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/uptime-kuma" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/uptime-kuma.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Uptime Kuma</p>
      <p class="service-desc">Surveillez les sites et les services avec des tableaux de bord épurés et des alertes.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/beszel" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/beszel.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Beszel</p>
      <p class="service-desc">Surveillance légère des serveurs en temps réel avec un agent minuscule.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/gatus" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/gatus.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Gatus</p>
      <p class="service-desc">Page d'état et tableau de santé automatisés pour les services.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L18 9.5l-4.1 1.9L12 16l-1.9-4.6L6 9.5l4.1-1.9z"/><path d="M19 14l.95 2.3L22 17.25l-2.05.95L19 20.5l-.95-2.3L16 17.25l2.05-.95z"/></svg>
  </div>
  <h2 class="mp-cat-title">IA et agents</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/openclaw" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/openclaw-dark.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OpenClaw</p>
      <p class="service-desc">Assistant IA personnel auto-hébergé et passerelle multicanal.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/hermesagent" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/hermesagent.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">HermesAgent</p>
      <p class="service-desc">Environnement d'agent IA auto-hébergé avec mémoire, outils et intégrations avec des fournisseurs.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/ollama" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/ollama.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Ollama</p>
      <p class="service-desc">Exécutez des LLM locaux sur votre VM et servez des modèles par l'API Ollama.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/dify" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/dify.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Dify</p>
      <p class="service-desc">Créez des applications LLM et des agents IA avec des workflows, RAG et des fournisseurs de modèles.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/agent-orchestrator" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/agent-orchestrator.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Agent Orchestrator</p>
      <p class="service-desc">Application de bureau qui planifie et délègue des tâches de codage à des agents Claude Code et Codex dans des worktrees isolés.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/paperclip" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/paperclip.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Paperclip</p>
      <p class="service-desc">Attribuez des tâches à des agents d’IA dans un espace privé sur votre machine virtuelle.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/herdr" class="service-card">
    <div class="mp-brand-icon">
      <img class="icon-for-light" src="/icons/marketplace/v1/herdr.svg" alt="" width="26" height="26" aria-hidden="true">
      <img class="icon-for-dark" src="/icons/marketplace/v1/herdr-light.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Herdr</p>
      <p class="service-desc">Gestionnaire d'espaces de travail en terminal SSH pour les sessions nommées Claude Code et Codex.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/openhands" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/openhands.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OpenHands Agent Canvas</p>
      <p class="service-desc">OpenHands Agent Canvas auto-hébergé avec authentification HTTPS et exécution d'agent isolée.</p>
    </div>
  </a>

  <a href="/fr/v1/public-cloud/marketplace/orca" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/orca.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Orca</p>
      <p class="service-desc">Espace de travail de développement en navigateur avec Claude Code et Codex par tunnel SSH privé.</p>
    </div>
  </a>

</div>
</div>
