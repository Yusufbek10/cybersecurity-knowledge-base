#!/usr/bin/env python3
"""Count failed logins by user/IP in a lab/synthetic auth log. Read-only."""
import argparse, re
from collections import Counter
from pathlib import Path

def main():
    ap = argparse.ArgumentParser(description="Lab auth-log analyzer (read-only)")
    ap.add_argument("logfile", nargs="?", default="../labs-data/auth.log")
    args = ap.parse_args()
    text = Path(args.logfile).read_text(encoding="utf-8", errors="ignore").splitlines()
    users, ips = Counter(), Counter()
    ok = 0
    for line in text:
        if "Failed password" in line:
            m = re.search(r"for (?:invalid user )?(\S+) from (\S+)", line)
            if m:
                users[m.group(1)] += 1
                ips[m.group(2)] += 1
        if "Accepted publickey" in line or "Accepted password" in line:
            ok += 1
    print("Failed by user:", users.most_common(10))
    print("Failed by IP:", ips.most_common(10))
    print("Accepted total:", ok)

if __name__ == "__main__":
    main()
