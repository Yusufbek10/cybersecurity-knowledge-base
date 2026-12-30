# Cybersecurity Knowledge Base

> Your cybersecurity hub for ethical hacking, defensive security, networking, Linux/Windows, bug bounty, CVE research, vulnerabilities, tools, labs, and continuous learning.

![Cybersecurity knowledge map](assets/diagrams/security-map.svg)

This repository is a **learning and reference library**, not a collection of attack instructions for unauthorized systems. Everything here should be practiced only on systems you own, labs you control, or targets explicitly included in a bug-bounty/security-testing scope.

Original repository tagline preserved from the first commit:

> “Your cybersecurity hub! Learn about ethical hacking, pentesting, bug bounty, CVEs, vulnerabilities, payloads, security tools, programming, automation, real-world research, and my personal experiences.”

## Monster navigation

- **[Mega Path](MEGA-PATH.md)** — walk the entire repo in order, Stage 0 → Stage 8.
- **[Master Index](MASTER-INDEX.md)** — every Markdown page grouped by folder.
- **[Audit](AUDIT.md)** — general file/language/link check report (English-only verification).

## Start here

| If you are... | Read first |
|---|---|
| Completely new to cybersecurity | [`START-HERE.md`](START-HERE.md) → [`LEARNING-PATH.md`](LEARNING-PATH.md) |
| Following the Pentester Blueprint | [`pentester-blueprint/README.md`](pentester-blueprint/README.md) |
| Learning computer science foundations | [`computer-science/README.md`](computer-science/README.md) |
| Studying networking | [`networking/README.md`](networking/README.md) |
| Learning Linux | [`linux/README.md`](linux/README.md) |
| Learning Windows / Active Directory | [`windows/README.md`](windows/README.md) |
| Interested in web hacking / bug bounty | [`bug-bounty/README.md`](bug-bounty/README.md) and [`web-security/README.md`](web-security/README.md) |
| Researching CVEs / GHSAs | [`vulnerabilities/README.md`](vulnerabilities/README.md) |
| Building a home lab | [`labs/README.md`](labs/README.md) |
| Looking for tools, repos, channels, or courses | [`resources/README.md`](resources/README.md) |
| Building a cybersecurity career | [`careers/README.md`](careers/README.md) |

## Repository map

```text
cybersecurity-knowledge-base/
├── START-HERE.md              # guided first steps
├── LEARNING-PATH.md           # beginner → practitioner roadmap
├── ETHICS.md                  # legal and responsible-use rules
├── ENGLISH.md                 # English-first language policy
├── GLOSSARY.md                # common security terms
├── CONTRIBUTING.md            # how to add resources and guides
├── pentester-blueprint/       # Technology + Hacking Knowledge + Hacker Mindset
├── computer-science/          # CS fundamentals for security learners
├── arsenal/                   # curated GitHub repos: 30-day Linux, payloads, tools
├── command-reference/         # Linux / Windows / Bash / PowerShell / Python refs
├── assets/diagrams/           # original SVG diagrams
├── fundamentals/              # CIA triad, risk, cryptography, IAM, SOC
├── linux/                     # terminal, filesystem, permissions, hardening
├── windows/                   # Windows, PowerShell, AD, logging, hardening
├── networking/                # OSI/TCP-IP, protocols, Wireshark, firewalls
├── enumeration/               # OSINT, DNS, network, web/API, AD, cloud mapping
├── web-security/              # web basics, OWASP, API/auth security
│   └── vulnerabilities/       # starter notes for common bug classes
├── blue-team/                 # logs, detection engineering, IR, hardening
├── networking-mastery/        # 14 deep networking lessons
├── python-mastery/            # Python for security, 12 lessons
├── forensics/                 # DFIR artifacts, timelines, PCAP
├── soc-labs/                  # blue-team scenario labs
├── crypto-lab/                # hashing, passwords, TLS, JWT, OpenSSL
├── ai-security/               # LLM/AI threat models and defenses
├── cloud-labs/                # AWS/Azure/GCP/Docker/K8s/Terraform labs
├── ctf-track/                 # beginner CTF roadmap
├── quiz/                      # Linux/networking/PowerShell/web quizzes
├── web-mastery/               # GraphQL/WS/cache/JWT/OAuth/race-condition labs
├── ad-mastery/                # Active Directory lab mastery
├── linux-mastery/             # advanced Linux: systemd/kernel/containers/audit
├── reverse-engineering/       # safe RE intro on own/CTF binaries
├── password-lab/              # password math/hashing defense (own hashes only)
├── wireless-security/         # own-network wireless concepts/hardening
├── burp-zap-mastery/          # proxy workflow for labs
├── nmap-mastery/              # scan workflow, parsing, service families
├── metasploit-lab-concepts/   # framework anatomy + detection (lab concepts)
├── threat-hunting/            # hypotheses + starter detection rules (YAML)
├── secure-coding/             # vulnerable→fixed code pairs by language
├── security-architecture/     # STRIDE, zero trust, secure SDLC, ADRs
├── purple-team/               # red/blue lab exercises + scorecard
├── osint-automation/          # safe Python OSINT inventory patterns
├── ot-ics-security/           # Purdue model + OT segmentation
├── blockchain-security/       # wallet/contract audit checklist basics
├── privacy-engineering/       # data maps, retention, log redaction
├── windows-mastery/           # registry/services/tasks/LOLBins awareness/logs
├── api-mastery/               # REST/GraphQL/versioning/webhooks/fuzzing safety
├── forensics-labs/            # hands-on evidence/timeline/PCAP labs
├── detection-content/         # starter Sigma-style YAML rules + tuning
├── career-projects/           # 10 buildable portfolio projects
├── scripts/                   # runnable lab scripts (Python/Bash/PowerShell)
├── labs-data/                 # synthetic logs/datasets for practice
├── web-assessment-lab/        # end-to-end Juice Shop assessment project
├── ctf-deep/                  # CTF category deep tracks
├── crypto-challenges/         # beginner crypto/CTF workbook with samples
├── osint-workbook/            # public-source exercises on example/lab domains
├── project-builds/            # step-by-step builds with test skeletons
└── troubleshooting-lab/       # scenario troubleshooting exercises
├── cloud-security/            # AWS/Azure/GCP and container security starters
├── mobile-security/           # mobile app security starter
├── iot-security/              # IoT/embedded security starter
├── compliance/                # GRC, frameworks, audits, risk
├── data-privacy/              # privacy, backups, encryption, data handling
├── vulnerabilities/           # CVE/CWE/CVSS/GHSA workflow and templates
├── bug-bounty/                # scope, recon, methodology, reports, checklists
├── tools/                     # SQLMap, cheat sheets, defensive/lab tools
├── labs/                      # home lab, Docker, vulnerable apps, platforms
├── resources/                 # platforms, repos, OSINT, intel, channels, books
├── careers/                   # roles, certifications, portfolio, interviews
└── templates/                 # report, CVE, lab-note, and resource templates
```

