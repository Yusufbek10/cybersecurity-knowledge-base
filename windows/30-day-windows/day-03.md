# Day 03 — PowerShell Basics

## Goal

Get- verb, objects, pipeline |, Format-Table/List.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-Process | Select-Object -First 5` | Practice in lab VM |
| `Get-Service | Where-Object Status -eq Running` | Practice in lab VM |
| `Get-ChildItem C:\ | Format-Table` | Practice in lab VM |
| `Get-Help Get-Process` | Practice in lab VM |
| `Get-Command *service*` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-Process | Select-Object -First 5
Get-Service | Where-Object Status -eq Running
Get-ChildItem C:\ | Format-Table
Get-Help Get-Process
Get-Command *service*
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Pipeline users->processes/services.
2. Replace cmd dir with Get-ChildItem.
3. Try Format-Table/List/Custom.

## Security angle

PowerShell thinks in objects, not text lines.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
