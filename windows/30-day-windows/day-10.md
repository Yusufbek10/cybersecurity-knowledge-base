# Day 10 — Task Scheduler

## Goal

schtasks, Get-ScheduledTask, triggers/actions.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-ScheduledTask | Select -First 10` | Practice in lab VM |
| `schtasks /query /fo LIST /v` | Practice in lab VM |
| `Get-ScheduledTask -TaskName <lab>` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-ScheduledTask | Select -First 10
schtasks /query /fo LIST /v
Get-ScheduledTask -TaskName <lab>
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. List tasks.
2. Create harmless lab task.
3. Remove it and verify.

## Security angle

Scheduled tasks are common persistence.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
