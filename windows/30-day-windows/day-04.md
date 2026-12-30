# Day 04 — Files and Folders

## Goal

New-Item, Copy-Item, Move-Item, Remove-Item safety, Test-Path.

## Commands to master

| Command | Meaning |
|---|---|
| `New-Item -ItemType Directory lab` | Practice in lab VM |
| `Set-Content lab\a.txt 'hello'` | Practice in lab VM |
| `Get-Content lab\a.txt` | Practice in lab VM |
| `Copy-Item lab\a.txt lab\b.txt` | Practice in lab VM |
| `Remove-Item lab\b.txt -WhatIf` | Practice in lab VM |
| `Test-Path lab\a.txt` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
New-Item -ItemType Directory lab
Set-Content lab\a.txt 'hello'
Get-Content lab\a.txt
Copy-Item lab\a.txt lab\b.txt
Remove-Item lab\b.txt -WhatIf
Test-Path lab\a.txt
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Create file tree.
2. Use -WhatIf before deleting.
3. Search files recursively.

## Security angle

Recycle/WhatIf prevents accidents.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
