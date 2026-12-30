# Common Vulnerability Library

Starter notes for common web/API vulnerability classes. These are educational summaries; use them only in authorized labs and programs.

| Vulnerability | Starter note |
|---|---|
| [Cross-Site Scripting (XSS)](xss.md) | Untrusted input is included in a web page or executed by the browser. |
| [SQL Injection](sql-injection.md) | Untrusted input changes the structure of an SQL query. |
| [Cross-Site Request Forgery](csrf.md) | A logged-in browser is tricked into sending a state-changing request. |
| [Server-Side Request Forgery](ssrf.md) | The server fetches a URL or host influenced by an attacker. |
| [IDOR / BOLA](idor-bola.md) | An object identifier can be changed to access another user's object without authorization. |
| [Path Traversal](path-traversal.md) | User input reaches a filesystem path and escapes the intended directory. |
| [Unrestricted File Upload](file-upload.md) | An uploaded file can be executed, stored dangerously, or overwrite files. |
| [Authentication Flaws](auth-flaws.md) | Login, reset, MFA, session, or token logic can be bypassed or abused. |
| [Security Misconfiguration](security-misconfiguration.md) | Insecure defaults or exposed settings increase risk. |
| [Insecure Deserialization](deserialization.md) | Untrusted serialized data is reconstructed into objects and can alter logic or execute code. |

For deeper payload references, use vetted community resources such as [PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings) and the [OWASP WSTG](https://owasp.org/www-project-web-security-testing-guide/), but only within authorized scope.