## Core learning tracks

### 1. Foundations

Learn how computers, networks, operating systems, and security controls work before studying attacks.

- [`fundamentals/security-core.md`](fundamentals/security-core.md)
- [`fundamentals/risk-and-controls.md`](fundamentals/risk-and-controls.md)
- [`fundamentals/cryptography-basics.md`](fundamentals/cryptography-basics.md)
- [`fundamentals/identity-and-access.md`](fundamentals/identity-and-access.md)

### 2. Systems and networks

- Linux: commands, filesystem, users, logs, SSH, hardening.
- Windows: PowerShell, services, Event Viewer, Active Directory, Group Policy.
- Networking: OSI/TCP-IP, DNS, HTTP/S, TLS, ports, Wireshark, firewalls, VPNs.

### 3. Web security and bug bounty

- How browsers, HTTP, cookies, sessions, APIs, and authentication work.
- OWASP Top 10 and common vulnerability classes.
- Scope handling, passive recon, safe validation, impact proof, and report writing.
- Checklists for web apps, APIs, and authentication flows.

### 4. CVE and vulnerability research

- What CVE, CWE, CVSS, GHSA, NVD, and vendor advisories are.
- How to read an advisory, compare patched code, reproduce safely, and write a clear report.
- Templates for CVE-style write-ups and responsible disclosure.

### 5. Defense, labs, and career

- Home labs with isolated virtual networks and intentionally vulnerable apps.
- Blue-team basics: logs, detection, patching, backups, hardening, and incident response.
- Certifications, roles, portfolio projects, interview topics, and community resources.

## How to use this repository

1. **Do not try to read everything in order.** Choose one track and complete the labs.
2. **Build the fundamentals first.** Skipping networking/Linux/Windows makes web and exploit topics much harder.
3. **Practice in isolated labs.** Never scan or test a public IP, domain, API, or account without explicit scope.
4. **Take notes.** Use [`templates/lab-notes-template.md`](templates/lab-notes-template.md).
5. **Publish responsibly.** Do not publish working exploits for unpatched systems or private advisories.
6. **Contribute improvements.** Fix broken links, add diagrams, translate pages, or add vetted resources.

## Safety and legal note

This repository is for education, authorized security testing, defensive security, and responsible disclosure. You are responsible for following local law, program rules, contracts, and organizational policies. Read [`ETHICS.md`](ETHICS.md) before doing any practical security work.

## License

Code and original written content in this repository are available under the [MIT License](LICENSE), unless a linked third-party resource states otherwise. External links and embedded trademarks belong to their owners.
