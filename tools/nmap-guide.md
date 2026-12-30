# Nmap Detailed Guide (Lab/Authorized Only)

Nmap discovers live hosts, open ports, services, versions, OS hints, and runs NSE scripts. Use only on networks you own or are explicitly authorized to scan.

## Safe workflow

```bash
# Host discovery (lab subnet)
nmap -sn 192.168.56.0/24

# Common ports + service versions
nmap -sV -sC 192.168.56.10

# Save output
nmap -sV -sC -oN lab.nmap -oG lab.gnmap -oX lab.xml 192.168.56.10
```

## Key options

| Option | Meaning |
|---|---|
| `-sn` | Ping/host discovery only |
| `-Pn` | Skip host discovery; treat hosts as online |
| `-p 22,80,443` | Specific ports |
| `-p-` | All 65535 ports (heavy; lab only) |
| `-F` | Fast top-100 ports |
| `--top-ports 100` | Popular ports |
| `-sV` | Service/version detection |
| `-A` | Aggressive: OS, version, scripts, traceroute |
| `-O` | OS detection |
| `-sC` | Default NSE scripts |
| `--script vuln` | Vulnerability scripts; can be noisy/intrusive |
| `-T4` | Aggressive timing (lab) |
| `-oA name` | Save normal/grepable/XML |

## Interpreting results

- Open: service accepts connections.
- Closed: host responds, port closed.
- Filtered: firewall drops/blocks probes.
- Verify banners manually with `curl`, `nc`, or `openssl s_client` in labs.

## Output processing

```bash
grep -oP '\d+(?=/open)' lab.gnmap | sort -un | paste -sd,
grep "445/open" lab.gnmap
xsltproc lab.xml -o lab.html
```

## Safety

- Start with host discovery/common ports.
- Avoid `-T5`, `--script dos/exploit/brute`, and all-port scans unless explicitly allowed.
- Save output and document scope/timing.

Full imported reference: [`cheat-sheets/html/Nmap-CheatSheet.html`](cheat-sheets/html/Nmap-CheatSheet.html) and [`cheat-sheets/pdf/Nmap-CheatSheet.pdf`](cheat-sheets/pdf/Nmap-CheatSheet.pdf).
