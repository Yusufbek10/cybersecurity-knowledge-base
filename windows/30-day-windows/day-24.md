# Day 24 — Troubleshooting Method

## Goal

Event→Service→Process→Network→Permissions layers.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-WinEvent -LogName System -MaxEvents 20` | Practice in lab VM |
| `Get-Service <svc> | Format-List *` | Practice in lab VM |
| `Test-NetConnection 127.0.0.1 -Port 8080` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-WinEvent -LogName System -MaxEvents 20
Get-Service <svc> | Format-List *
Test-NetConnection 127.0.0.1 -Port 8080
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Break lab app safely.
2. Diagnose layer by layer.
3. Restore snapshot.

## Security angle

Layered troubleshooting beats guessing.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
