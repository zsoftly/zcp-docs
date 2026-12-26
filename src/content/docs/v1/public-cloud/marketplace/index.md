---
title: Marketplace
tableOfContents: false
slug: v1/public-cloud/marketplace
---

ZCP Marketplace images are pre-configured VM templates deployed from the ZCP console in minutes.
Most Linux marketplace images ship on **Ubuntu 24.04 LTS** with a first-boot service that completes
setup automatically. OPNsense is the FreeBSD-based exception and is configured from its console.

## After deployment

After a Marketplace app deploys successfully, ZCP sends a **Your application is ready** email. It
identifies the virtual machine and deployment date, and includes any values entered during
deployment. An empty values table does not mean the deployment failed.

[See the example email in the MySQL guide](/v1/public-cloud/marketplace/mysql/#deployment-email).

Follow the guide for the app you deployed to find its login details. Some apps require a first-login
setup or store credentials in a different file.

The email also points to `/root/logindetails.txt`. Check the app guide before using that path,
because some images use a different file or login method.

Store credentials in a password manager and change any initial passwords after signing in.

<div class="mp-stats">
  <div class="mp-stat">
    <span class="mp-num">70</span>
    <span class="mp-label">live images</span>
  </div>
  <div class="mp-stat">
    <span class="mp-num">0</span>
    <span class="mp-label">coming soon</span>
  </div>
  <div class="mp-stat">
    <span class="mp-num">10</span>
    <span class="mp-label">categories</span>
  </div>
  <div class="mp-stat">
    <span class="mp-num mp-num--sm">First-boot</span>
    <span class="mp-label">auto-configured</span>
  </div>
</div>

<form class="mp-view-switch" aria-label="Marketplace layout">
  <fieldset>
    <legend>View</legend>
    <span class="mp-view-switch__options">
      <label>
        <input type="radio" name="marketplace-layout" value="grid" checked>
        Grid
      </label>
      <label>
        <input type="radio" name="marketplace-layout" value="list">
        List
      </label>
    </span>
  </fieldset>
</form>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
  </div>
  <h2 class="mp-cat-title">Most Popular</h2>
</div>
<div class="service-grid mp-featured">

  <a href="/v1/public-cloud/marketplace/openclaw" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/openclaw.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OpenClaw</p>
      <p class="service-desc">Self-hosted personal AI assistant and multi-channel gateway.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/wordpress" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/wordpress.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">WordPress</p>
      <p class="service-desc">World's most popular CMS, with full LAMP stack pre-configured</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/docker" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/docker.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Docker</p>
      <p class="service-desc">Container runtime with Docker CE and Docker Compose pre-installed</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/cpanel" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/cpanel.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">cPanel</p>
      <p class="service-desc">Industry-standard web hosting control panel with WHM</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/gitlab" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/gitlab.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">GitLab CE 19.1</p>
      <p class="service-desc">Self-hosted DevOps platform with Git, CI/CD, and issue tracking</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/n8n" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/n8n.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">n8n</p>
      <p class="service-desc">Workflow automation platform with a visual node-based editor</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/netbird" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/netbird.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">NetBird</p>
      <p class="service-desc">Open-source WireGuard overlay network with peer-to-peer connections</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/postgresql" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/postgresql.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">PostgreSQL</p>
      <p class="service-desc">Advanced open-source relational database with rich extensibility</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/mariadb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mariadb.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">MariaDB 11.8</p>
      <p class="service-desc">Open-source relational database and drop-in MySQL replacement</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/grafana" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/grafana.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Grafana</p>
      <p class="service-desc">Open-source platform for visualising metrics, logs, and traces</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
  </div>
  <h2 class="mp-cat-title">Control Panels</h2>
</div>
<div class="service-grid mp-solo">

  <a href="/v1/public-cloud/marketplace/cpanel" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/cpanel.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">cPanel</p>
      <p class="service-desc">Industry-standard web hosting control panel with WHM. Manage websites, email, DNS, and databases from a single interface</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
  </div>
  <h2 class="mp-cat-title">Web Servers</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/lamp" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/lamp.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">LAMP Stack</p>
      <p class="service-desc">Linux, Apache, MariaDB, and PHP. The classic web application stack</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/lemp" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/lemp.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">LEMP Stack</p>
      <p class="service-desc">Linux, Nginx, MariaDB, and PHP. High-performance stack via Docker Compose</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nginx-proxy-manager" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nginx-proxy-manager.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Nginx Proxy Manager</p>
      <p class="service-desc">Reverse proxy and SSL management with a simple web UI.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nginx" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nginx.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Nginx</p>
      <p class="service-desc">High-performance web server and reverse proxy.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/haproxy" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/haproxy.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">HAProxy</p>
      <p class="service-desc">Reliable, high-performance TCP and HTTP load balancer.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/apache-tomcat" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/apache-tomcat.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Apache Tomcat</p>
      <p class="service-desc">Java servlet container for running web applications.</p>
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
      <p class="service-desc">World's most popular content management system, with full LAMP stack</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/drupal" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/drupal.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Drupal</p>
      <p class="service-desc">Flexible open-source CMS for content-heavy sites and applications.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/ghost" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/ghost.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Ghost</p>
      <p class="service-desc">Publishing platform for newsletters, blogs, and memberships.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>
  </div>
  <h2 class="mp-cat-title">Remote Desktops</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/ubuntu-gnome-desktop" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/ubuntugnome.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Ubuntu GNOME</p>
      <p class="service-desc">Connect to an Ubuntu desktop with GNOME Remote Login over RDP.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/ubuntu-kde-desktop" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/ubuntukde.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Ubuntu KDE</p>
      <p class="service-desc">Ubuntu desktop with KDE Plasma and XRDP for remote access.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
  </div>
  <h2 class="mp-cat-title">Developer Tools</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/docker" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/docker.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Docker</p>
      <p class="service-desc">Container runtime with Docker CE and Docker Compose pre-installed</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nodejs" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nodejs.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Node.js 24</p>
      <p class="service-desc">Node.js LTS runtime with PM2 for persistent process management</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/gitlab" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/gitlab.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">GitLab CE 19.1</p>
      <p class="service-desc">Self-hosted DevOps platform with Git, CI/CD, and issue tracking in one application</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/jenkins" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/jenkins.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Jenkins</p>
      <p class="service-desc">Automation server for building, testing, and deploying.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/forgejo" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/forgejo.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Forgejo</p>
      <p class="service-desc">Lightweight self-hosted Git forge (Gitea fork).</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/portainer" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/portainer.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Portainer</p>
      <p class="service-desc">Web UI to manage Docker, Swarm, and Kubernetes.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/coolify" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/coolify.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Coolify</p>
      <p class="service-desc">Self-hosted PaaS for deploying apps, databases, and services.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/rancher" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/rancher.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Rancher</p>
      <p class="service-desc">Manage Kubernetes clusters from a single web console.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/k3s" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/k3s.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">K3s</p>
      <p class="service-desc">Lightweight Kubernetes distribution for development, labs, and edge workloads.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/rabbitmq" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/rabbitmq.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">RabbitMQ</p>
      <p class="service-desc">Reliable message broker for queues and event-driven apps.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/apache-kafka" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/apache-kafka.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Apache Kafka</p>
      <p class="service-desc">Distributed event streaming platform for real-time data.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nexus" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nexus.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Nexus</p>
      <p class="service-desc">Universal artifact repository for builds and dependencies.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/artifactory" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/artifactory.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Artifactory</p>
      <p class="service-desc">JFrog artifact repository for binaries and packages.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/harbor" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/harbor.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Harbor</p>
      <p class="service-desc">Secure container registry with vulnerability scanning.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/gitea" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/gitea.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Gitea</p>
      <p class="service-desc">Lightweight self-hosted Git service.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/directus" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/directus.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Directus</p>
      <p class="service-desc">Headless CMS and data platform on top of SQL databases.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/pterodactyl" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/pterodactyl.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Pterodactyl</p>
      <p class="service-desc">Manage game servers in isolated containers via a web panel.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/pelican-panel" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/pelican-panel.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Pelican Panel</p>
      <p class="service-desc">Modern, fast open-source control panel for game servers.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>
  </div>
  <h2 class="mp-cat-title">Databases</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/mariadb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mariadb.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">MariaDB 11.8</p>
      <p class="service-desc">Open-source relational database and drop-in MySQL replacement</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/postgresql" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/postgresql.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">PostgreSQL</p>
      <p class="service-desc">Advanced open-source relational database with rich extensibility</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/mysql" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mysql.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">MySQL</p>
      <p class="service-desc">World's most widely deployed open-source relational database</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/valkey" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/valkey.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Valkey 9.1</p>
      <p class="service-desc">High-performance in-memory data store, Redis-compatible</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/elasticsearch" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/elasticsearch.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Elasticsearch 9</p>
      <p class="service-desc">Distributed search and analytics engine built on Apache Lucene</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/influxdb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/influxdb.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">InfluxDB 2</p>
      <p class="service-desc">Purpose-built time series database for metrics and real-time analytics</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/mongodb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mongodb.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">MongoDB 8.0</p>
      <p class="service-desc">Document-oriented NoSQL database for flexible, JSON-like data storage</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/supabase" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/supabase.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Supabase</p>
      <p class="service-desc">Open-source Firebase alternative built on PostgreSQL.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/qdrant" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/qdrant.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Qdrant</p>
      <p class="service-desc">Vector database for semantic search and AI retrieval pipelines.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/nocodb" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/nocodb.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">NocoDB</p>
      <p class="service-desc">Open-source Airtable alternative that turns databases into tables.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/seaweedfs" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/seaweedfs.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">SeaweedFS</p>
      <p class="service-desc">Fast distributed file store with S3-compatible object storage.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/neo4j" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/neo4j.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Neo4j</p>
      <p class="service-desc">Graph database for connected data and relationship queries.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/clickhouse" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/clickhouse.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">ClickHouse</p>
      <p class="service-desc">Fast column-oriented database for real-time analytics (OLAP).</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
  </div>
  <h2 class="mp-cat-title">Business Apps</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/n8n" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/n8n.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">n8n</p>
      <p class="service-desc">Workflow automation platform with a visual node-based editor</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/medusa" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/medusa.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Medusa</p>
      <p class="service-desc">Headless, API-first commerce engine for custom online stores.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/bagisto" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/bagisto.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Bagisto</p>
      <p class="service-desc">Open-source Laravel e-commerce platform for online stores.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/erpnext" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/erpnext.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">ERPNext</p>
      <p class="service-desc">CRM, accounting, HR, and inventory in one open-source suite.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/zammad" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/zammad.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Zammad</p>
      <p class="service-desc">Self-hosted helpdesk and ticketing for customer support.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/mattermost" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/mattermost.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Mattermost</p>
      <p class="service-desc">Self-hosted team messaging and collaboration platform.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/icewarp" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/icewarp.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">IceWarp</p>
      <p class="service-desc">Business email, chat, video, files, and collaboration suite.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/wikijs" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/wikijs.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Wiki.js</p>
      <p class="service-desc">Modern self-hosted wiki and documentation platform.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  </div>
  <h2 class="mp-cat-title">Security &amp; VPN</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/netbird" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/netbird.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">NetBird</p>
      <p class="service-desc">Open-source WireGuard overlay network with peer-to-peer connections</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/tailscale" class="service-card">
    <div class="mp-brand-icon">
      <img class="icon-for-light" src="/icons/marketplace/v1/tailscale.svg" alt="" width="26" height="26" aria-hidden="true">
      <img class="icon-for-dark" src="/icons/marketplace/v1/tailscale-light.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Tailscale</p>
      <p class="service-desc">Zero-config WireGuard-based VPN for connecting devices and servers</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/headplane" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/headplane.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Headplane</p>
      <p class="service-desc">Web UI to manage your self-hosted Headscale network.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/opnsense" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/opnsense.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OPNsense</p>
      <p class="service-desc">Open-source firewall and router platform based on FreeBSD.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/technitium-dns-server" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/technitium.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Technitium DNS</p>
      <p class="service-desc">Authoritative DNS server, resolver, and web administration console.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/keycloak" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/keycloak.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Keycloak</p>
      <p class="service-desc">Open-source identity and access management with SSO.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/authentik" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/authentik.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Authentik</p>
      <p class="service-desc">Flexible identity provider for SSO, OAuth, and SAML.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/vaultwarden" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/vaultwarden.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Vaultwarden</p>
      <p class="service-desc">Lightweight self-hosted Bitwarden-compatible password manager.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/openbao" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/openbao.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OpenBao</p>
      <p class="service-desc">Open-source secrets management and data encryption.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/wg-easy" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/wg-easy.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">WG-Easy</p>
      <p class="service-desc">The easiest way to run WireGuard VPN with a web UI.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
  </div>
  <h2 class="mp-cat-title">Monitoring</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/grafana" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/grafana.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Grafana</p>
      <p class="service-desc">Open-source platform for visualising metrics, logs, and traces</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/prometheus" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/prometheus.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Prometheus</p>
      <p class="service-desc">Metrics collection and alerting toolkit for infrastructure.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/zabbix" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/zabbix.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Zabbix</p>
      <p class="service-desc">Enterprise-grade infrastructure and application monitoring.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/uptime-kuma" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/uptime-kuma.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Uptime Kuma</p>
      <p class="service-desc">Monitor sites and services with sleek dashboards and alerts.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/beszel" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/beszel.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Beszel</p>
      <p class="service-desc">Lightweight real-time server monitoring with a tiny agent.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/gatus" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/gatus.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Gatus</p>
      <p class="service-desc">Automated status page and health dashboard for services.</p>
    </div>
  </a>

</div>
</div>

<div class="mp-section">
<div class="mp-cat-header">
  <div class="mp-cat-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L18 9.5l-4.1 1.9L12 16l-1.9-4.6L6 9.5l4.1-1.9z"/><path d="M19 14l.95 2.3L22 17.25l-2.05.95L19 20.5l-.95-2.3L16 17.25l2.05-.95z"/></svg>
  </div>
  <h2 class="mp-cat-title">AI &amp; Agents</h2>
</div>
<div class="service-grid">

  <a href="/v1/public-cloud/marketplace/openclaw" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/openclaw-dark.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OpenClaw</p>
      <p class="service-desc">Self-hosted personal AI assistant and multi-channel gateway.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/hermesagent" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/hermesagent.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">HermesAgent</p>
      <p class="service-desc">Self-hosted AI agent runtime with memory, tools, and provider integrations.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/ollama" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/ollama.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Ollama</p>
      <p class="service-desc">Run local LLMs on your VM and serve models through the Ollama API.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/dify" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/dify.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Dify</p>
      <p class="service-desc">Build LLM apps and AI agents with workflows, RAG, and model providers.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/agent-orchestrator" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/agent-orchestrator.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Agent Orchestrator</p>
      <p class="service-desc">Desktop app that plans and delegates coding tasks to Claude Code and Codex agents in isolated worktrees.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/paperclip" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/paperclip.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Paperclip</p>
      <p class="service-desc">Assign tasks to AI agents in a private workspace on your VM.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/herdr" class="service-card">
    <div class="mp-brand-icon">
      <img class="icon-for-light" src="/icons/marketplace/v1/herdr.svg" alt="" width="26" height="26" aria-hidden="true">
      <img class="icon-for-dark" src="/icons/marketplace/v1/herdr-light.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Herdr</p>
      <p class="service-desc">SSH terminal workspace manager for named Claude Code and Codex sessions.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/openhands" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/openhands.svg" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">OpenHands Agent Canvas</p>
      <p class="service-desc">Self-hosted OpenHands Agent Canvas with HTTPS auth and isolated agent runtime.</p>
    </div>
  </a>

  <a href="/v1/public-cloud/marketplace/orca" class="service-card">
    <div class="mp-brand-icon">
      <img src="/icons/marketplace/v1/orca.png" alt="" width="26" height="26" aria-hidden="true">
    </div>
    <div>
      <p class="service-name">Orca</p>
      <p class="service-desc">Browser coding workspace running Claude Code and Codex over a private SSH tunnel.</p>
    </div>
  </a>

</div>
</div>
