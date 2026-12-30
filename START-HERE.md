# Start Here

![Beginner path](assets/diagrams/learning-path.svg)

Welcome. This page gives you a safe, practical first route into cybersecurity.

## Step 0 — Read the rules

Read [`ETHICS.md`](ETHICS.md). Security knowledge is powerful. Use it to protect systems and only test systems you are explicitly allowed to test.

## Step 1 — Set up a safe practice environment

You do **not** need to attack the internet. Start with:

1. A host machine with at least 8 GB RAM (16 GB recommended).
2. [VirtualBox](https://www.virtualbox.org/) or [VMware Workstation Player](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion).
3. A Linux VM such as [Ubuntu](https://ubuntu.com/download/desktop) or [Kali Linux](https://www.kali.org/get-kali/).
4. An isolated lab network or host-only networking.
5. One intentionally vulnerable app:
   - [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)
   - [OWASP WebGoat](https://owasp.org/www-project-webgoat/)
   - [DVWA](https://github.com/digininja/DVWA)

See [`labs/home-lab.md`](labs/home-lab.md) and [`labs/docker-labs.md`](labs/docker-labs.md).

## Step 2 — Learn the minimum IT fundamentals

Start with these in order:

1. [`linux/README.md`](linux/README.md) — terminal, files, permissions, logs.
2. [`windows/README.md`](windows/README.md) — Windows basics, PowerShell, Event Viewer.
3. [`networking/README.md`](networking/README.md) — IP, ports, DNS, HTTP, TLS, Wireshark.
4. [`fundamentals/security-core.md`](fundamentals/security-core.md) — CIA triad, risk, threats, controls.

Do not rush this phase. Most advanced security work is easier when you understand how the underlying systems work.

## Pentester Blueprint + Computer Science

If you want the big picture, read:

- [Pentester Blueprint track](pentester-blueprint/README.md) — Technology + Hacking Knowledge + Hacker Mindset.
- [Computer Science track](computer-science/README.md) — how computers, operating systems, programming, data, algorithms, and networks work.

The [90-day plan](pentester-blueprint/90-day-plan.md) turns those tracks into weekly actions.

## Step 3 — Learn how web applications work

Read:

1. [`web-security/how-web-works.md`](web-security/how-web-works.md)
2. [`web-security/owasp-top-10.md`](web-security/owasp-top-10.md)
3. [`web-security/vulnerabilities/README.md`](web-security/vulnerabilities/README.md)
4. [`web-security/api-security.md`](web-security/api-security.md)

Practice in Juice Shop or PortSwigger Web Security Academy, not on random websites.

## Step 4 — Choose a direction

| Direction | Start here |
|---|---|
| Bug bounty / web hacking | [`bug-bounty/getting-started.md`](bug-bounty/getting-started.md) |
| CVE / source-code research | [`vulnerabilities/cve-research-workflow.md`](vulnerabilities/cve-research-workflow.md) |
| Blue team / SOC / DFIR | [`fundamentals/security-operations.md`](fundamentals/security-operations.md) |
| Cloud security | [`cloud-security/README.md`](cloud-security/README.md) |
| Privacy / data protection | [`data-privacy/README.md`](data-privacy/README.md) |
| Certifications / jobs | [`careers/certifications.md`](careers/certifications.md) |

## Step 5 — Build proof of learning

Create notes, diagrams, and small lab write-ups. A good beginner portfolio contains:

- A home-lab diagram.
- A Wireshark or networking lab note.
- A Linux hardening checklist.
- A Juice Shop or WebGoat lesson write-up.
- One responsible-disclosure or CVE-style report using the templates.

Use [`templates/lab-notes-template.md`](templates/lab-notes-template.md).

## Weekly starter schedule

| Day | Focus |
|---|---|
| Monday | Linux commands and filesystem |
| Tuesday | Networking and Wireshark |
| Wednesday | Security fundamentals + one video lesson |
| Thursday | Web security concept + vulnerable-app lab |
| Friday | Bug bounty methodology or CVE reading |
| Saturday | Hands-on lab / CTF |
| Sunday | Notes, summary, and next-week plan |

## If you feel overwhelmed

That is normal. Focus on **one layer at a time**:

```text
operating system → network → application → security flaw → safe validation → clear report
```

You do not need to know every tool. You need strong fundamentals, safe habits, and consistent practice.
