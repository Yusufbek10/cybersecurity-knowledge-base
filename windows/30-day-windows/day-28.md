# Day 28 — Security Monitoring

## Goal

Failed logons, new services/tasks/users, Defender alerts.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-WinEvent -FilterHashtable @{LogName='Security';Id=4720,4732}` | Practice in lab VM |
| `Get-ScheduledTask` | Practice in lab VM |
| `Get-MpThreatDetection` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-WinEvent -FilterHashtable @{LogName='Security';Id=4720,4732}
Get-ScheduledTask
Get-MpThreatDetection
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Hunt for persistence locations.
2. Write 3 detection ideas.
3. Timeline a lab change.

## Security angle

Baselines make anomalies visible.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
