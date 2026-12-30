# OWASP Top 10 Starter Map

The [OWASP Top 10](https://owasp.org/www-project-top-ten/) is a awareness document for common web application security risks. It is not a complete testing checklist.

| Category | Core question | Starter note |
|---|---|---|
| A01 Broken Access Control | Can a user access something they should not? | Includes IDOR, missing role checks, CORS issues, path/method bypasses |
| A02 Cryptographic Failures | Is sensitive data protected in transit/storage? | TLS, password hashing, encryption, key handling |
| A03 Injection | Can input change query/command structure? | SQL, NoSQL, OS command, LDAP, template injection |
| A04 Insecure Design | Is the feature designed safely? | Missing rate limits, risky workflows, no abuse modeling |
| A05 Security Misconfiguration | Are defaults and settings safe? | Debug endpoints, verbose errors, missing headers, exposed admin panels |
| A06 Vulnerable Components | Are dependencies known-vulnerable? | Outdated libraries, packages, base images |
| A07 Identification and Authentication Failures | Are login/session flows safe? | Weak passwords, missing MFA, session fixation, token flaws |
| A08 Software and Data Integrity Failures | Can updates, CI/CD, or serialized data be tampered with? | Insecure deserialization, unsigned updates, untrusted pipelines |
| A09 Security Logging and Monitoring Failures | Are attacks visible? | Missing logs, no alerts, logs not reviewed |
| A10 Server-Side Request Forgery | Can the server be forced to make requests? | URL fetch features, webhooks, image proxies, metadata access |

## How to use it

For each feature, ask:

1. Which OWASP categories could apply?
2. What evidence would prove the issue?
3. What is the real impact?
4. What code/configuration fix prevents it?
5. How would a regression test catch it?

For detailed bug classes, open the [vulnerability library](vulnerabilities/README.md).
