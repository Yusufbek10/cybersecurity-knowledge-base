# Repository Audit — General Check

Generated 2026-12-30 after the English-only cleanup and monster expansions.

## Counts

- Total files (including this audit): 591
- Markdown files: 534
- Extensions: {'.md': 533, '<none>': 2, '.yml': 9, '.log': 4, '.txt': 2, '.csv': 1, '.sh': 1, '.ps1': 1, '.py': 4, '.svg': 33}
- Top-level folders by file count: {'linux': 38, 'windows': 38, 'tools': 36, 'assets': 33, 'computer-science': 18, 'web-security': 17, 'networking-mastery': 15, 'pentester-blueprint': 15, 'vulnerabilities': 15, 'resources': 14, 'python-mastery': 13, 'web-mastery': 13, 'enumeration': 12, 'bug-bounty': 11, 'burp-zap-mastery': 11, 'career-projects': 11, 'linux-mastery': 11, 'threat-hunting': 11, 'windows-mastery': 11, 'ad-mastery': 9, 'api-mastery': 9, 'command-reference': 9, 'nmap-mastery': 9, 'web-assessment-lab': 9, 'labs-data': 8, 'cloud-labs': 7, 'crypto-challenges': 7, 'crypto-lab': 7, 'ctf-deep': 7, 'forensics': 7, 'forensics-labs': 7, 'networking': 7, 'osint-workbook': 7, 'project-builds': 7, 'reverse-engineering': 7, 'scripts': 7, 'troubleshooting-lab': 7, 'careers': 6, 'fundamentals': 6, 'metasploit-lab-concepts': 6, 'mobile-security': 6, 'secure-coding': 6, 'soc-labs': 6, 'ai-security': 5, 'blue-team': 5, 'cloud-security': 5, 'detection-content': 5, 'labs': 5, 'password-lab': 5, 'quiz': 5, 'security-architecture': 5, 'templates': 5, 'wireless-security': 4, '.github': 3, 'CONTRIBUTING.md': 1, 'ENGLISH.md': 1, 'ETHICS.md': 1, 'GLOSSARY.md': 1, 'LEARNING-PATH.md': 1, 'LICENSE': 1, 'MASTER-INDEX.md': 1, 'MEGA-PATH.md': 1, 'README.md': 1, 'START-HERE.md': 1, 'WEBSITE.md': 1, '_config.yml': 1, 'arsenal': 1, 'blockchain-security': 1, 'compliance': 1, 'ctf-track': 1, 'data-privacy': 1, 'iot-security': 1, 'osint-automation': 1, 'ot-ics-security': 1, 'privacy-engineering': 1, 'purple-team': 1}

## Language check

- Policy: English only for all authored/public repository content.
- Non-English originals (Uzbek SQLMap/cheat-sheet files, Uzbek web bundles/PDFs/ZIPs, Uzbek/Russian translation pages) were moved to a private local archive outside this repository: `kb-nonenglish-archive-2026-12-30` (not committed).
- Language audit script scans Markdown/HTML/text for Uzbek Latin signals and Cyrillic ranges; after cleanup it reports 0 candidates.

## Link check

- Relative Markdown links are validated with a local script after every batch.
- Latest validation before this audit: 0 broken links (see commit message / terminal log in session).

## Structure check

- Every major folder has a README index.
- `MASTER-INDEX.md` lists every Markdown page grouped by folder.
- `MEGA-PATH.md` gives a single ordered walkthrough.

## Safety check

- No credentials, tokens, or private keys are committed (pattern scan for common token prefixes and private-key headers).
- Imported PDFs/ZIPs from third-party sources were removed in the English-only cleanup; remaining PDFs: none.
- Pentester Blueprint PDF was never uploaded; only original study notes inspired by its structure are included.

## How to re-audit

```powershell
# From repo root (Windows PowerShell examples)
Get-ChildItem -Recurse -File | Measure-Object
# Link check: run the validator script used in the session, or manually follow MASTER-INDEX.md
# Language scan: search for Cyrillic ranges and non-English words in .md/.html files
```
