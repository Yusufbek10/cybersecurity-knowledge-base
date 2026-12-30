# Day 29 — Incident Triage Exercise

## Goal

Preserve logs, identify account/process, contain, recover.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-WinEvent -LogName Security -MaxEvents 50` | Practice in lab VM |
| `Get-Process` | Practice in lab VM |
| `netstat -ano` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-WinEvent -LogName Security -MaxEvents 50
Get-Process
netstat -ano
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Simulate suspicious process in VM.
2. Timeline events.
3. Document containment steps.

## Security angle

Triage is evidence-first.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
