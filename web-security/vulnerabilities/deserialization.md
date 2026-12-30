# Insecure Deserialization

## What it is

Untrusted serialized data is reconstructed into objects and can alter logic or execute code.

## Common variants / contexts

Java/Python/PHP/.NET serialized objects, pickle, viewstate, gadget chains.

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

Avoid deserializing untrusted data, use safe data formats, integrity checks, allowlists, sandboxing.

## Related

- [OWASP Top 10](../owasp-top-10.md)
- [Bug bounty methodology](../../bug-bounty/methodology.md)
- [Report template](../../templates/bug-bounty-report-template.md)
