# Browser Security Controls

## Same-origin policy

Origins are separated by scheme, host, and port. A script from one origin should not freely read another origin's DOM or responses.

## CORS

Cross-Origin Resource Sharing controls whether another origin can read responses. A permissive `Access-Control-Allow-Origin: *` is not always dangerous, but it becomes risky when combined with credentials or sensitive data.

Do not treat CORS as a replacement for authentication or authorization.

## Content Security Policy

CSP reduces script-injection impact by restricting script sources, inline scripts, and other resources. A weak policy such as `unsafe-inline` may provide little XSS protection.

## Security headers

Useful headers include:

- `Strict-Transport-Security`
- `Content-Security-Policy`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options` or CSP `frame-ancestors`
- `Referrer-Policy`
- `Permissions-Policy`

Headers are defense in depth; they do not fix missing authorization.

## Cookies

Understand `Secure`, `HttpOnly`, `SameSite`, domain/path scope, and cookie prefixes.

## Client-side storage

`localStorage` and `sessionStorage` are accessible to JavaScript. Do not store sensitive tokens or personal data there unless the threat model explicitly accepts XSS risk.

## Lab

Use browser Developer Tools to inspect:

1. CSP and security response headers.
2. Cookie attributes.
3. CORS preflight requests.
4. Local/session storage.
