# Day 14 — Archives and Compression

## Goal

tar, gzip, zip, checksum verification.

## Commands to master

| Command | Meaning |
|---|---|
| `tar -czf backup.tar.gz dir` | Create tar.gz |
| `tar -xzf backup.tar.gz` | Extract |
| `gzip file` | Compress |
| `gzip -d file.gz` | Decompress |
| `zip -r out.zip dir` | Zip |
| `sha256sum file` | Checksum |
| `sha256sum -c sums.txt` | Verify checksum |

## Try it

```bash
tar -czf backup.tar.gz dir
tar -xzf backup.tar.gz
gzip file
gzip -d file.gz
zip -r out.zip dir
sha256sum file
sha256sum -c sums.txt
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Archive your lab folder.
2. Verify checksum after copy.
3. Extract into a new folder.

## Security angle

Backup/transfer integrity depends on archives and hashes.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
