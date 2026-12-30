# Day 21 — Browser and Endpoint Hygiene

## Goal

Updates, extensions, downloads, macros, SmartScreen.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-ItemProperty 'HKLM:\...\Policies' (concept)` | Practice in lab VM |
| `msinfo32` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-ItemProperty 'HKLM:\...\Policies' (concept)
msinfo32
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Review startup/extensions.
2. Explain macro risk.
3. Check browser update/version.

## Security angle

Users are endpoints too.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
