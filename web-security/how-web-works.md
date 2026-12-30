# How the Web Works

## Request/response model

A browser sends an HTTP request:

```http
GET /index.html HTTP/1.1
Host: example.com
User-Agent: Mozilla/5.0
Accept: text/html
Cookie: session=...
```

The server returns a response:

```http
HTTP/1.1 200 OK
Content-Type: text/html
Set-Cookie: session=...

<!doctype html>...
```

## Important request parts

- Method: GET, POST, PUT, PATCH, DELETE, OPTIONS.
- Path and query string.
- Headers: metadata such as Host, Content-Type, Authorization, Cookie, Origin, Referer.
- Body: data sent in POST/PUT/PATCH requests.

## Important response parts

- Status code.
- Headers such as Content-Type, Set-Cookie, CSP, CORS, HSTS.
- Body: HTML, JSON, file, or error message.

## Status code classes

| Range | Meaning |
|---|---|
| 2xx | Success |
| 3xx | Redirect |
| 4xx | Client error |
| 5xx | Server error |

Common codes: 200, 201, 301/302, 400, 401, 403, 404, 409, 429, 500.

## Cookies and sessions

HTTP is stateless. Cookies and server-side sessions add state.

- Cookies can be `HttpOnly`, `Secure`, and `SameSite`.
- A session ID should be random and invalidated on logout.
- Authentication tokens should not appear in URLs or logs.

## Browser security boundaries

The same-origin policy separates documents by scheme, host, and port. Browsers enforce rules for:

- Cross-origin reads.
- Cookies.
- DOM access.
- Script execution.
- CORS and CSP.

## APIs

Modern applications often use JSON APIs:

```http
POST /api/orders HTTP/1.1
Content-Type: application/json
Authorization: Bearer <token>

{"itemId": 123, "quantity": 1}
```

The client controls every request field, header, method, and URL. The server must validate and authorize everything.

## Lab exercise

Open browser Developer Tools → Network, load a local or allowed website, and identify:

1. One document request.
2. One API/XHR request.
3. A cookie or authorization header.
4. A redirect.
5. The response content type.
