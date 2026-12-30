# Day 06 — Processes and Services

## Goal

Get-Process, Stop/Start-Service caution, WMI/CIM.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-Process | Sort-Object CPU -Descending | Select -First 10` | Practice in lab VM |
| `Get-CimInstance Win32_Process | Select Name,ProcessId,ExecutablePath` | Practice in lab VM |
| `Get-Service WinRM` | Practice in lab VM |
| `Get-CimInstance Win32_Service | Select Name,State,StartMode` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-Process | Sort-Object CPU -Descending | Select -First 10
Get-CimInstance Win32_Process | Select Name,ProcessId,ExecutablePath
Get-Service WinRM
Get-CimInstance Win32_Service | Select Name,State,StartMode
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Identify a process path.
2. Check a service startup type.
3. Explain process vs service.

## Security angle

Persistence hides in services.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
