# Cross-Site Scripting (XSS) — Lab

## What it is

Untrusted input reaches a browser execution context and runs as script in a victim's session.

## Lab setup

Run OWASP Juice Shop or WebGoat locally (127.0.0.1). Use a lab browser profile. Never test stored XSS against real users.

## Benign canary tests (lab only)

`<script>alert(1)</script>`
`<img src=x onerror=alert(1)>`
`LAB-CANARY-12345`

Use these only against the lab target above. Replace hosts/parameters with your lab values.

## Steps

1. Find a reflected search/comment field.
2. Submit a benign canary string and observe encoding.
3. Submit a lab alert payload and confirm execution context (reflected vs stored vs DOM).
4. Test in another lab account/session to check persistence.
5. Record request/response and screenshot with secrets redacted.

## What secure behavior looks like

- Input is treated as data, not code/query/path/URL instruction.
- Other users' objects remain inaccessible.
- Errors are generic.
- Logs show the attempt without leaking secrets.

## Detection ideas

Look for script-like strings, event handlers, and javascript: URLs in reflected/stored content; alert on unexpected script execution in lab telemetry.

## Fix

Context-aware output encoding, safe templating, CSP as defense-in-depth, HttpOnly cookies, validate input.

## References

- PortSwigger XSS Cheat Sheet: https://portswigger.net/web-security/cross-site-scripting/cheat-sheet
- PayloadsAllTheThings XSS: https://github.com/swisskyrepo/PayloadsAllTheThings/tree/master/XSS%20Injection
