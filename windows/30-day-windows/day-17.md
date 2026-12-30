# Day 17 — Active Directory Basics

## Goal

Domain, DC, OU, users/groups, DNS, Kerberos concept.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-ADUser -Filter * (may need RSAT)` | Practice in lab VM |
| `nltest /dsgetdc:example.local (lab)` | Practice in lab VM |
| `whoami /fqdn` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-ADUser -Filter * (may need RSAT)
nltest /dsgetdc:example.local (lab)
whoami /fqdn
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. In lab AD only: list domain users.
2. Map DC DNS records.
3. Explain Kerberos tickets.

## Security angle

AD is identity backbone.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
