# Password Storage Lab

Why fast hashes fail for passwords.

## Concepts

Salt: unique random data per password. Slow KDF: Argon2id/bcrypt/scrypt makes guessing expensive.

## Lab concept

Use Python `hashlib.scrypt` docs to derive a key for a *lab* password in your VM. Never store real passwords hashed with MD5/SHA1.

## Tasks

1. Explain rainbow tables. 2. Show why same password needs different salts. 3. Compare verification flow.
