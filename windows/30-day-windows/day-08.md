# Day 08 — Registry Basics

## Goal

HKLM/HKCU, reg query/add caution, Run keys concept.

## Commands to master

| Command | Meaning |
|---|---|
| `reg query HKCU\Software\Microsoft\Windows\CurrentVersion\Run` | Practice in lab VM |
| `reg query HKLM\Software\Microsoft\Windows\CurrentVersion\Run` | Practice in lab VM |
| `Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Run'` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
reg query HKCU\Software\Microsoft\Windows\CurrentVersion\Run
reg query HKLM\Software\Microsoft\Windows\CurrentVersion\Run
Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Run'
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. List Run keys (read-only).
2. Explain persistence via Run keys.
3. Never edit registry without backup.

## Security angle

Registry is config + persistence evidence.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
