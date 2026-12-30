# Day 11 — Windows Firewall

## Goal

Profiles, Get-NetFirewallRule, inbound/outbound, logging concept.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-NetFirewallProfile` | Practice in lab VM |
| `Get-NetFirewallRule | Select -First 10` | Practice in lab VM |
| `New-NetFirewallRule -DisplayName 'Lab HTTP' -Direction Inbound -LocalPort 8080 -Protocol TCP -Action Allow` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-NetFirewallProfile
Get-NetFirewallRule | Select -First 10
New-NetFirewallRule -DisplayName 'Lab HTTP' -Direction Inbound -LocalPort 8080 -Protocol TCP -Action Allow
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Snapshot VM first.
2. Allow lab port temporarily.
3. Remove rule and verify.

## Security angle

Firewall = default deny mindset.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
