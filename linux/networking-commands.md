# Linux Networking Commands

Modern Linux systems often use `ip` and `ss`; older commands include `ifconfig` and `netstat`.

## Interfaces and addresses

```bash
ip addr
ip route
ip link show
```

## Listening ports and connections

```bash
ss -tulpn
ss -tnp
```

Flags:

- `-t` TCP.
- `-u` UDP.
- `-l` listening.
- `-p` process.
- `-n` numeric ports/addresses.

## DNS

```bash
dig example.com
dig +short example.com
nslookup example.com
cat /etc/resolv.conf
```

## Connectivity

```bash
ping -c 4 1.1.1.1
traceroute example.com
curl -I https://example.com
curl -v https://example.com
```

## SSH

```bash
ssh user@host
ssh -i key user@host
ssh -L 8080:localhost:80 user@host
```

Only use port forwarding on systems you are authorized to access.

## Firewall basics

UFW example:

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status verbose
```

## Transfer files safely

```bash
scp file.txt user@host:/tmp/
rsync -avz file.txt user@host:/tmp/
```

Verify destination paths and avoid copying secrets into shared locations.

## Packet observation

If installed:

```bash
sudo tcpdump -i eth0 port 53
sudo tcpdump -i lo -A port 8080
```

For richer analysis, use Wireshark. See [networking/wireshark.md](../networking/wireshark.md).

## Lab tasks

1. Find your IP address and default route.
2. List listening services and identify which should be exposed.
3. Resolve a domain with `dig`.
4. Make an HTTP request with `curl -v` and inspect headers.
5. Check SSH logs after a failed login.
