# Hashing Lab

Understand hashes with local files.

## Commands

```bash
sha256sum lab.txt
md5sum lab.txt  # legacy, learn why weak
python3 -c "import hashlib; print(hashlib.sha256(b'lab').hexdigest())"
```

## Tasks

1. Hash a file. 2. Change one character. 3. Compare new hash. 4. Explain collision resistance conceptually.

## Security angle

Hashes prove integrity if generated over trusted data. A hash alone does not prove who created the file.
