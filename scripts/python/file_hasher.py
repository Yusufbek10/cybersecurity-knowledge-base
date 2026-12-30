#!/usr/bin/env python3
"""Create a SHA-256 manifest for a lab folder (read-only)."""
import argparse, hashlib
from pathlib import Path

def sha256(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()

def main():
    ap = argparse.ArgumentParser(description="Hash lab files")
    ap.add_argument("folder", nargs="?", default=".")
    ap.add_argument("-o", "--output", default="manifest.sha256")
    args = ap.parse_args()
    root = Path(args.folder)
    lines = []
    for p in sorted(x for x in root.rglob("*") if x.is_file()):
        lines.append(f"{sha256(p)}  {p}")
    Path(args.output).write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Wrote {len(lines)} hashes to {args.output}")

if __name__ == "__main__":
    main()
