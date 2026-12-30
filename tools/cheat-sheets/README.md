# Security Cheat Sheets and Web Bundles

This folder contains imported study cheat sheets in **Uzbek and English** covering web testing, proxies, reconnaissance, fuzzing, JavaScript analysis, XSS, login brute forcing, command injection, SQL injection, Nmap, and a combined bug-bounty sheet.

> **Authorized education only.** These notes describe security testing techniques. Use them only in your own labs, CTF/HTB-style practice environments, or bug-bounty programs whose scope and rules explicitly allow testing. Do not use them against systems without permission.

## Attribution and provenance

These files were imported from the repository owner's local `Telegram Desktop` study-material folder on 2026-12-30. The HTML documents describe themselves as Uzbek cheat sheets **based on HTB Academy module topics** and related tools.

They are **community/study summaries**, not official Hack The Box, Nmap, Ffuf, SQLMap, OWASP, or vendor publications unless a file explicitly states otherwise. Product and project names/trademarks belong to their respective owners.

## How to use

- Open `.html` files in a browser.
- Open `.pdf` files with any PDF reader.
- The `web-bundles/` folders contain `index.html`, `app.js`, and `style.css` versions.
- The `archives/` folder contains ZIP copies of the web bundles.
- For SQLMap-specific material, see [`../sqlmap/README.md`](../sqlmap/README.md).

## Fast navigation

| Topic | HTML cheat sheet | Other formats |
|---|---|---|
| All 7 bug-bounty modules combined | [HTB Bug Bounty Full Cheat Sheet](html/HTB-Bug-Bounty-Full-Cheat-Sheet.html) | — |
| Introduction to web applications | — | [Web bundle](web-bundles/02-Introduction-to-Web-Applications/index.html) · [ZIP](archives/02-Introduction-to-Web-Applications.zip) |
| Using web proxies | [Using Web Proxies](html/03-Using-Web-Proxies.html) | [Web bundle](web-bundles/03-Using-Web-Proxies/index.html) · [ZIP](archives/03-Using-Web-Proxies.zip) |
| Information gathering | [Information Gathering — Web Edition](html/04-Information-Gathering.html) | — |
| Login brute forcing | [Login Brute Forcing](html/10-Login-Brute-Forcing.html) | [Web bundle](web-bundles/04-Login-Brute-Forcing/index.html) · [ZIP](archives/04-Login-Brute-Forcing.zip) |
| Ffuf web fuzzing | [Attacking Web Apps with Ffuf](html/05-Attacking-Web-Apps-with-Ffuf.html) | [PDF](pdf/Ffuf-Full-CheatSheet.pdf) |
| JavaScript deobfuscation | [JavaScript Deobfuscation](html/06-JavaScript-Deobfuscation.html) | [Web bundle](web-bundles/03-JavaScript-Deobfuscation/index.html) · [ZIP](archives/03-JavaScript-Deobfuscation.zip) |
| Cross-Site Scripting | [XSS Full Cheat Sheet](html/09-Cross-Site-Scripting-XSS.html) | — |
| Command injection | [Command Injections Full Cheat Sheet](html/11-Command-Injections.html) | — |
| SQL injection | [SQLi Cheat Sheet FULL](html/SQLi-CheatSheet-FULL.html) | See [SQLMap guide](../sqlmap/README.md) |
| Nmap enumeration | [Nmap Cheat Sheet](html/Nmap-CheatSheet.html) | [PDF](pdf/Nmap-CheatSheet.pdf) |

## Recommended study order

1. **Web fundamentals** — `02-Introduction-to-Web-Applications`.
2. **Proxy setup** — `03-Using-Web-Proxies`; practice with Burp Suite or OWASP ZAP.
3. **Information gathering** — `04-Information-Gathering`.
4. **Content discovery** — Ffuf cheat sheet.
5. **JavaScript analysis** — deobfuscation guide.
6. **Input vulnerabilities** — XSS, command injection, SQL injection.
7. **Authentication attacks in labs** — login brute forcing.
8. **Network enumeration** — Nmap cheat sheet.
9. **Combined review** — HTB Bug Bounty Full Cheat Sheet.

## Pair these sheets with the knowledge-base guides

- [Web security fundamentals](../../web-security/README.md)
- [OWASP Top 10 map](../../web-security/owasp-top-10.md)
- [Bug bounty methodology](../../bug-bounty/methodology.md)
- [Web app checklist](../../bug-bounty/checklists/web-app-checklist.md)
- [Authentication checklist](../../bug-bounty/checklists/auth-checklist.md)
- [Networking tools](../../networking/network-tools.md)
- [SQLMap safe workflow](../sqlmap/safe-workflow.md)
- [Report template](../../templates/bug-bounty-report-template.md)

## Official references

Verify commands and options against official documentation:

- [Nmap documentation](https://nmap.org/docs.html)
- [Ffuf repository](https://github.com/ffuf/ffuf)
- [Burp Suite documentation](https://portswigger.net/burp/documentation)
- [OWASP ZAP](https://www.zaproxy.org/docs/)
- [SQLMap](https://sqlmap.org/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)

## Safety note for brute-force and injection sheets

Techniques such as password brute forcing, command injection, XSS, and SQL injection must be practiced only in isolated labs or explicitly authorized targets. In real bug-bounty programs:

- Follow rate limits.
- Do not brute force real user accounts.
- Do not access or extract real user data.
- Use minimal proof-of-concept payloads.
- Stop once impact is demonstrated.
- Document remediation and responsible disclosure.
