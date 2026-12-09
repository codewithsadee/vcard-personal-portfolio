#!/usr/bin/env python3
"""Ajoute ?v=<empreinte> aux liens CSS/JS locaux des pages HTML.

L'empreinte vient du contenu du fichier : elle ne change que si le fichier
change, ce qui oblige les navigateurs à reprendre la nouvelle version
au lieu de garder l'ancienne en cache.

À lancer avant chaque mise en ligne :  python3 scripts/version-assets.py
"""
import hashlib
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ["index.html", "project-details.html", "404.html"]
LINK = re.compile(r'((?:href|src)=")((?:\./|/)?assets/[^"?#]+\.(?:css|js))(?:\?v=[0-9a-f]*)?(")')


def stamp(match):
    path = match.group(2)
    file = ROOT / path.removeprefix("./").lstrip("/")
    if not file.is_file():
        return match.group(0)
    digest = hashlib.sha256(file.read_bytes()).hexdigest()[:8]
    return f"{match.group(1)}{path}?v={digest}{match.group(3)}"


for name in PAGES:
    page = ROOT / name
    before = page.read_text(encoding="utf-8")
    after = LINK.sub(stamp, before)
    if after != before:
        page.write_text(after, encoding="utf-8")
        print(f"{name} : liens mis à jour")
    else:
        print(f"{name} : déjà à jour")
