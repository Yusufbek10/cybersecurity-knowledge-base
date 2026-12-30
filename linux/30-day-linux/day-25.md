# Day 25 — Python on Linux

## Goal

venv, pip, scripts, requests, pathlib, argparse.

## Commands to master

| Command | Meaning |
|---|---|
| `python3 --version` | Version |
| `python3 -m venv .venv` | Environment |
| `pip list` | Packages |
| `python3 script.py --help` | CLI help |
| `jq --version` | JSON tool |

## Try it

```bash
python3 --version
python3 -m venv .venv
pip list
python3 script.py --help
jq --version
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Create venv and install requests.
2. Run a localhost header-check script.
3. Parse JSON with jq.

## Security angle

Python turns manual tasks into repeatable tools.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
