# SQLMap

> **Legal and ethical use only.** SQLMap can automatically detect and exploit SQL injection. Use it only against your own systems, isolated labs, CTF/HTB-style machines you are authorized to use, or targets explicitly included in a bug-bounty scope. Attacking systems without prior mutual consent is illegal.

SQLMap is an open-source penetration-testing tool written in Python. It automates detection, confirmation, and exploitation of SQL injection flaws. It is useful in authorized labs and security assessments, but it is **not a substitute for understanding SQL injection**, request flow, database behavior, or remediation.

## Official resources

- Website: <https://sqlmap.org/>
- Repository: <https://github.com/sqlmapproject/sqlmap>
- Usage wiki: <https://github.com/sqlmapproject/sqlmap/wiki/Usage>
- Installed help: `sqlmap -hh`

The imported Uzbek references in this folder were provided as local Markdown files. Their original attribution and examples remain inside the documents. Option names can change between SQLMap versions, so verify with `sqlmap -hh` for your installed version.

## Files in this folder

| File | Contents |
|---|---|
| [`SQLMap-Essentials-UZ-TOLIQ.md`](SQLMap-Essentials-UZ-TOLIQ.md) | Full Uzbek SQLMap Essentials guide: installation, injection types, workflow, examples, and lab-style explanations. |
| [`SQLMap-Barcha-Optionlar-UZ.md`](SQLMap-Barcha-Optionlar-UZ.md) | Uzbek reference for SQLMap options and switches with examples. |
| [`safe-workflow.md`](safe-workflow.md) | Safe, minimal, authorized-lab workflow and request-file method. |
| [`options-map.md`](options-map.md) | Grouped map of the most important option families. |
| [`defense-and-reporting.md`](defense-and-reporting.md) | Detection, remediation, and report-writing guidance. |

## Uzbek summary / Qisqacha

Ushbu papkada SQLMap bo'yicha ikkita to'liq o'zbekcha qo'llanma bor:

1. **SQLMap Essentials** — SQLi turlari, o'rnatish, asosiy ish oqimi va misollar.
2. **Barcha optionlar** — SQLMap kalitlari va ularning vazifalari.

SQLMap'dan faqat **o'z labingiz**, ruxsat berilgan CTF/HTB muhitlari yoki bug-bounty dasturi scope'idagi nishonlarda foydalaning. Ruxsatsiz saytlarga qarshi ishlatmang.

## Install

### Package manager

Debian/Ubuntu/Kali:

```bash
sudo apt update
sudo apt install sqlmap
sqlmap --version
```

### From source

```bash
git clone --depth 1 https://github.com/sqlmapproject/sqlmap.git sqlmap-dev
cd sqlmap-dev
python sqlmap.py --version
```

## First safe lab target

Do not begin with a public website. Use an isolated vulnerable application or VM, for example:

- DVWA in a local VM/container.
- A local SQL injection training app.
- An authorized HTB/TryHackMe/PortSwigger lab.

Bind vulnerable apps to `127.0.0.1` or a host-only lab network.

## Minimal safe command pattern

Replace the host, port, path, and parameter with your **local lab** values:

```bash
sqlmap -u "http://127.0.0.1:8000/vulnerable.php?id=1" -p id --batch
```

For a POST request:

```bash
sqlmap -u "http://127.0.0.1:8000/login" --data="username=admin&password=test" -p username --batch
```

For an authenticated or complex request, save the full HTTP request from Burp/ZAP or browser DevTools:

```bash
sqlmap -r request.txt -p id --batch
```

Use a proxy while learning so you can inspect requests:

```bash
sqlmap -r request.txt --proxy="http://127.0.0.1:8080"
```

## Recommended learning sequence

1. Understand SQL injection manually: boolean, error, UNION, and time-based behavior.
2. Reproduce one injection manually in a lab.
3. Run SQLMap against the same lab.
4. Compare SQLMap requests in Burp/ZAP/Wireshark.
5. Read the SQLMap output and identify the vulnerable parameter and technique.
6. Write a report with minimal proof and a fix.
7. Learn defender detection and secure coding remediation.

## Important boundaries

In a real bug-bounty program:

- Prove the injection with the smallest safe marker.
- Do **not** dump entire databases unless the program explicitly permits it and it is necessary for impact.
- Do **not** read/write files or execute OS commands without explicit scope and authorization.
- Do **not** use high-risk payloads, aggressive threads, or WAF-evasion techniques unless allowed.
- Do not access other users' data.
- Stop after demonstrating impact.

Advanced flags such as `--dump`, `--os-shell`, `--os-pwn`, `--file-read`, and `--file-write` can access sensitive data or execute commands. Treat them as lab-only unless the program rules explicitly authorize them.

## Defender perspective

SQL injection is fixed by secure query construction, not by a WAF alone. See [`defense-and-reporting.md`](defense-and-reporting.md).
