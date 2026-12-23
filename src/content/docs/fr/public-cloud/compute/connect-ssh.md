---
title: Se connecter avec SSH
sidebar_position: 3
---

Gérez votre instance à partir d'un terminal avec SSH pour un accès distant sécurisé.

## Prérequis

Avant de vous connecter, assurez-vous d'avoir :

- **Adresse IP** : affichée sous **Informations de connexion** à la page de l'instance.
- **Utilisateur de connexion** : affiché dans la même section. Il dépend de l'image. Voir le tableau
  ci-dessous.
- **Authentification** : une clé SSH (recommandée) ou le mot de passe de l'instance (voir
  ci-dessous).
- **Accès réseau** : depuis Internet, une IP publique et des règles qui autorisent le port TCP 22.
  Consultez [Créer une instance](/fr/public-cloud/compute/create-instance). Depuis un ordinateur
  connecté au réseau par un VPN d'accès à distance, utilisez plutôt l'IP privée de l'instance.
  Aucune IP publique n'est nécessaire.

La ligne **SSH** sous **Informations de connexion** donne une commande que vous pouvez copier. Elle
utilise l'IP publique si l'instance en a une, sinon l'IP privée. Par le VPN d'accès à distance,
remplacez l'adresse de la commande par l'IP privée de l'instance.

Le tableau ci-dessous présente des noms d'utilisateur par défaut courants. Il ne constitue pas un
catalogue de disponibilité.

### Nom d'utilisateur par défaut selon le SE

| Image du SE  | Nom d'utilisateur par défaut |
| ------------ | ---------------------------- |
| Ubuntu       | `ubuntu`                     |
| Debian       | `debian`                     |
| Rocky Linux  | `rocky`                      |
| AlmaLinux    | `almalinux`                  |
| CentOS       | `centos`                     |
| Oracle Linux | `cloud-user`                 |
| Fedora       | `fedora`                     |

Si une image n'a pas d'utilisateur propre à la distribution, elle peut utiliser `root`. Pour vos
propres modèles, utilisez l'utilisateur défini par le modèle. Les instances Windows utilisent le
[RDP](/fr/public-cloud/compute/connect-rdp), pas le SSH.

### Où trouver le mot de passe

La console affiche un mot de passe généré une seule fois : à la page de l'instance tout de suite
après la création, et après une réinitialisation. Il n'est pas conservé et ne peut pas être affiché
de nouveau.

Si vous ne l'avez plus :

1. Arrêtez l'instance.
2. Cliquez sur **Actions → Réinitialiser le mot de passe**, puis sur **Réinitialiser le mot de
   passe**.
3. Copiez le nouveau mot de passe.
4. Cliquez sur **Démarrer l’instance**. Le nouveau mot de passe s'applique au prochain démarrage.

**Réinitialiser le mot de passe** n'est offert que pour les images qui acceptent les mots de passe.
Les instances créées avant le 11 octobre 2026 gardent leur mot de passe original de six caractères
jusqu'à ce que vous le réinitialisiez.

## Générer une paire de clés SSH

Une paire de clés SSH comprend une clé privée que vous gardez secrète et une clé publique que vous
fournissez lors de la création d'une instance. Créez-en une dans votre terminal.

Sur macOS et Linux :

```bash
ssh-keygen -t ed25519 -C "you@example.com"
```

Appuyez sur Entrée pour accepter le chemin par défaut (`~/.ssh/id_ed25519`), puis définissez une
phrase secrète lorsque vous y êtes invité. Sur les anciens systèmes qui ne prennent pas en charge
Ed25519, utilisez RSA :

```bash
ssh-keygen -t rsa -b 4096 -C "you@example.com"
```

Sous Windows 10 et les versions ultérieures, la même commande `ssh-keygen` fonctionne dans
PowerShell. Les clés sont enregistrées dans `%USERPROFILE%\.ssh\`.

Affichez la clé publique pour la copier :

```bash
cat ~/.ssh/id_ed25519.pub
```

Ajoutez la clé publique à votre compte sous **Sécurité → Clés d'accès → Paires de clés SSH**, avec
**Importer une clé publique**. Choisissez-la ensuite sous **Clé SSH** au lancement de l'instance.
Consultez [Clés SSH](/fr/public-cloud/compute/settings/ssh-keys). Gardez la clé privée
(`~/.ssh/id_ed25519`) secrète et ne la partagez jamais.

## Connexion

Ouvrez un terminal, par exemple Command Prompt/PowerShell sur Windows ou le terminal intégré sur
macOS/Linux.

**Avec une clé SSH :**

```bash
ssh -i /path/to/your/private/key username@ip_address
```

**Avec un mot de passe :**

```bash
ssh username@ip_address
```

Exemple :

```bash
ssh ubuntu@203.0.113.10
```

Remplacez `203.0.113.10` par l'adresse IP publique affichée dans la console, ou par l'IP privée si
vous vous connectez par le VPN d'accès à distance.

## Voir aussi

- [Se connecter avec RDP](/fr/public-cloud/compute/connect-rdp)
- [Accès à la console](/fr/public-cloud/compute/console-access)
- [Clés SSH](/fr/public-cloud/compute/settings/ssh-keys)
