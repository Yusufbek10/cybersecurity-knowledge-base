# Platform Learning Paths (English)

This page turns the [platform directory](cybersecurity-platform-directory.md) into concrete study paths. Platform details, prices, and content change; always verify on the official site.

## Beginner path: IT + security foundations

### TryHackMe

Suggested order:

1. Pre Security / Introduction to Cyber Security.
2. Linux Fundamentals.
3. Windows Fundamentals.
4. Networking basics.
5. Jr Penetration Tester or Cyber Security 101 path.
6. SOC Level 1 or DFIR path if defensive work interests you.

Deliverable: complete one room per topic and write a 5-line note after each.

Official: https://tryhackme.com/

### PortSwigger Web Security Academy

Suggested order:

1. SQL injection.
2. Cross-site scripting.
3. Cross-site request forgery.
4. Authentication/SQL injection variants.
5. Access control.
6. SSRF.
7. File upload.
8. API testing.

Deliverable: for each lab, record concept, detection clue, minimal proof, and fix.

Official: https://portswigger.net/web-security

### OverTheWire + picoCTF

Use for Linux command line and beginner CTF skills.

- OverTheWire Bandit: Linux basics.
- picoCTF: web, crypto basics, forensics, reverse engineering introductions.

### OWASP Juice Shop / WebGoat

Use locally or in Docker. Pair each lesson with:

- Web security note.
- Proxy/request map.
- Remediation explanation.

## Web/pentest path

### Hack The Box Academy

Suggested modules:

1. Introduction to Networking.
2. Linux Fundamentals.
3. Web Requests.
4. Introduction to SQL Injection.
5. Cross-Site Scripting.
6. Using Web Proxies.
7. Information Gathering.
8. File Inclusion / upload concepts.
9. Active Directory basics later.

HTB machines/challenges: start easy, use write-ups only after attempting.

Official: https://academy.hackthebox.com/

### PentesterLab

Best for focused web/system exercises after basic web knowledge.

Official: https://pentesterlab.com/

### Hacker101

Use for web classes and CTF exercises, then move to scoped programs.

Official: https://www.hacker101.com/

## Blue-team path

### TryHackMe SOC/DFIR rooms

Focus on logs, Windows events, Linux artifacts, network traffic, and investigation reports.

### CyberDefenders / Blue Team Labs Online / Let's Defend

Practice:

- Log analysis.
- PCAP analysis.
- Incident timelines.
- Detection rules.
- Report writing.

See [`../blue-team/README.md`](../blue-team/README.md).

## Cloud path

### Microsoft Learn (free)

Paths:

- Azure Fundamentals AZ-900.
- Security, Compliance, and Identity SC-900.
- Azure Security Engineer AZ-500 later.

Official: https://learn.microsoft.com/

### AWS Training and Certification

Paths:

- AWS Cloud Practitioner Essentials.
- AWS Security Fundamentals.
- Solutions Architect / Security specialty later.

Official: https://aws.amazon.com/training/

### Google Cloud Skills Boost

Paths:

- Cloud Digital Leader.
- Associate Cloud Engineer.
- Professional Cloud Security Engineer later.

Official: https://cloudskillsboost.google/

## Certification providers

- CompTIA: A+, Network+, Security+, CySA+, PenTest+.
- ISC2: Certified in Cybersecurity, CISSP.
- ISACA: CISM, CISA, CRISC.
- OffSec: PEN-200/OSCP, PEN-300/OSEP.
- INE/TCM: eJPT, PNPT.
- Cisco: CCNA and CyberOps Associate.

See [`../careers/certifications.md`](../careers/certifications.md). Use official exam objectives as checklists.

## Bug-bounty platforms

- HackerOne: large public/private programs and Hacktivity research.
- Bugcrowd: programs, University resources, community.
- Intigriti: European programs and learning content.
- YesWeHack: global programs.
- Open Bug Bounty: coordinated disclosure.

Always read the program scope before testing. See [`../bug-bounty/platforms.md`](../bug-bounty/platforms.md).

## CVE/research platforms

- GitHub Advisories and GHSA private reporting.
- OSV.dev API/database.
- NVD and CVE.org.
- VulnCheck advisories.
- Vendor security pages and patch commits.

Use the [CVE workflow](../vulnerabilities/cve-research-workflow.md).

## Suggested 12-week platform rotation

| Weeks | Platform focus | Artifact |
|---|---|---|
| 1–2 | TryHackMe Linux/Windows/networking | Lab notes |
| 3–4 | PortSwigger SQLi/XSS/CSRF | Concept map |
| 5–6 | Juice Shop locally | Proxy request inventory |
| 7–8 | HTB Academy web modules | Module summaries |
| 9–10 | TryHackMe SOC or HTB AD basics | Log investigation |
| 11 | CVE patch-diff study | Advisory breakdown |
| 12 | Portfolio/report polish | GitHub project README |

## English resources note

All authored knowledge-base pages are in English. Imported source references may remain in Uzbek where the original author wrote them; English indexes and companion guides link to them.
