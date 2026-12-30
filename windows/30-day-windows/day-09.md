# Day 09 — Event Viewer and Logs

## Goal

Security/System/Application, Event IDs 4624/4625/4720, filtering.

## Commands to master

| Command | Meaning |
|---|---|
| `eventvwr.msc` | Practice in lab VM |
| `Get-WinEvent -LogName Security -MaxEvents 20` | Practice in lab VM |
| `Get-WinEvent -FilterHashtable @{LogName='Security';Id=4625} -MaxEvents 10` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
eventvwr.msc
Get-WinEvent -LogName Security -MaxEvents 20
Get-WinEvent -FilterHashtable @{LogName='Security';Id=4625} -MaxEvents 10
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Trigger failed/success logon in VM.
2. Find events by ID.
3. Export a small log sample.

## Security angle

Logs answer who/when/what.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
