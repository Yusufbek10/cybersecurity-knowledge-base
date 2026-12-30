# Ethics, Legal Use, and Responsible Testing

This repository contains educational security information. It may describe vulnerabilities, tools, and testing methods. That information is only acceptable when used legally, ethically, and safely.

## Core rules

1. **Get explicit permission before testing.**
   - Your own systems: allowed if you own or administer them.
   - Employer systems: follow written policy and scope.
   - Bug bounty programs: follow the program policy, scope, rules of engagement, and safe-harbor terms.
   - Any other system: do not scan, probe, log into, or attack it.

2. **Stay inside scope.**
   - Scope includes domains, subdomains, IP ranges, applications, APIs, mobile apps, and test accounts.
   - If an asset is not listed, assume it is out of scope.
   - If scope is unclear, ask the program or system owner.

3. **Do not harm availability.**
   - No denial-of-service, resource exhaustion, stress testing, or aggressive scanning unless explicitly allowed.
   - Use low-rate, manual validation when possible.

4. **Protect data.**
   - Do not download, copy, screenshot, or retain more data than necessary to prove impact.
   - Do not access other users' accounts or data.
   - If you accidentally find sensitive data, stop, document minimally, and report it.

5. **Do not persist or expand access.**
   - No backdoors, webshells, persistence mechanisms, credential dumping beyond proof, lateral movement, or data exfiltration.
   - A proof-of-concept should demonstrate the issue with the smallest possible action.

6. **Do not disclose before permission.**
   - Follow the program's disclosure policy.
   - For CVEs and GitHub Security Advisories, do not publish exploit details before the maintainer's embargo or patch release unless the policy explicitly allows it.
   - Do not post private reports, emails, tokens, customer data, or internal URLs.

7. **Do not use stolen, cracked, or pirated material.**
   - Avoid cracked courses, leaked credentials, pirated tools, and unknown Telegram files.
   - Verify software downloads from official sources or trusted package managers.

8. **Document honestly.**
   - Distinguish proven impact from theory.
   - Include negative controls and preconditions.
   - Do not exaggerate severity or claim code execution/data access you did not demonstrate.

## Safe proof-of-concept principles

A good PoC should be:

- **Minimal:** proves the issue with one request, file, or command.
- **Reversible:** does not destroy data or leave persistence.
- **Private:** runs against localhost, an isolated lab, or authorized test accounts.
- **Non-destructive:** uses canary files, synthetic data, and harmless markers.
- **Documented:** includes steps, expected result, actual result, and remediation.

Examples of safe markers:

- A unique canary string such as `security-test-<random-id>`.
- A local callback server you control.
- A test file you create and delete.
- A screenshot with secrets and personal data redacted.

## Unsafe actions without explicit authorization

These are generally illegal or contract-violating:

- Port scanning or vulnerability scanning third-party networks.
- Brute-forcing logins.
- Testing SQL injection, XSS, SSRF, file upload, or path traversal on random websites.
- Accessing an API or account because an ID is guessable.
- Running malware, ransomware, or credential stealers outside an isolated lab.
- Publishing stolen data or private communications.

## If you are unsure

Ask first. Use the program's security contact, bug-bounty platform, or system owner. It is better to ask a cautious question than to commit a crime or damage trust.

## Responsible disclosure template

See [`templates/cve-advisory-template.md`](templates/cve-advisory-template.md) and [`templates/bug-bounty-report-template.md`](templates/bug-bounty-report-template.md).
