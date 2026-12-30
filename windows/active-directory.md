# Active Directory Basics

Active Directory (AD) is a directory service used in many Windows enterprise networks. It centralizes identity, authentication, policy, and resource access.

## Core components

- **Domain Controller (DC):** server that runs AD DS and answers authentication requests.
- **Domain:** administrative boundary containing users, computers, groups, and policies.
- **Forest:** one or more domains with a shared schema and trust structure.
- **Organizational Unit (OU):** container for users/computers and Group Policy.
- **User account:** identity for a person or service.
- **Computer account:** identity for a domain-joined machine.
- **Group:** simplifies permissions.
- **Group Policy Object (GPO):** central configuration and security policy.
- **DNS:** required for AD location and service discovery.

## Authentication concepts

- **Kerberos** is the default domain authentication protocol.
- A user requests a Ticket Granting Ticket (TGT), then service tickets.
- **NTLM** remains in some legacy scenarios.
- Domain controllers validate credentials and issue tickets.

## Common AD security groups

- Domain Admins.
- Enterprise Admins.
- Administrators.
- Account Operators.
- Backup Operators.
- Remote Desktop Users.

Membership in privileged groups should be minimal and audited.

## Defensive priorities

- Tiered administrative accounts; do not browse email or the web with Domain Admin.
- MFA for privileged and remote access.
- Regular privileged-group review.
- Disable inactive accounts.
- Protect domain controllers and backups.
- Monitor DC logons, replication, and GPO changes.
- Patch DCs and management systems.
- Use LAPS or equivalent for local administrator passwords.

## Common attack categories to study later

This repository does not provide step-by-step AD attack commands, but learners should know the defensive concepts:

- Credential theft and reuse.
- Kerberos ticket abuse.
- Over-permissioned service accounts.
- Unconstrained delegation.
- Weak passwords and password spraying.
- Lateral movement through SMB/RDP/WinRM.
- GPO or ACL abuse.

Study these through authorized labs such as Hack The Box, TryHackMe, or a local AD lab.

## Lab idea

Build a small AD lab with:

1. One Windows Server DC.
2. One Windows 10/11 client.
3. A domain user and an admin user.
4. A shared folder.
5. A GPO setting such as password policy or audit policy.

Take snapshots before experiments.
