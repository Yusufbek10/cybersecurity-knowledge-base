#!/usr/bin/env bash
# Read-only Linux lab audit. Run in your VM: bash linux_audit.sh
set -u
echo "=== OS ==="; uname -a; cat /etc/os-release 2>/dev/null | head -n 3 || true
echo "=== Identity ==="; id; whoami
echo "=== Listening ports ==="; ss -tulpn 2>/dev/null || ss -tuln
echo "=== Disk ==="; df -h | head -n 20
echo "=== Failed services ==="; systemctl --failed --no-pager 2>/dev/null || true
echo "=== Recent failed SSH (if log exists) ==="
grep -c "Failed password" /var/log/auth.log 2>/dev/null || echo "no /var/log/auth.log (journal systems: journalctl -u ssh)"
echo "=== World-writable files in /home (sample) ==="
find /home -xdev -perm -o+w -type f 2>/dev/null | head -n 20
echo "=== Done (read-only) ==="
