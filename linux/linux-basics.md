# Linux Basics

## Choose a distribution

For beginners:

- **Ubuntu Desktop:** friendly and widely documented.
- **Linux Mint:** familiar desktop experience.
- **Kali Linux:** security tools, but not required for learning Linux.
- **Debian/Ubuntu Server:** common server experience.

Install it in a VM, not as your only operating system until you are comfortable.

## Terminal fundamentals

A command often has this shape:

```bash
command [options] [arguments]
```

Examples:

```bash
ls -la /etc
grep -R "ssh" /etc/ssh
find /var/log -name "*.log"
```

## Getting help

```bash
man ls
ls --help
which nmap
type cd
```

`man` pages are detailed. Start with the **NAME**, **SYNOPSIS**, **DESCRIPTION**, and common options.

## Files and directories

```bash
pwd                 # print working directory
ls -la              # list all files with details
cd /var/log         # change directory
cd ~                # go home
cd -                # previous directory
mkdir -p a/b/c      # create nested directories
cp file file.bak    # copy
mv old new          # move/rename
rm file             # remove file
rm -r directory     # remove directory; use carefully
```

Avoid `rm -rf /` and be cautious with wildcards.

## Reading and searching

```bash
cat file.txt
less file.txt
head -n 20 file.txt
tail -n 50 file.txt
tail -f /var/log/syslog
grep "error" file.log
grep -Ri "failed" /var/log
```

## Package management

Debian/Ubuntu:

```bash
sudo apt update
sudo apt upgrade
sudo apt install nmap
sudo apt remove nmap
```

Fedora/RHEL:

```bash
sudo dnf update
sudo dnf install nmap
```

Only install packages from official repositories or sources you trust.

## Processes and services

```bash
ps aux
top
htop
kill <PID>
systemctl status ssh
systemctl restart ssh
systemctl enable ssh
journalctl -u ssh -f
```

## Text editors

Learn one terminal editor:

- `nano`: simple on-screen instructions.
- `vim`: powerful and common on servers; learn `i`, `Esc`, `:wq`, `:q!`.

## Shell basics

- Tab completion saves typing.
- Up arrow recalls commands.
- `Ctrl+C` stops a foreground process.
- `Ctrl+R` searches command history.
- `>` overwrites output; `>>` appends.
- Pipes `|` send output to another command.

Example:

```bash
cat /var/log/auth.log | grep "Failed password" | tail -n 20
```

## Practice tasks

1. Create a directory and several files.
2. Copy, rename, and delete them.
3. Search `/etc` for a configuration term.
4. Find the largest files in a directory.
5. Filter a log for failed SSH attempts.
6. Install and remove a small package.
7. Use `systemctl` to inspect a service.
