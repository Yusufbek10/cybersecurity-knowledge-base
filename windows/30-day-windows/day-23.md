# Day 23 — Windows Hardening II

## Goal

Audit policy, PowerShell logging, attack surface reduction concepts.

## Commands to master

| Command | Meaning |
|---|---|
| `auditpol /get /category:*` | Practice in lab VM |
| `Get-WinEvent -ListLog '*PowerShell*'` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
auditpol /get /category:*
Get-WinEvent -ListLog '*PowerShell*'
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Check audit policy.
2. Enable process creation in lab.
3. Review PowerShell logs.

## Security angle

Logging enables detection.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
