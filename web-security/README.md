# Web and API Security

Web security is easiest when you understand how HTTP, browsers, sessions, APIs, and servers work before studying individual bugs.

## Guides

1. [How the web works](how-web-works.md)
2. [OWASP Top 10 starter map](owasp-top-10.md)
3. [Common vulnerability library](vulnerabilities/README.md)
4. [API security](api-security.md)
5. [Authentication, sessions, JWT, and OAuth](auth-jwt-oauth.md)
6. [Browser security controls](browser-security.md)

## Practice safely

Use intentionally vulnerable applications:

- [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)
- [OWASP WebGoat](https://owasp.org/www-project-webgoat/)
- [DVWA](https://github.com/digininja/DVWA)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)

Do not test real websites unless they are explicitly in a bug-bounty scope or you own them.

## Testing mindset

For every request, ask:

- What input is accepted?
- Where is it stored or reflected?
- Does the server trust the client?
- Is authentication required?
- Is object-level authorization checked?
- What would happen if an ID, token, content type, method, or path changed?
- How is the issue detected and fixed?

## Related

- [Bug bounty methodology](../bug-bounty/methodology.md)
- [Web checklist](../bug-bounty/checklists/web-app-checklist.md)
- [API checklist](../bug-bounty/checklists/api-checklist.md)
