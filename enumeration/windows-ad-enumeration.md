# Windows and Active Directory Enumeration

This page is for isolated Windows/AD labs and authorized internal assessments. It focuses on mapping and defense, not credential theft or exploitation.

## Basic host enumeration

On an authorized Windows host:

```powershell
hostname
whoami /all
ipconfig /all
Get-LocalUser
Get-LocalGroupMember Administrators
Get-Service
Get-NetTCPConnection -State Listen
```

## SMB enumeration

SMB can reveal shares and configuration. In a lab:

```bash
nmap -p 139,445 --script smb-os-discovery,smb-security-mode <lab-host>
smbclient -L //<lab-host>/ -U <lab-user>
```

Do not access shares or files without authorization.

## LDAP enumeration

Active Directory uses LDAP for directory data. Authorized queries may identify:

- Domain naming contexts.
- Users and groups.
- Computers.
- Group Policy objects.
- Service principal names.

Example tool families: `ldapsearch`, `enum4linux-ng`, BloodHound collectors. Use them only in a lab or with explicit internal-testing permission.

## What to map in AD

- Domain and forest structure.
- Domain controllers.
- Privileged groups.
- Service accounts.
- Trusts.
- GPOs.
- SMB shares.
- DNS zones.
- Certificate services if present.

## Defensive observations

Blue teams should monitor:

- Large LDAP queries.
- Unusual SMB share enumeration.
- Many Kerberos TGS requests.
- RPC/SAMR enumeration.
- New tools or scripts on endpoints.
- Failed authentication across many accounts/hosts.

## Hardening context

- Restrict SMB/RDP/WinRM to management networks.
- Disable legacy protocols where possible.
- Use least-privilege accounts.
- Audit privileged group membership.
- Protect domain controllers and backups.
- Deploy MFA and tiered administration.

See [Active Directory basics](../windows/active-directory.md) and [Windows logging](../windows/forensics-basics.md).
