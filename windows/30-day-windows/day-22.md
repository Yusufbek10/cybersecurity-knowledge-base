# Day 22 — Windows Hardening I

## Goal

Accounts, Defender, firewall, BitLocker, updates.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-LocalGroupMember Administrators` | Practice in lab VM |
| `Get-BitLockerVolume (may need admin)` | Practice in lab VM |
| `Get-NetFirewallProfile` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-LocalGroupMember Administrators
Get-BitLockerVolume (may need admin)
Get-NetFirewallProfile
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Baseline checklist.
2. Verify standard user daily use.
3. Explain BitLocker recovery keys.

## Security angle

Hardening is layered.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
