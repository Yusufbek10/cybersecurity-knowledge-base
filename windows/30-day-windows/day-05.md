# Day 05 — Users and Groups (Local)

## Goal

Get-LocalUser/Group, SID concept, Administrators review.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-LocalUser` | Practice in lab VM |
| `Get-LocalGroup` | Practice in lab VM |
| `Get-LocalGroupMember Administrators` | Practice in lab VM |
| `whoami /groups` | Practice in lab VM |
| `net user` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-LocalUser
Get-LocalGroup
Get-LocalGroupMember Administrators
whoami /groups
net user
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. List admins.
2. Explain local vs domain accounts.
3. Find disabled accounts.

## Security angle

Stale admins are a top risk.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
