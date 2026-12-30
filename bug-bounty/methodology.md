# Testing Methodology

Use a structured loop rather than random payload spraying.

## 1. Understand the application

- What is the business purpose?
- What roles exist?
- What sensitive actions and data exist?
- What trust boundaries exist: browser, API, server, database, queue, third parties?

## 2. Map requests and state

- Capture normal workflows.
- Note tokens, cookies, IDs, and state transitions.
- Identify create/read/update/delete operations.
- Find multi-step flows: password reset, checkout, invite, upload, export.

## 3. Build hypotheses

Examples:

- Can user A access user B's object by changing an ID?
- Does the server enforce role checks on every API route?
- Can a URL-fetch feature reach internal addresses?
- Is uploaded content served from a dangerous origin?
- Does a reset token remain valid after use or password change?
- Can a client-controlled price/role/status field be trusted?

## 4. Test minimally

- Change one variable at a time.
- Use unique canary values.
- Use two test accounts for authorization.
- Prefer read-only proof where possible.
- Stop after proving impact.

## 5. Validate impact

Ask:

- What can an attacker actually do?
- What preconditions are required?
- Is there a real security boundary crossed?
- Is this by design?
- Would the maintainer consider this a vulnerability?
- What is the worst safely-proven outcome?

## 6. Check for chains

A low-severity issue may chain with another:

- Open redirect + OAuth token leakage.
- XSS + sensitive action.
- IDOR + file upload.
- SSRF + internal metadata/service.
- Information disclosure + credential attack.

Only test chains within scope and without causing harm.

## 7. Report clearly

Use [`reporting.md`](reporting.md) and the [report template](../templates/bug-bounty-report-template.md).

## Common mistake

Do not report scanner output without manual validation. Scanners produce false positives and often miss business-logic flaws.
