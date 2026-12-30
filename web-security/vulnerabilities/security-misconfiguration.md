# Security Misconfiguration

## What it is

Insecure defaults or exposed settings increase risk.

## Common variants / contexts

Debug mode, default credentials, open admin panels, verbose errors, missing headers, permissive CORS.

## Safe lab validation

Use an intentionally vulnerable application or a local test account. Prove the smallest possible impact:

- Use a unique canary string.
- Do not access real user data.
- Do not run destructive commands.
- Stop after demonstrating the issue.

## What to document

- Endpoint or screen.
- Preconditions and account role.
- Minimal reproduction steps.
- Request/response or screenshot with secrets redacted.
- Impact and limitations.
- Suggested remediation.

## Detection and defense

Hardening baselines, configuration review, remove samples/default accounts, automated checks.

## Related

- [OWASP Top 10](../owasp-top-10.md)
- [Bug bounty methodology](../../bug-bounty/methodology.md)
- [Report template](../../templates/bug-bounty-report-template.md)
