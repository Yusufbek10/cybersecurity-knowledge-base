# Day 18 — Group Policy Concepts

## Goal

GPO links, gpupdate, gpresult, password/audit policies.

## Commands to master

| Command | Meaning |
|---|---|
| `gpupdate /force (lab)` | Practice in lab VM |
| `gpresult /h report.html` | Practice in lab VM |
| `rsop.msc` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
gpupdate /force (lab)
gpresult /h report.html
rsop.msc
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Generate gpresult report.
2. Explain User vs Computer policy.
3. Never force policy on prod casually.

## Security angle

GPO scales settings—or mistakes.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
