# Learning Path

This roadmap is practical rather than exhaustive. Use it as a checklist, not a race.

## The Pentester Blueprint formula

Effective pentester = Technology knowledge + Hacking knowledge + Hacker mindset.

- Technology: [Computer Science track](computer-science/README.md), [Linux](linux/README.md), [Windows](windows/README.md), [Networking](networking/README.md).
- Hacking knowledge: [Web security](web-security/README.md), [Enumeration](enumeration/README.md), [Bug bounty](bug-bounty/README.md).
- Mindset: [Pentester Blueprint track](pentester-blueprint/README.md) and [hacker mindset](pentester-blueprint/hacker-mindset.md).

Start Phase 0 below, then take the [skills inventory](pentester-blueprint/skills-inventory.md).


![Learning path](assets/diagrams/learning-path.svg)

## Phase 0 — Computer confidence

**Goal:** Be comfortable using an operating system, files, settings, and basic troubleshooting.

- Install an OS in a virtual machine.
- Learn file extensions, paths, environment variables, processes, services, and logs.
- Use a terminal/command line every day.
- Set up a password manager and multi-factor authentication.

**Checkpoint:** You can install Ubuntu and Windows VMs, take snapshots, and explain what a process, service, file path, and environment variable are.

## Phase 1 — Linux and Windows fundamentals

### Linux

Read [`linux/README.md`](linux/README.md).

- Navigate the filesystem.
- Manage users, groups, permissions, and packages.
- Use `ssh`, `curl`, `grep`, `find`, `journalctl`, `systemctl`, `ip`, `ss`.
- Read authentication and system logs.
- Apply basic hardening.

### Windows

Read [`windows/README.md`](windows/README.md).

- Use PowerShell and Windows Terminal.
- Understand services, registry, Event Viewer, Defender, BitLocker, and updates.
- Learn Active Directory basics: domain controller, users, groups, DNS, Kerberos, Group Policy.
- Review common security event IDs.

**Checkpoint:** You can create a user, configure SSH/key login, inspect listening ports, read logs, and explain the Windows boot/login/domain flow.

## Phase 2 — Networking

Read [`networking/README.md`](networking/README.md).

- OSI and TCP/IP models.
- IPv4, subnets, gateways, DNS, DHCP, NAT.
- TCP/UDP, common ports, handshakes, and connection states.
- HTTP headers, methods, status codes, cookies, TLS, certificates.
- Wireshark filters and packet analysis.
- Firewalls, VPNs, proxies, and segmentation.

**Checkpoint:** You can explain what happens from typing a URL to seeing a page, capture DNS/TCP/TLS/HTTP traffic, and identify common ports.

## Phase 3 — Security core

Read [`fundamentals/security-core.md`](fundamentals/security-core.md).

- CIA triad, authenticity, non-repudiation, privacy.
- Threats, vulnerabilities, risk, impact, likelihood.
- Preventive, detective, corrective, and administrative controls.
- Authentication, authorization, accounting.
- Encoding, hashing, encryption, signatures, certificates.
- Least privilege, defense in depth, zero trust, segmentation.

**Checkpoint:** You can analyze a simple system and list assets, threats, vulnerabilities, risks, and controls.

## Phase 4 — Web and API security

Read [`web-security/README.md`](web-security/README.md).

- Browser security model: same-origin policy, CORS, CSP, cookies, storage.
- HTTP requests/responses and APIs.
- OWASP Top 10.
- Common classes: XSS, SQL injection, CSRF, SSRF, IDOR, auth flaws, path traversal, file upload, deserialization, misconfiguration.
- JWT, OAuth, session management.
- Burp Suite or ZAP basics.

**Practice:**

- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)
- [OWASP WebGoat](https://owasp.org/www-project-webgoat/)
- [DVWA](https://github.com/digininja/DVWA)

**Checkpoint:** You can explain each major web vulnerability, identify it in a lab, prove minimal impact, and suggest a fix.

## Phase 5 — Bug bounty or CVE research

### Bug bounty route

Read [`bug-bounty/getting-started.md`](bug-bounty/getting-started.md).

- Choose programs with clear scope and safe harbor.
- Learn passive recon before active scanning.
- Build a methodology and checklist.
- Write clear reports with reproduction steps, impact, and remediation.
- Track duplicates and learn from resolved reports.

### CVE / source-code route

Read [`vulnerabilities/cve-research-workflow.md`](vulnerabilities/cve-research-workflow.md).

- Read published advisories and CVE records.
- Compare vulnerable and patched commits.
- Map source → sink → validation.
- Reproduce in an isolated lab.
- Write a responsible report or educational write-up after disclosure.

**Checkpoint:** You have at least one polished lab write-up or report using the templates.

## Phase 6 — Defense, SOC, DFIR, or cloud

Choose a specialization after the core.

| Path | Learn |
|---|---|
| SOC / detection | Logs, SIEM, detection rules, MITRE ATT&CK, alert triage |
| DFIR | Memory/disk artifacts, timeline, Windows/Linux forensics, incident response |
| Cloud security | IAM, cloud logs, storage exposure, containers, Kubernetes, baseline checks |
| Product security | Threat modeling, secure code review, SDL, dependency management |
| Penetration testing | Network, Active Directory, web, reporting, client rules |
| GRC | Policies, risk, compliance, audits, awareness |

See [`careers/roles.md`](careers/roles.md) and [`careers/certifications.md`](careers/certifications.md).

## Suggested certifications

Certifications help structure learning but do not replace hands-on skill.

| Level | Options |
|---|---|
| Beginner IT | CompTIA A+, Google IT Support |
| Networking | CompTIA Network+, CCNA |
| Security basics | CompTIA Security+, SC-900 |
| Hands-on junior | eJPT, BTJA, HTB Academy paths, TryHackMe paths |
| Offensive | PNPT, OSCP, CRTO, OSEP after strong fundamentals |
| Defensive | Security+ → CySA+, BTL1, CCD, GCIA/GCIH as experience grows |
| Cloud | AWS/Azure fundamentals → security specialty |

## Portfolio ideas

- Home network diagram and segmentation plan.
- Wireshark analysis of DNS, TCP, TLS, and HTTP.
- Linux hardening script/checklist explanation.
- Windows event-log investigation.
- Juice Shop/WebGoat write-ups.
- One CVE advisory breakdown with patch diff.
- One bug-bounty-style report in a local lab.
- A curated list of resources you actually used.

## Weekly rhythm

- **Learn:** one concept.
- **Practice:** one lab exercise.
- **Document:** one note or diagram.
- **Review:** revisit old notes and identify gaps.
- **Share:** publish only safe, legal, non-confidential educational content.
