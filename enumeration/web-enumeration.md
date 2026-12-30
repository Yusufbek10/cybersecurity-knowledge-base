# Web Enumeration

Web enumeration maps the application's routes, content, technologies, parameters, and hidden surfaces.

## 1. Fingerprint the application

Identify:

- Web server and framework.
- Programming language.
- CMS/e-commerce platform.
- JavaScript framework.
- CDN/WAF.
- Authentication mechanism.
- API style.

Tools/techniques:

- Browser DevTools Network tab.
- Response headers and cookies.
- `robots.txt`, `sitemap.xml`, `favicon.ico` hashes.
- Error pages.
- BuiltWith/Wappalyzer-style extensions.
- HTTP requests with `curl -I`.

## 2. Crawl and browse normally

Before fuzzing:

- Create an account if allowed.
- Walk every feature.
- Capture proxy history.
- Note roles and workflows.
- Record endpoints, parameters, and tokens.

## 3. Content discovery

Look for:

- Directories and files.
- Backup/config files.
- Old versions.
- Admin panels.
- API documentation.
- Source maps.
- `.well-known/` files.
- Status/health/debug endpoints.

Use wordlists and fuzzers at a low rate only if allowed. Common tools: `ffuf`, `feroxbuster`, `dirsearch`, `gobuster`.

Example lab pattern:

```bash
ffuf -u "http://127.0.0.1:8000/FUZZ" -w wordlist.txt -mc all -fc 404
```

Use a local target and a small wordlist first.

## 4. Virtual hosts

A web server may route by `Host` header. In an authorized lab:

- Resolve known domains.
- Test discovered vhost names.
- Compare responses by status, length, and title.

## 5. Parameter discovery

Parameters may appear in:

- Query strings.
- POST bodies.
- Cookies.
- Custom headers.
- JSON/XML fields.
- JavaScript files.

Look for IDs, URLs, redirects, file names, templates, search terms, and callback fields.

## 6. JavaScript enumeration

- Download and inspect JS bundles.
- Search for API paths, keys, feature flags, comments, and source maps.
- Note that embedded API keys may be public client identifiers; do not assume they are secrets.

## 7. Error and information leakage

Check:

- Stack traces.
- Framework debug pages.
- Verbose server headers.
- Directory listings.
- Exposed `.git`, `.env`, backup archives only if explicitly in scope.

## Safe stopping point

Enumeration should produce a map, not an exploit. Once an interesting endpoint is found, test it carefully under the [web security guides](../web-security/README.md).

## Related

- [API enumeration](api-enumeration.md)
- [Ffuf cheat sheet](../tools/cheat-sheets/html/05-Attacking-Web-Apps-with-Ffuf.html)
- [Information gathering cheat sheet](../tools/cheat-sheets/html/04-Information-Gathering.html)
