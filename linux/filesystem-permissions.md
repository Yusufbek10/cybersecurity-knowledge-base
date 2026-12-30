# Linux Filesystem and Permissions

## Important directories

| Path | Purpose |
|---|---|
| `/` | Root of the filesystem |
| `/home/<user>` | User files and settings |
| `/root` | Root user's home |
| `/etc` | System and service configuration |
| `/var/log` | Log files |
| `/var/lib` | Persistent application data |
| `/tmp` | Temporary files, often cleared on reboot |
| `/usr/bin`, `/usr/sbin` | Installed commands and system administration tools |
| `/opt` | Optional third-party software |
| `/proc` | Virtual filesystem for processes/kernel state |
| `/sys` | Virtual filesystem for devices/kernel objects |

## Permission notation

Example:

```text
-rwxr-xr-- 1 alice devs script.sh
```

- First character: `-` file, `d` directory, `l` symlink.
- User permissions: `rwx`.
- Group permissions: `r-x`.
- Others: `r--`.

Permissions:

- `r` read.
- `w` write.
- `x` execute for files; enter/search for directories.

## Numeric permissions

| Number | Meaning |
|---|---|
| 4 | read |
| 2 | write |
| 1 | execute |

Common examples:

- `644`: owner read/write; group/others read.
- `755`: owner read/write/execute; group/others read/execute.
- `600`: owner read/write only.
- `700`: owner read/write/execute only.

```bash
chmod 600 secret.txt
chmod 755 script.sh
chmod u+x script.sh
```

## Ownership

```bash
chown alice:devs file.txt
chown -R alice:devs project/
chgrp devs shared/
```

## umask

`umask` controls default permissions for newly created files. A common value is `022`, resulting in files `644` and directories `755`.

## Special permissions

- **SetUID (`s` on user):** runs with file owner's privileges; dangerous if misused.
- **SetGID (`s` on group/directory):** group context inheritance.
- **Sticky bit (`t` on directory):** users can delete only their own files, common on `/tmp`.

## Root and sudo

- `root` has broad system control.
- `sudo` lets an authorized user run a command as root or another user.
- Use `sudo -l` to list allowed commands.
- Do not run entire unknown scripts with `sudo` without reading them.

## Finding permission problems

```bash
find /home -perm -o+w -type f 2>/dev/null
find / -perm -4000 -type f 2>/dev/null
ls -la /etc/ssh
```

The second command finds SetUID binaries; investigate unexpected entries rather than assuming they are malicious.

## Safe lab exercise

1. Create a user and shared group.
2. Create a shared directory with group ownership.
3. Set permissions so group members can read/write but others cannot.
4. Create a file with `600` and verify another user cannot read it.
5. Explain why a private SSH key should be `600`.
