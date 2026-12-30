# Day 25 — WMI/CIM and Inventory

## Goal

Win32 classes, Get-CimInstance, remote management concept.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-CimInstance Win32_OperatingSystem` | Practice in lab VM |
| `Get-CimInstance Win32_LogicalDisk` | Practice in lab VM |
| `Get-CimInstance Win32_StartupCommand` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-CimInstance Win32_OperatingSystem
Get-CimInstance Win32_LogicalDisk
Get-CimInstance Win32_StartupCommand
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Collect OS/disk/startup inventory.
2. Explain CIM vs WMI.
3. Export inventory to CSV.

## Security angle

Inventory drives patching/security.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
