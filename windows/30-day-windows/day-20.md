# Day 20 — SMB and File Sharing

## Goal

Shares, permissions share vs NTFS, SMB signing.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-SmbShare` | Practice in lab VM |
| `Get-SmbSession (admin)` | Practice in lab VM |
| `net share` | Practice in lab VM |
| `icacls C:\Lab` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-SmbShare
Get-SmbSession (admin)
net share
icacls C:\Lab
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. List shares.
2. Explain share+NTFS effective access.
3. Disable guest access concept.

## Security angle

Effective permission = intersection.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
