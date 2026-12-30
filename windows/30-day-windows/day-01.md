# Day 01 — Windows Orientation

## Goal

Desktop, paths, Task Manager, Settings, Control Panel vs Settings.

## Commands to master

| Command | Meaning |
|---|---|
| `hostname` | Practice in lab VM |
| `whoami` | Practice in lab VM |
| `$env:USERNAME` | Practice in lab VM |
| `Get-ComputerInfo | Select-Object WindowsVersion,OsBuildNumber` | Practice in lab VM |
| `Get-Date` | Practice in lab VM |
| `explorer.exe` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
hostname
whoami
$env:USERNAME
Get-ComputerInfo | Select-Object WindowsVersion,OsBuildNumber
Get-Date
explorer.exe
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Find OS build and hostname.
2. Open Task Manager and identify startup apps.
3. Explain C:\Users vs C:\Program Files.

## Security angle

Baselines start with inventory.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
