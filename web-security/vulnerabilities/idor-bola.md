# IDOR / BOLA

## What it is

An object identifier can be changed to access another user's object without authorization.

## Common variants / contexts

Order IDs, file IDs, account IDs, API resource paths.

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

Object-level authorization on every request, ownership checks, random IDs as defense only.

## Related

- [OWASP Top 10](../owasp-top-10.md)
- [Bug bounty methodology](../../bug-bounty/methodology.md)
- [Report template](../../templates/bug-bounty-report-template.md)
