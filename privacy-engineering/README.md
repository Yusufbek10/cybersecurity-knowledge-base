# Privacy Engineering

Privacy is designed into systems, not added after data collection.

## Data map exercise

For a lab app, list:

| Data | Why needed? | Stored where? | Retention | Access | Sharing |
|---|---|---|---|---|---|

## Controls

- Minimize collection.
- Redact secrets/PII from logs.
- Encrypt sensitive data.
- Separate identifiers from content where possible.
- Honor deletion/export rights processes.
- Review third-party SDKs/analytics.

## Developer checklist

- [ ] No passwords/tokens in logs.
- [ ] Error messages do not leak PII.
- [ ] Test data is synthetic.
- [ ] Backups encrypted and access-controlled.
- [ ] Retention/deletion documented.

## Related

- [Data privacy](../data-privacy/README.md)
- [Compliance](../compliance/README.md)
