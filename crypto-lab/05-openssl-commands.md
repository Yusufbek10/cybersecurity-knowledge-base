# OpenSSL Command Lab

Useful read-only inspection commands.

## Commands

```bash
openssl version
openssl x509 -in cert.pem -noout -subject -issuer -dates -ext subjectAltName
openssl dgst -sha256 file.txt
openssl rand -hex 16
```

## Safety

Never share private keys. Generate keys only in labs and protect them like passwords.
