# Day 08 — Text Processing Pipes

## Goal

stdin/stdout/stderr, pipes, redirection, tee, xargs.

## Commands to master

| Command | Meaning |
|---|---|
| `cat file | wc -l` | Pipe output |
| `echo text > out.txt` | Overwrite redirect |
| `echo more >> out.txt` | Append redirect |
| `command 2> err.txt` | Capture stderr |
| `tee copy.txt` | Split output |
| `find . -name '*.log' | xargs grep error` | xargs to grep |
| `history` | Command history |

## Try it

```bash
cat file | wc -l
echo text > out.txt
echo more >> out.txt
command 2> err.txt
tee copy.txt
find . -name '*.log' | xargs grep error
history
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Count lines using a pipe.
2. Save output and errors separately.
3. Use xargs to search many files.

## Security angle

Pipelines are the Linux security analyst's superpower.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
