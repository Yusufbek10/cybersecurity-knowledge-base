# Reporting

A clear report reduces triage time and improves your reputation.

## Report structure

1. **Title:** product + vulnerability + impact.
2. **Summary:** one paragraph.
3. **Severity:** suggested CVSS and reasoning.
4. **Preconditions:** account role, configuration, scope.
5. **Steps to reproduce:** numbered and minimal.
6. **Proof:** request/response, screenshot, or canary evidence.
7. **Impact:** what an attacker can achieve.
8. **Root cause:** file/endpoint/parameter if known.
9. **Remediation:** concrete fix.
10. **Timeline:** if coordinated disclosure.

## Writing style

- Be factual and concise.
- Do not threaten or pressure triagers.
- Do not include unrelated vulnerabilities in one report unless they form a chain.
- Redact secrets, personal data, and unrelated user data.
- Include enough detail for someone else to reproduce.
- Acknowledge uncertainty.

## Evidence quality

Good evidence:

- Shows the vulnerable request and response.
- Uses synthetic data or your own accounts.
- Includes timestamps and URLs.
- Demonstrates impact without excessive data access.
- Includes a negative control when useful.

## Severity honesty

A reflected XSS on a static page may be low. An IDOR exposing other users' private data may be high. Do not inflate severity with theoretical chains that were not demonstrated.

## After submission

- Respond promptly to questions.
- Do not publicly disclose before approval.
- Track duplicates and learn from resolution.
- If fixed, review the patch for incomplete fixes or variants only within policy.

Use [`../templates/bug-bounty-report-template.md`](../templates/bug-bounty-report-template.md).
