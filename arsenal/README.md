# GitHub Security Arsenal — Curated Repositories

This page is the research arsenal behind this knowledge base. It collects real GitHub repositories for Linux, Windows, PowerShell, Python, payloads, wordlists, bug bounty, enumeration, and labs.

> **Safety:** Star counts and descriptions change. Always open the repository, read the README/license, check maintenance, and review code before running anything. Never run unknown scripts with `sudo`/Administrator. Use tools only in labs or authorized scope.

Last researched: 2026-12-30 via GitHub search/API. Star counts below are approximate at research time.

## 1. 30-day Linux and roadmaps

| Repository | Stars (approx.) | Why it matters | Link |
|---|---:|---|---|
| 1nc0gn30/30-days-of-Linux-Fundamentals | 31 | Five-week Linux curriculum: shell, systemd, firewalls, kernel basics, C labs, UI | https://github.com/1nc0gn30/30-days-of-Linux-Fundamentals |
| cybersecplayground/30-Day-Linux-for-Hackers | 17 | 30 daily Linux-for-hackers lessons, commands, tasks, scripting | https://github.com/cybersecplayground/30-Day-Linux-for-Hackers |
| NahidCSERU/30-Days-Linux-for-DevOps-Challenge | — | DevOps-oriented 30-day Linux/sysadmin/networking/automation challenge | https://github.com/NahidCSERU/30-Days-Linux-for-DevOps-Challenge |
| farhanashrafdev/90DaysOfCyberSecurity | 22,516 | 90-day cybersecurity study plan with resources/materials | https://github.com/farhanashrafdev/90DaysOfCyberSecurity |
| Hamed233/Cybersecurity-Mastery-Roadmap | 4,114 | Step-by-step beginner→expert roadmap with resources/tools/career guidance | https://github.com/Hamed233/Cybersecurity-Mastery-Roadmap |
| Hacking-Notes/Hacker-Roadmap | 1,394 | Pentesting proficiency plan, degree/cert pathways | https://github.com/Hacking-Notes/Hacker-Roadmap |
| SagarBiswas-MultiHAT/penetration-testing-roadmap | — | 60-week pentest curriculum, TryHackMe labs, OWASP, certs, AI/API/cloud | https://github.com/SagarBiswas-MultiHAT/penetration-testing-roadmap |

Use these as references. Our original day-by-day lessons are in [`../linux/30-day-linux/`](../linux/30-day-linux/README.md).

## 2. Linux / Bash / Kali cheat sheets

| Repository | Stars | Use |
|---|---:|---|
| NoorQureshi/kali-linux-cheatsheet | 3,125 | Kali/pentest command cheat sheet |
| RehanSaeed/Bash-Cheat-Sheet | 1,750 | Bash commands reference |
| sudheerj/Linux-cheat-sheet | 819 | Linux commands list |
| Lifailon/rudocs | 700 | Large PowerShell/Linux/DevOps notes and cheat sheets |

## 3. Windows / PowerShell / Active Directory

| Repository | Stars | Use |
|---|---:|---|
| Integration-IT/Active-Directory-Exploitation-Cheat-Sheet | 2,798 | AD enum/attack-perspective cheat sheet — lab/authorized only |
| drak3hft7/Cheat-Sheet---Active-Directory | 726 | AD + PowerShell enumeration methods |
| PrateekKumarSingh/CheatSheets | 437 | PowerShell/Exchange/SharePoint cheat sheets |
| s4ntrx/My-Windows-Cheat-sheet | 139 | Windows admin/security auditing commands |
| svetlyobg/CMDcommands | 1 | CMD/Batch/PowerShell sysadmin commands: networking, troubleshooting, AD, Exchange, IIS, Hyper-V |

Our detailed references: [`../command-reference/windows-cmd-powershell-master.md`](../command-reference/windows-cmd-powershell-master.md), [`../windows/30-day-windows/`](../windows/30-day-windows/README.md).

## 4. Payloads and vulnerability references

| Repository | Stars | Use |
|---|---:|---|
| swisskyrepo/PayloadsAllTheThings | 84,045 | Web payloads/bypasses for authorized training/CTF/pentest |
| danielmiessler/SecLists | 75,622 | Wordlists, usernames/passwords, URLs, patterns, fuzzing payloads |
| swisskyrepo/PayloadsAllTheThings website | — | Searchable web version |

Important: Payload repositories are references, not permission. Use payloads only against labs or explicit scope, prefer benign canaries, and follow program rules.

Our lab-safe payload pages: [`../vulnerabilities/payload-labs/README.md`](../vulnerabilities/payload-labs/README.md).

## 5. Bug bounty arsenals

| Repository | Stars | Use |
|---|---:|---|
| vavkamil/awesome-bugbounty-tools | 6,561 | Bug bounty tools list |
| devanshbatham/Awesome-Bugbounty-Writeups | 6,224 | Writeups by bug type |
| djadmin/awesome-bounty programs list | 6,040 | Programs and writeups |
| ngalongc/bug-bounty-reference | 4,326 | Writeups categorized by bug nature |
| dwisiswant0/awesome-oneliner-bugbounty | 3,231 | One-liner recon/tips |
| edoardottt/awesome-hacker-search-engines | 11,685 | Search engines for pentest/bug bounty/red-blue |

## 6. OSINT

| Repository | Stars | Use |
|---|---:|---|
| Astrosp/Awesome-OSINT-List | 4,841 | OSINT tools list |
| SherBlock Holmes / sherlock | — | Username search (check current maintained repo) |
| SpiderFoot | — | OSINT automation |
| recon-ng | — | OSINT framework |

See [`../resources/osint-resources.md`](../resources/osint-resources.md) and [`../enumeration/passive-osint.md`](../enumeration/passive-osint.md).

## 7. Labs and projects

| Repository / project | Use |
|---|---|
| OWASP Juice Shop | Modern vulnerable web/API app |
| OWASP WebGoat | Guided lessons |
| DVWA | Classic PHP vuln lab |
| OWASP crAPI | API security lab |
| madhuakula/kubernetes-goat | Kubernetes security playground |
| CarterPerez-dev/Cybersecurity-Projects | 70 beginner→advanced projects |
| LyleMi/Learn-Web-Hacking | Web hacking study notes |

## How to use an arsenal responsibly

1. **Read before running:** README, license, recent commits, issues.
2. **Check maintenance:** old payloads/tools may be outdated or unsafe.
3. **Isolate:** VM/container, host-only network, snapshots.
4. **Verify downloads:** official releases/checksums where available.
5. **Document:** why you use a repo, what version, what lab target.
6. **Contribute upstream:** fixes, translations, tests, documentation.

## Our arsenal map

```text
Linux days      → linux/30-day-linux/
Windows days    → windows/30-day-windows/
Command refs    → command-reference/
Python scripts  → command-reference/python-security-scripts.md
Payload labs    → vulnerabilities/payload-labs/
Tools           → tools/
Enumeration     → enumeration/
CS foundations  → computer-science/
Pentester path  → pentester-blueprint/
```
