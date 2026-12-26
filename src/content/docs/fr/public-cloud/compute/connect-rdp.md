---
title: Se connecter avec RDP
sidebar_position: 4
---

Remote Desktop Protocol (RDP) vous permet de vous connecter de façon sécurisée à des VM Windows et
de les gérer à distance.

## Obtenir les informations de connexion

1. Allez à **Calcul → Machines virtuelles → Instances** et ouvrez l'instance Windows.
2. Sous **Informations de connexion**, notez l'**IPv4 publique** et l'utilisateur de connexion.
   L'utilisateur des images Windows de ZSoftly est `Administrator`.
3. Utilisez le mot de passe que la console a affiché une seule fois, à la création ou à la dernière
   réinitialisation du mot de passe.

Si vous n'avez pas conservé le mot de passe, arrêtez l'instance, cliquez sur **Actions →
Réinitialiser le mot de passe**, puis sur **Réinitialiser le mot de passe**. Copiez le nouveau mot
de passe et cliquez sur **Démarrer l’instance**.

## Lancer le client RDP

- **Windows** : appuyez sur Win+R, tapez `mstsc`, puis appuyez sur Entrée. Vous pouvez aussi
  rechercher "Remote Desktop Connection" dans le menu Démarrer.
- **macOS** : téléchargez **Microsoft Remote Desktop** depuis le Mac App Store.
- **Linux** : installez **Remmina** (`sudo apt install remmina` sur Ubuntu/Debian), ouvrez Remmina
  et sélectionnez RDP.

## Connexion

1. Entrez l'adresse IP publique dans le client RDP. Avec une redirection de ports, ajoutez le port
   public, par exemple `203.0.113.10:3390`.
2. Entrez le nom d'utilisateur et le mot de passe.
3. Si un avertissement de sécurité s'affiche, vérifiez les détails du certificat, puis acceptez pour
   continuer.
4. Cliquez sur **OK** ou **Connect**.

## Si la connexion RDP échoue

RDP écoute sur le port TCP **3389** dans l'instance. Le trafic provenant d'Internet exige une IP
publique et une règle qui l'autorise :

- **Réseau isolé** : avec la
  [redirection de ports](/fr/public-cloud/compute/settings/port-forwarding/), associez un port TCP
  public au port 3389 de l'instance. Ajoutez une
  [règle de pare-feu](/fr/public-cloud/compute/settings/firewall/) sur l'IP publique qui autorise ce
  port public.
- **Niveau de VPC** : une IP publique de VPC n'a pas de règles de pare-feu. Ajoutez la règle de
  redirection de ports, puis autorisez TCP 3389 dans la liste ACL du niveau. Consultez les étapes du
  niveau de VPC dans [Pare-feu](/fr/public-cloud/compute/settings/firewall/).

Si les règles sont correctes, mais que la connexion échoue toujours, utilisez
l'[accès à la console](/fr/public-cloud/compute/console-access/) pour vérifier le système Windows.
Ouvrez PowerShell en tant qu'administrateur et exécutez les commandes suivantes :

```powershell
Set-ItemProperty `
  -Path "HKLM:\System\CurrentControlSet\Control\Terminal Server" `
  -Name "fDenyTSConnections" `
  -Value 0

Enable-NetFirewallRule -Group "@FirewallAPI.dll,-28752"

Set-Service TermService -StartupType Automatic
Set-Service UmRdpService -StartupType Automatic
Start-Service TermService
Start-Service UmRdpService

$services = Get-Service -Name TermService,UmRdpService
$services | Select-Object Name,Status,StartType

$termServicePid = (Get-CimInstance Win32_Service -Filter "Name='TermService'").ProcessId
$listeners = Get-NetTCPConnection -LocalPort 3389 -State Listen
$listeners | Select-Object LocalAddress,LocalPort,OwningProcess

if ($services | Where-Object { $_.Status -ne 'Running' }) {
  throw "TermService and UmRdpService must both be Running"
}
if ($listeners.OwningProcess -notcontains $termServicePid) {
  throw "The port 3389 listener does not belong to TermService"
}
"RDP listener matches TermService PID $termServicePid"
```

Vérifiez que `TermService` et `UmRdpService` affichent l'état `Running` et que la vérification de
l'écouteur correspond au PID de `TermService`. Essayez ensuite de vous connecter à nouveau avec RDP.

## Voir aussi

- [Se connecter avec SSH](/fr/public-cloud/compute/connect-ssh/)
- [Accès à la console](/fr/public-cloud/compute/console-access/)
