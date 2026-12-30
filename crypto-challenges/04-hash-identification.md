# Challenge 4 — Hash Identification

Recognize hash formats by length/charset; do not crack real hashes.

## Task

Sample MD5-length hex: `5d41402abc4b2a76b9719d911017c592` (this is MD5 of 'hello' — md5 is for integrity demos only, never passwords).

```python
import hashlib
print(hashlib.sha256(b'lab').hexdigest())
```

## Check

Your output should match the lab flag format `flag{...}`. Write how you solved it and a defense note.
