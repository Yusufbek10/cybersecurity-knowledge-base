# Day 13 — PowerShell Objects Deep Dive

## Goal

Where-Object, Select, Sort, Group, Measure, ForEach.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-Process | Where-Object CPU -gt 10` | Practice in lab VM |
| `Get-Service | Group-Object Status` | Practice in lab VM |
| `Get-ChildItem -Recurse -File | Measure-Object Length -Sum` | Practice in lab VM |
| `'a','b' | ForEach-Object { $_.ToUpper() }` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-Process | Where-Object CPU -gt 10
Get-Service | Group-Object Status
Get-ChildItem -Recurse -File | Measure-Object Length -Sum
'a','b' | ForEach-Object { $_.ToUpper() }
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Count services by status.
2. Find largest files.
3. Transform strings in pipeline.

## Security angle

Pipelines are PowerShell's superpower.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
