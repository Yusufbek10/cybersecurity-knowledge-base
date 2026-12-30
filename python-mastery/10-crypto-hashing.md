# Hashing and Password Storage Concepts

hashlib examples: SHA-256 file integrity; why passwords need Argon2/bcrypt, not fast hashes.

## Learn

- Read the related concept in [Computer Science](../computer-science/README.md).
- Type every example yourself.
- Use only localhost/lab targets and synthetic files.

## Practice

1. Hash lab files; write known-answer checks; discuss salt.

## Deliverable

Commit code + notes to your lab repo. Include README, sample output (secrets redacted), and cleanup steps.

## Next

Continue to the next lesson or revisit [Command Reference](../command-reference/python-security-scripts.md).

## Starter snippet

```python
import hashlib
print(hashlib.sha256(b'lab-canary').hexdigest())
```
