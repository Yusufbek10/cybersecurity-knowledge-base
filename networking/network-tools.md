# Network Tools

Use these tools only on your own network, lab, or authorized scope.

## Command-line basics

### ping

Tests basic reachability and latency using ICMP.

```bash
ping -c 4 example.com
```

### traceroute / tracert

Shows the path packets take.

```bash
traceroute example.com
tracert example.com
```

### dig / nslookup

DNS lookup.

```bash
dig example.com
dig MX example.com
nslookup example.com
```

### curl

HTTP client useful for inspecting headers and APIs.

```bash
curl -I https://example.com
curl -v https://example.com
```

### ssh / scp / rsync

Remote access and file transfer.

### ip / ss

Linux interface, route, and socket inspection.

## Graphical and security tools

- [Wireshark](https://www.wireshark.org/): packet capture and analysis.
- [Nmap](https://nmap.org/): host/service discovery and port scanning.
- [Zenmap](https://nmap.org/zenmap/): optional Nmap GUI.
- [Angry IP Scanner](https://angryip.org/): simple network scanner.
- [Advanced IP Scanner](https://www.advanced-ip-scanner.com/): Windows network inventory.
- [Burp Suite Community](https://portswigger.net/burp/communitydownload): web proxy and testing.
- [OWASP ZAP](https://www.zaproxy.org/): open-source web proxy/scanner.
- [CyberChef](https://gchq.github.io/CyberChef/): encoding/decoding/data transformation.

## Nmap safety

Only scan networks you own or are explicitly authorized to test. In a lab:

```bash
nmap -sn 192.168.56.0/24
nmap -sV -p 22,80,443 192.168.56.10
```

Avoid aggressive scans on shared networks.

## Browser tools

- Developer Tools Network tab.
- Security tab for certificates.
- Cookie/storage viewers.
- Proxy extensions such as FoxyProxy for lab use.

## Related

- [Wireshark basics](wireshark.md)
- [Essential security tools](../tools/essential-tools.md)
