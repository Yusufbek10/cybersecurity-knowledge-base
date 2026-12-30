# Day 01 — Meet the Terminal

## Goal

What a shell is, prompt, TTY, multitasking, help system.

## Commands to master

| Command | Meaning |
|---|---|
| `pwd` | Print working directory |
| `whoami` | Current user |
| `hostname` | Machine name |
| `date` | System date/time |
| `uname -a` | Kernel/system info |
| `man ls` | Manual page for ls |
| `ls --help` | Built-in help |
| `clear` | Clear screen |
| `exit` | Leave shell |

## Try it

```bash
pwd
whoami
hostname
date
uname -a
man ls
ls --help
clear
exit
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Open a VM terminal. Run every command and write what each output means.
2. Use `man` for `ls`, `cd`, `pwd`.
3. Screenshot/record terminal output in a lab note.

## Security angle

Every security task starts by identifying host, user, time, and OS version.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
