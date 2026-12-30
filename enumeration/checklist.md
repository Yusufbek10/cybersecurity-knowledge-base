# Enumeration Checklist

Use this as a structured note sheet. Do not run every active check unless scope allows.

## Scope and authorization

- [ ] Target is in scope.
- [ ] Active scanning is allowed.
- [ ] Rate limits/windows are known.
- [ ] Test accounts are approved.
- [ ] Emergency contact/stop process is known.

## Passive

- [ ] Organization/brands/acquisitions mapped.
- [ ] Domains and subdomains collected.
- [ ] Certificate transparency reviewed.
- [ ] DNS records saved.
- [ ] ASN/IP/cloud ranges identified.
- [ ] Public code/docs/status pages reviewed.
- [ ] People/roles/technologies documented.

## DNS

- [ ] A/AAAA/MX/TXT/NS/SOA records reviewed.
- [ ] Subdomain sources merged and deduplicated.
- [ ] Dangling CNAMEs checked.
- [ ] DNS security controls noted.

## Network

- [ ] Live hosts identified.
- [ ] Common ports scanned.
- [ ] Service/version detection completed.
- [ ] NSE default scripts reviewed in lab/scope.
- [ ] Output saved with timestamps.

## Web

- [ ] HTTP services screenshotted/recorded.
- [ ] Headers/cookies/frameworks noted.
- [ ] Robots/sitemap/well-known reviewed.
- [ ] Content discovery performed at safe rate.
- [ ] Vhosts considered.
- [ ] JavaScript endpoints extracted.
- [ ] Error pages and redirects reviewed.

## API

- [ ] API base URLs/versions listed.
- [ ] OpenAPI/GraphQL docs checked if allowed.
- [ ] Endpoint/auth matrix created.
- [ ] Two-account authorization tests planned.

## Windows/AD

- [ ] SMB/LDAP/RPC exposure noted.
- [ ] Domain/DC names recorded.
- [ ] Shares and groups enumerated only with permission.
- [ ] Defensive logs considered.

## Cloud

- [ ] Cloud provider/regions identified.
- [ ] Public storage/management ports reviewed.
- [ ] IAM/logging status noted.
- [ ] No data downloaded beyond proof.

## Reporting

- [ ] Raw outputs stored safely.
- [ ] Findings separated from assumptions.
- [ ] False positives marked.
- [ ] Sensitive data redacted.
- [ ] Next validation steps listed.
