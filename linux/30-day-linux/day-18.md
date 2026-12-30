# Day 18 — Shell Scripting I

## Goal

Variables, quoting, arguments, conditionals, loops.

## Commands to master

| Command | Meaning |
|---|---|
| `echo "$HOME"` | Variable |
| `read name` | Prompt input |
| `./script.sh arg1` | Positional args |
| `if [ -f file ]; then echo yes; fi` | Condition |
| `for f in *.txt; do echo $f; done` | Loop |
| `set -e` | Exit on error (careful) |

## Try it

```bash
echo "$HOME"
read name
./script.sh arg1
if [ -f file ]; then echo yes; fi
for f in *.txt; do echo $f; done
set -e
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Write a script that lists files and counts them.
2. Use an argument for a directory.
3. Add error handling.

## Security angle

Quoting bugs cause command injection in scripts.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
