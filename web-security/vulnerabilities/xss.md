# Cross-Site Scripting (XSS)

## What it is

Untrusted input is included in a web page or executed by the browser.

## Common variants / contexts

Reflected, stored, and DOM-based XSS.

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

Input validation, context-aware output encoding, CSP, safe templating, HttpOnly cookies.

## Related

- [OWASP Top 10](../owasp-top-10.md)
- [Bug bounty methodology](../../bug-bounty/methodology.md)
- [Report template](../../templates/bug-bounty-report-template.md)
