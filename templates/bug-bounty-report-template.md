# Bug Bounty Report Template

## Title

[Product/Feature] — [Vulnerability Type] — [Short Impact]

## Summary

One paragraph explaining the issue and impact.

## Severity

Suggested CVSS vector/score and reasoning.

## Scope

- Program:
- Asset:
- URL/endpoint:
- Account/role:

## Preconditions

- [ ] Test account required.
- [ ] Specific role/configuration.
- [ ] Other conditions.

## Steps to reproduce

1. ...
2. ...
3. ...

## Proof of concept

Use minimal, safe evidence. Redact secrets and personal data.

```http
POST /example HTTP/1.1
Host: target.example
```

## Expected result

What should happen if the system is secure.

## Actual result

What happened.

## Impact

Explain the security boundary crossed and what an attacker could achieve. Do not claim unproven data access or code execution.

## Root cause

File, endpoint, parameter, or design flaw if known.

## Remediation

Concrete fix or mitigation.

## Attachments

- Screenshot/video with secrets redacted.
- Request/response text.
- Canary file or callback evidence.
