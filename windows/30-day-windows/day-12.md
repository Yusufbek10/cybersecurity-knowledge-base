# Day 12 — Windows Update and Defender

## Goal

Get-HotFix, MpCmdRun overview, signatures, scan status.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-HotFix | Sort InstalledOn -Descending | Select -First 10` | Practice in lab VM |
| `Get-MpComputerStatus` | Practice in lab VM |
| `Update-MpSignature -WhatIf (concept)` | Practice in lab VM |
| `Get-MpThreatDetection` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-HotFix | Sort InstalledOn -Descending | Select -First 10
Get-MpComputerStatus
Update-MpSignature -WhatIf (concept)
Get-MpThreatDetection
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Check patch level.
2. Check Defender real-time/signatures.
3. Explain patch priority.

## Security angle

Unpatched endpoints fail audits fast.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
