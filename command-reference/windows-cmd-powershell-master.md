# Windows CMD + PowerShell Master Reference

> Practice in a VM. Do not run scripts as Administrator until you read them.

## CMD vs PowerShell map

| Task | CMD | PowerShell equivalent |
|---|---|---|
| List files | `dir` | `Get-ChildItem` / `ls` |
| Current directory | `cd` | `Get-Location` / `pwd` |
| System info | `systeminfo` | `Get-ComputerInfo`, `Get-CimInstance Win32_OperatingSystem` |
| Processes | `tasklist` | `Get-Process` |
| Services | `sc query` | `Get-Service` |
| Networking | `ipconfig`, `netstat -ano`, `ping`, `tracert`, `nslookup` | `Get-NetTCPConnection`, `Resolve-DnsName`, `Test-NetConnection` |
| Users | `net user`, `whoami` | `Get-LocalUser`, `whoami /all` |
| Groups | `net localgroup administrators` | `Get-LocalGroupMember Administrators` |
| Events | `eventvwr` | `Get-WinEvent` |
| Shares | `net share` | `Get-SmbShare` |
| Firewall | `netsh advfirewall show allprofiles` | `Get-NetFirewallProfile` |
| Updates | `wmic qfe` (legacy) | `Get-HotFix` |
| Hash file | `certutil -hashfile file SHA256` | `Get-FileHash file -Algorithm SHA256` |
| Environment | `set` | `$env:PATH`, `Get-ChildItem Env:` |


## Essential PowerShell verbs

PowerShell uses `Verb-Noun` commands:

- `Get-*` read information.
- `Set-*` change configuration.
- `New-*` create.
- `Remove-*` delete (use `-WhatIf` first).
- `Start-*`/`Stop-*` control services/processes.
- `Export-*` save output.

## Inventory commands

```powershell
Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion, OsBuildNumber
Get-CimInstance Win32_LogicalDisk
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10
Get-Service | Where-Object Status -eq Running
Get-NetTCPConnection -State Listen | Sort-Object LocalPort
```

## Users/groups/security

```powershell
whoami /all
Get-LocalUser
Get-LocalGroupMember Administrators
Get-MpComputerStatus
Get-NetFirewallProfile
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10
```

## Logs

```powershell
Get-WinEvent -LogName Security -MaxEvents 20
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 10
Get-WinEvent -ListLog "*PowerShell*"
```

## Files and hashes

```powershell
Get-ChildItem C:\Lab -Recurse -File | Sort-Object Length -Descending | Select-Object -First 10
Get-FileHash C:\Lab\evidence.zip -Algorithm SHA256
Export-Csv inventory.csv -NoTypeInformation -InputObject (Get-Process)
```

## Networking

```powershell
ipconfig /all
Resolve-DnsName example.com -Type MX
Test-NetConnection example.com -Port 443
tracert example.com
```

## Remote/access awareness

- Check listening RDP/WinRM/SMB ports and firewall profiles.
- Do not expose RDP/SMB to the internet.
- Prefer VPN/gateway/ZTNA and MFA for remote admin.

## Script safety

```powershell
Get-ExecutionPolicy -List
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
.\script.ps1 -WhatIf
```

Execution policy is a safety feature, not a security boundary.

## CMD classics

```bat
dir /s /b *.txt
ipconfig /all
netstat -ano | findstr LISTENING
systeminfo | findstr /B /C:"OS Name"
certutil -hashfile file.txt SHA256
whoami /groups
```

## Study method

For every command learn: purpose, output fields, defensive use, and one safe lab example.
