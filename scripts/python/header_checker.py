#!/usr/bin/env python3
"""Check common security headers on a LAB URL (default localhost)."""
import argparse

def main():
    ap = argparse.ArgumentParser(description="Lab HTTP header checker")
    ap.add_argument("url", nargs="?", default="http://127.0.0.1:8000/")
    args = ap.parse_args()
    if "127.0.0.1" not in args.url and "localhost" not in args.url:
        print("WARNING: target is not localhost. Only run on authorized lab/scope targets.")
    try:
        import requests
    except ImportError:
        print("Install requests: pip install requests")
        return
    r = requests.get(args.url, timeout=5)
    print("status:", r.status_code)
    for k in ["Server", "Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options", "Referrer-Policy"]:
        print(f"{k}: {r.headers.get(k, '(missing)')}")

if __name__ == "__main__":
    main()
