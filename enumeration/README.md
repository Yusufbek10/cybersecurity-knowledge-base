# Enumeration and Reconnaissance

Enumeration is the structured process of identifying hosts, services, accounts, resources, technologies, endpoints, and relationships in an environment. It comes before exploitation and should be quiet, documented, and strictly scoped.

![Bug bounty workflow](../assets/diagrams/bug-bounty-workflow.svg)

## Legal boundary

- Passive research on public information is generally lower risk, but still follow platform terms and privacy expectations.
- Active scanning, service enumeration, directory brute forcing, LDAP/SMB/RPC queries, and cloud probing require explicit authorization.
- Use isolated labs, CTF/HTB/TryHackMe machines, or bug-bounty programs whose scope includes the target.
- Do not enumerate real user data, download databases, or access shares/files beyond minimal proof.

## Guides

1. [Passive and OSINT enumeration](passive-osint.md)
2. [DNS enumeration](dns-enumeration.md)
3. [Network and service enumeration](network-enumeration.md)
4. [Web enumeration](web-enumeration.md)
5. [API enumeration](api-enumeration.md)
6. [Windows and Active Directory enumeration](windows-ad-enumeration.md)
7. [Cloud enumeration](cloud-enumeration.md)
8. [People and organization OSINT](people-organization-osint.md)
9. [Port and service reference](port-service-reference.md)
10. [Enumeration checklist](checklist.md)
11. [Enumeration report template](enumeration-report-template.md)

## Recon vs enumeration

| Phase | Goal | Examples |
|---|---|---|
| Passive recon | Collect public information without touching the target | DNS history, CT logs, code repos, company sites, job posts |
| Active enumeration | Interact with authorized systems to map services | DNS queries, port scans, HTTP crawling, SMB/LDAP queries |
| Vulnerability validation | Confirm a suspected issue safely | Minimal request, canary, version check, negative control |

## Output discipline

Record:

- Source of each finding.
- Timestamp and timezone.
- Command or query used.
- Target scope.
- Raw output location.
- False positives and assumptions.
- What was **not** tested.

Use the [enumeration report template](enumeration-report-template.md).

## Related sections

- [Bug bounty recon](../bug-bounty/recon.md)
- [Networking tools](../networking/network-tools.md)
- [Web security](../web-security/README.md)
- [OSINT resources](../resources/osint-resources.md)
