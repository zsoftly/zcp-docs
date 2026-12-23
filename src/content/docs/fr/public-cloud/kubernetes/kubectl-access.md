---
title: Accès kubectl
sidebar_position: 3
---

`kubectl` est l'outil en ligne de commande de Kubernetes. Utilisez-le pour inspecter, gérer et
dépanner les ressources de votre grappe.

### Télécharger votre kubeconfig

1. Allez à **Conteneurs → Kubernetes → Grappes** et sélectionnez le nom de la grappe.
2. Sous **Kubeconfig**, cliquez sur **Télécharger le kubeconfig**.
3. Si la console demande une connexion récente avec votre deuxième facteur, cliquez sur **Se
   reconnecter** et connectez-vous. Cliquez ensuite de nouveau sur **Télécharger le kubeconfig**.

Le navigateur enregistre le fichier sous le nom `<nom-de-la-grappe>-kubeconfig.yaml`. La console
n'en garde aucune copie. Le fichier est l'identifiant d'administration de la grappe. Toute personne
qui le détient a le contrôle complet de la grappe. Gardez-le privé et ne le partagez pas. Seul le
propriétaire du compte peut le télécharger.

### Télécharger kubectl

La page de la grappe affiche sa version sous **Version de Kubernetes**.

Installez la dernière version stable de `kubectl`. Gardez au plus une version mineure d'écart entre
le client et votre grappe. Consultez la
[politique sur les écarts de version](https://kubernetes.io/releases/version-skew-policy/) pour en
savoir plus.

**Linux / macOS :**

```bash
curl -LO "https://dl.k8s.io/release/$(curl -Ls https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
chmod +x kubectl
sudo mv kubectl /usr/local/bin/kubectl
kubectl version --client
```

Pour macOS, remplacez `linux` par `darwin` dans l'URL ci-dessus. Sur un Mac à puce Apple, remplacez
aussi `amd64` par `arm64`.

**Windows (PowerShell) :**

```powershell
$version = (Invoke-WebRequest -Uri "https://dl.k8s.io/release/stable.txt" -UseBasicParsing).Content.Trim()
curl.exe -LO "https://dl.k8s.io/release/$version/bin/windows/amd64/kubectl.exe"
```

Déplacez `kubectl.exe` dans un dossier qui figure dans votre `PATH`.

Si votre grappe utilise une version mineure plus ancienne, remplacez la version récupérée par une
version de la ligne mineure correspondante. Consultez les guides d'installation officiels pour les
instructions complètes par plateforme :
[Linux](https://kubernetes.io/docs/tasks/tools/install-kubectl-linux/),
[macOS](https://kubernetes.io/docs/tasks/tools/install-kubectl-macos/) et
[Windows](https://kubernetes.io/docs/tasks/tools/install-kubectl-windows/).

**Ou utilisez un gestionnaire de paquets :**

```bash
# macOS
brew install kubectl

# Linux (snap)
snap install kubectl --classic

# Windows (winget)
winget install Kubernetes.kubectl
```

La dernière version offerte par un gestionnaire de paquets ne correspond pas toujours à la version
mineure de votre grappe. Avant d'en installer une, consultez les
[versions prises en charge](/fr/public-cloud/kubernetes/create-cluster#versions-prises-en-charge) et
la [politique sur les écarts de version](https://kubernetes.io/releases/version-skew-policy/) de
Kubernetes.

Consultez le [guide d'installation officiel de kubectl](https://kubernetes.io/docs/tasks/tools/)
pour toutes les options.

### Utiliser kubectl avec votre kubeconfig

Sous Linux ou macOS, faites en sorte que seul votre utilisateur puisse lire le fichier. Remplacez le
chemin par l'emplacement du fichier téléchargé, et gardez les guillemets si le chemin contient des
espaces :

```bash
chmod 600 "$HOME/Downloads/<nom-de-la-grappe>-kubeconfig.yaml"
```

```bash
# Lister tous les pods
kubectl --kubeconfig "$HOME/Downloads/<nom-de-la-grappe>-kubeconfig.yaml" get pods --all-namespaces

# Lister les nœuds
kubectl --kubeconfig "$HOME/Downloads/<nom-de-la-grappe>-kubeconfig.yaml" get nodes

# Lister les services
kubectl --kubeconfig "$HOME/Downloads/<nom-de-la-grappe>-kubeconfig.yaml" get services --all-namespaces
```

Pour éviter de préciser `--kubeconfig` à chaque commande :

```bash
export KUBECONFIG="$HOME/Downloads/<nom-de-la-grappe>-kubeconfig.yaml"
kubectl get nodes
```

Dans PowerShell :

```powershell
$env:KUBECONFIG = "$HOME\Downloads\<nom-de-la-grappe>-kubeconfig.yaml"
kubectl get nodes
```

### Tableau de bord Kubernetes

Pour utiliser le tableau de bord Kubernetes, installez-le dans votre grappe en suivant la
[documentation du tableau de bord Kubernetes](https://kubernetes.io/docs/tasks/access-application-cluster/web-ui-dashboard/).

Voir aussi : [Créer une grappe](/fr/public-cloud/kubernetes/create-cluster),
[Vue d'ensemble de la grappe](/fr/public-cloud/kubernetes/cluster-overview)
