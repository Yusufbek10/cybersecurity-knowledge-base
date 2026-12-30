# Ffuf Detailed Guide (Lab/Authorized Only)

Ffuf is a fast Go web fuzzer. It replaces the `FUZZ` keyword with wordlist entries.

Official repo: https://github.com/ffuf/ffuf

## Install

```bash
go install github.com/ffuf/ffuf/v2@latest
# or
sudo apt install ffuf
ffuf -V
```

## Core syntax

```bash
ffuf -w wordlist.txt -u http://127.0.0.1:8000/FUZZ
ffuf -w wordlist.txt -u http://127.0.0.1:8000/FUZZ -e .php,.bak,.txt
ffuf -w users.txt:USER -w pass.txt:PASS -u http://127.0.0.1/login -X POST -d 'username=USER&password=PASS' -mode pitchfork
```

## Filters and matchers

| Flag | Meaning |
|---|---|
| `-mc` / `-fc` | Match/filter status codes |
| `-ms` / `-fs` | Response size in bytes |
| `-mw` / `-fw` | Word count |
| `-ml` / `-fl` | Line count |
| `-mr` / `-fr` | Regex in body |
| `-mt` / `-ft` | Response time |
| `-ac` | Auto-calibrate soft-404 responses |

Common starter:

```bash
ffuf -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt -u http://127.0.0.1:8000/FUZZ -fc 404 -ac
```

SecLists path may vary by install.

## Modes

- `clusterbomb`: all combinations (default for multiple wordlists).
- `pitchfork`: pairwise combinations.
- `sniper`: one position at a time.

## Request control

```bash
ffuf -w wordlist.txt -u http://127.0.0.1/api -X POST -H 'Content-Type: application/json' -d '{"FUZZ":"x"}'
ffuf -request req.txt -w wordlist.txt -request-proto http
ffuf -w wordlist.txt -u http://127.0.0.1/FUZZ -x http://127.0.0.1:8080
```

## Rate and recursion safety

```bash
ffuf -w wordlist.txt -u http://127.0.0.1/FUZZ -t 10 -rate 50 -p 0.1
ffuf -w wordlist.txt -u http://127.0.0.1/FUZZ -recursion -recursion-depth 1
```

429/blocked means slow down. Deep recursion creates huge traffic.

## Output

```bash
ffuf -w wordlist.txt -u http://127.0.0.1/FUZZ -o result.json -of json
cat result.json | jq -r '.results[].url'
```

Full imported reference: [`cheat-sheets/html/05-Attacking-Web-Apps-with-Ffuf.html`](cheat-sheets/html/05-Attacking-Web-Apps-with-Ffuf.html) and [`cheat-sheets/pdf/Ffuf-Full-CheatSheet.pdf`](cheat-sheets/pdf/Ffuf-Full-CheatSheet.pdf).
