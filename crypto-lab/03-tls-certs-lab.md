# TLS Certificates Lab

Inspect certificates on lab/allowed sites.

## Commands

```bash
openssl s_client -connect example.com:443 -servername example.com </dev/null | openssl x509 -noout -text | head -n 60
```

## Tasks

Find issuer, validity dates, SANs, signature algorithm. Explain chain of trust.
