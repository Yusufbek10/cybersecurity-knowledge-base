# SQLMap Defense and Reporting

## Why SQL injection exists

SQL injection occurs when untrusted input is concatenated into a SQL query and the database interprets part of that input as SQL syntax.

Example of the vulnerable pattern conceptually:

```text
query = "SELECT * FROM items WHERE id = " + userInput
```

If `userInput` contains SQL syntax, the database may change the query's logic.

## Secure coding remediation

### 1. Use parameterized queries / prepared statements

Parameters are sent separately from query structure. This is the primary fix.

### 2. Use safe ORM methods

ORMs can still be vulnerable when developers use raw queries, string interpolation, or unsafe ordering/column names.

### 3. Validate identifiers separately

Table names, column names, and `ORDER BY` fields cannot always be parameterized. Use an allowlist of accepted values.

### 4. Least-privilege database accounts

- Application account should access only required tables.
- Do not use database administrator/root/sa accounts for the web app.
- Restrict file, administrative, and command-execution privileges.

### 5. Safe error handling

Return generic errors to users; log detailed errors server-side. Database errors can reveal schema and aid exploitation.

### 6. Input validation as defense in depth

Validate numeric IDs, formats, lengths, and expected values. Validation helps but does not replace parameterized queries.

### 7. WAF is not the fix

A WAF may reduce opportunistic attacks, but it can be bypassed and does not remove the vulnerable code. Fix the query.

## Detection ideas

Defenders can look for:

- SQL syntax in query parameters, body, cookies, and headers.
- Unusual database errors returned to users.
- Repeated requests with boolean/error/time-based patterns.
- Abnormal `UNION`, `SELECT`, `SLEEP`, `BENCHMARK`, `WAITFOR`, `pg_sleep`, or comment/quote patterns.
- Sudden database CPU/time delays.
- Unusual database account queries to metadata tables.
- SQLMap-like user agents, although user agents are easy to change.
- High request volume to one parameter.
- WAF/IDS alerts correlated with application logs.

Detection should combine network, application, database, and WAF logs rather than relying only on user-agent strings.

## What a good report includes

Use the [bug bounty report template](../../templates/bug-bounty-report-template.md).

### Title example

`SQL injection in /item.php id parameter allows database query manipulation`

### Required details

- Program/scope and URL.
- Authentication/role required.
- Vulnerable parameter and HTTP method.
- Injection type if confirmed.
- Minimal reproduction steps.
- Safe proof: banner, canary, boolean difference, or controlled delay.
- Request/response evidence with cookies and secrets redacted.
- Impact and limitations.
- Root cause if known.
- Remediation with parameterized query guidance.

## Evidence discipline

Do not include:

- Dumped usernames/passwords.
- Customer records.
- Full database schema unless necessary.
- Authentication cookies.
- Server file contents.
- OS command output beyond a harmless canary.

If data access is necessary to prove severity, access the minimum amount and explain why.

## Severity considerations

Severity depends on:

- Authentication required.
- Query privileges.
- Data sensitivity.
- Whether stacked queries/file/OS features are available.
- Network exposure.
- Ability to read/write data.

A blind injection in a low-privilege read-only query may be medium; an unauthenticated injection with sensitive data access may be critical. Score honestly and avoid claiming RCE unless demonstrated.

## Retesting after fix

After remediation:

- Confirm parameterized queries are used.
- Test the same parameter with normal and malicious input.
- Verify generic error handling.
- Confirm least-privilege DB permissions.
- Add a regression test or code-review rule.
- Review nearby queries for the same pattern.
