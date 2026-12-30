# Burp Suite and OWASP ZAP Guide

Proxy tools let you intercept, inspect, modify, and replay HTTP requests in authorized labs.

## Setup concept

```text
Browser → Burp/ZAP proxy (127.0.0.1:8080) → Lab app
```

1. Start Burp Community or ZAP.
2. Configure browser proxy to `127.0.0.1:8080`.
3. Visit your lab app.
4. Inspect Proxy History / Sites tree.
5. Send a request to Repeater.
6. Change one field at a time.
7. Save important requests as `.txt` for SQLMap/ffuf.

## Burp areas to learn

- Proxy: Intercept, HTTP history, Match & Replace.
- Repeater: manual request editing.
- Intruder: controlled fuzzing (respect scope/rate limits).
- Decoder: Base64/URL/hex.
- Logger: request history.
- Collaborator: only in authorized testing where allowed; understand its purpose before use.

## ZAP areas

- Sites tree.
- Request Editor.
- Spider/passive scan.
- Active scan only in labs/scope.
- Fuzzing via Request Editor.

## Lab workflow

1. Browse normally.
2. Identify authenticated requests.
3. Save a request with parameters.
4. Test authorization with a second test account.
5. Document request/response.

Imported reference: [`cheat-sheets/html/03-Using-Web-Proxies.html`](cheat-sheets/html/03-Using-Web-Proxies.html).
