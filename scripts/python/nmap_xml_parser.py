#!/usr/bin/env python3
"""Parse Nmap XML *you generated in a lab* into host/port/service rows."""
import argparse
import xml.etree.ElementTree as ET

def main():
    ap = argparse.ArgumentParser(description="Parse lab Nmap XML")
    ap.add_argument("xmlfile", nargs="?", default="lab.xml")
    args = ap.parse_args()
    tree = ET.parse(args.xmlfile)
    for host in tree.getroot().iter("host"):
        addr = host.findtext("./address[@addrtype='ipv4']")
        for port in host.iter("port"):
            svc = port.find("service")
            name = svc.get("name") if svc is not None else "?"
            ver = svc.get("version") if svc is not None else ""
            print(f"{addr} {port.get('portid')}/{port.get('protocol')} {name} {ver}".strip())

if __name__ == "__main__":
    main()
