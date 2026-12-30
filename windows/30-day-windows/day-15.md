# Day 15 — PowerShell Scripting II: Files/Reports

## Goal

CSV export, loops, inventory script.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-Process | Export-Csv processes.csv -NoTypeInformation` | Practice in lab VM |
| `Import-Csv processes.csv | Select -First 3` | Practice in lab VM |
| `foreach ($f in Get-ChildItem) { $f.Name }` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-Process | Export-Csv processes.csv -NoTypeInformation
Import-Csv processes.csv | Select -First 3
foreach ($f in Get-ChildItem) { $f.Name }
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Export process inventory to CSV.
2. Import and filter it.
3. Write dated inventory file.

## Security angle

Automation creates evidence.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
