# Payload Labs — Safe Vulnerability Practice

Detailed lab pages for common web vulnerabilities. Use **only** against local vulnerable apps (DVWA, Juice Shop, WebGoat, custom labs) or explicitly in-scope bug-bounty targets.

## Rules for every lab

- Use canary values such as `PWNED-LAB-123`, `alert(1)` in a lab browser, a test file you own, or a boolean difference.
- Never dump real databases, steal cookies, create reverse shells, or modify other users' data.
- Prefer manual requests first; use tools such as SQLMap/ffuf only at low rate and within scope.
- Document expected vs actual, preconditions, and fix.

## Labs

| Lab | File | Lab app |
|---|---|---|
| XSS | [xss-lab.md](xss-lab.md) | Juice Shop / WebGoat / DVWA |
| SQL injection | [sqli-lab.md](sqli-lab.md) | DVWA / Juice Shop / custom |
| Command injection | [command-injection-lab.md](command-injection-lab.md) | DVWA / WebGoat |
| SSRF | [ssrf-lab.md](ssrf-lab.md) | Custom local app / Juice Shop concepts |
| IDOR/BOLA | [idor-lab.md](idor-lab.md) | Juice Shop / custom two-account API |
| Path traversal / LFI | [traversal-lab.md](traversal-lab.md) | DVWA / WebGoat |
| File upload | [file-upload-lab.md](file-upload-lab.md) | DVWA / Juice Shop |
| CSRF/CORS | [csrf-cors-lab.md](csrf-cors-lab.md) | WebGoat / custom |
| Auth/session flaws | [auth-lab.md](auth-lab.md) | Juice Shop / custom |

## External payload arsenals (research only)

- PayloadsAllTheThings — https://github.com/swisskyrepo/PayloadsAllTheThings
- SecLists — https://github.com/danielmiessler/SecLists
- PortSwigger XSS Cheat Sheet — https://portswigger.net/web-security/cross-site-scripting/cheat-sheet

Read the license/context and adapt payloads to lab scope. A payload copied without understanding is not evidence.

## Universal payload-lab template

```text
Target/lab:
Account/role:
Endpoint:
Parameter:
Baseline request:
Test request (canary):
Expected secure result:
Actual result:
Impact:
Fix:
Cleanup:
```
