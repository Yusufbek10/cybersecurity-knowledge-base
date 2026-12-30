# Day 19 — Shell Scripting II: Safe Automation

## Goal

Functions, pipelines, logging, dry-run, idempotency.

## Commands to master

| Command | Meaning |
|---|---|
| `log() { echo "[$(date +%T)] $*"; }` | Function pattern |
| `myscript --dry-run` | Dry-run flag pattern |
| `tee -a lab.log` | Log while displaying |
| `find . -type f | wc -l` | Count safely |

## Try it

```bash
log() { echo "[$(date +%T)] $*"; }
myscript --dry-run
tee -a lab.log
find . -type f | wc -l
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Convert Day 18 script into functions.
2. Add --dry-run mode.
3. Log actions to a file.

## Security angle

Automation must be safe, repeatable, and auditable.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
