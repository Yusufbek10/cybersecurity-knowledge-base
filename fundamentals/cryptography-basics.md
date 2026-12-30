# Cryptography Basics

Cryptography protects data and identities, but it does not fix bad authorization or insecure design.

## Encoding is not encryption

- **Base64, hex, URL encoding** are reversible and provide no secrecy.
- If a token is only Base64-encoded, anyone can decode it.
- Do not call encoded secrets “encrypted.”

## Hashing

A hash maps data to a fixed-length value. Good hashes are fast to compute but should be preimage-resistant.

Uses:

- File integrity.
- Digital signatures.
- Content addressing.

Password storage is different: use a slow, memory-hard password hashing algorithm such as **Argon2id**, bcrypt, or scrypt with a unique salt. Do not use plain MD5/SHA-1/SHA-256 alone for passwords.

## Encryption

### Symmetric

One key encrypts and decrypts. Example: AES-GCM.

- Fast for large data.
- Key distribution and storage are critical.
- Use authenticated encryption modes such as GCM.

### Asymmetric

A public key encrypts or verifies; a private key decrypts or signs. Examples: RSA, ECC/Ed25519.

- Used in TLS, SSH keys, code signing, and signatures.
- Private keys must never be shared.

## TLS and certificates

TLS provides:

- Encryption.
- Integrity.
- Server authentication via certificates.

A certificate chain includes a leaf certificate, intermediates, and a trusted root. Browsers and operating systems maintain trusted root stores.

Common TLS problems:

- Expired or self-signed certificates in production.
- Missing intermediate certificates.
- Old protocols or weak cipher suites.
- Mixed HTTP/HTTPS content.
- Trusting user-installed root certificates without understanding the risk.

## Keys, salts, nonces, and IVs

- **Key:** secret used by encryption algorithms.
- **Salt:** random value for password hashing.
- **Nonce/IV:** random or unique value used with encryption modes.

Reusing an IV/nonce with the same key can break confidentiality or integrity. Follow library guidance; do not invent custom cryptography.

## Signatures and tokens

A digital signature proves that data was signed by the holder of a private key and was not changed.

JWTs are often signed, but:

- A JWT is not encrypted unless JWE is used.
- Anyone can decode the payload.
- Never put secrets in a JWT.
- Validate the signature, algorithm, issuer, audience, and expiration.

See [API and auth security](../web-security/api-security.md).

## Common mistakes

- Hard-coding keys in source code or frontend bundles.
- Using ECB mode or custom encryption.
- Storing passwords with unsalted fast hashes.
- Logging secrets, tokens, or full card data.
- Reusing keys across environments.
- Assuming HTTPS hides the destination from DNS or network metadata.
- Trusting client-side hashing as a replacement for server-side password hashing.

## Safe lab exercises

- Hash a test password with Argon2/bcrypt and compare with unsalted MD5 conceptually.
- Inspect a TLS certificate in a browser.
- Decode a non-sensitive JWT at `jwt.io` or locally with Base64.
- Use Wireshark to observe that TLS encrypts application data but DNS/SNI metadata may still be visible.
