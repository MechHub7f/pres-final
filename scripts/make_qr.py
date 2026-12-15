#!/usr/bin/env python3
"""Generate ``qr.svg`` for the pres-final deck from ``site.config.json``.

Usage (from the repository root):

    python3 scripts/make_qr.py

The script reads the ``url`` field of ``site.config.json``, renders a QR code
with the Python ``qrcode`` package (``SvgPathImage``) and writes ``qr.svg`` to
the repository root. It prints the url it encoded.

It never installs anything: when ``qrcode`` is missing it prints the install
command and exits with status 1.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
CONFIG_PATH = ROOT / "site.config.json"
OUTPUT_PATH = ROOT / "qr.svg"
INSTALL_COMMAND = 'python3 -m pip install --user "qrcode[pil]"'


def read_url(path: Path) -> str:
    """Return the non-empty ``url`` string from the JSON config file.

    Exits with a message when the file is missing, is not JSON, or has no
    usable url, because a QR code without a target is worse than no file.
    """
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        sys.exit(f"missing config file: {path}")
    except json.JSONDecodeError as error:
        sys.exit(f"{path} is not valid JSON: {error}")

    url = data.get("url") if isinstance(data, dict) else None
    if not isinstance(url, str) or not url.strip():
        sys.exit(f"{path} needs a non-empty string url")
    return url.strip()


def add_description(path: Path, url: str) -> None:
    """Add a ``<desc>`` naming the url so the SVG states what it encodes.

    ``SvgPathImage`` only writes the path data, and the file test reads the url
    out of the SVG text, so the description keeps that check honest after a
    regeneration.
    """
    text = path.read_text(encoding="utf-8")
    if "<desc>" in text:
        return

    start = text.find("<svg")
    if start == -1:
        return
    end = text.find(">", start)
    if end == -1:
        return

    description = f"\n<desc>{escape(url)}</desc>"
    path.write_text(text[: end + 1] + description + text[end + 1 :], encoding="utf-8")


def main() -> int:
    """Write ``qr.svg`` for the configured url and print that url."""
    url = read_url(CONFIG_PATH)

    try:
        import qrcode
        from qrcode.image.svg import SvgPathImage
    except ImportError:
        print("The Python package 'qrcode' is not installed.", file=sys.stderr)
        print("Install it with:", file=sys.stderr)
        print(f"    {INSTALL_COMMAND}", file=sys.stderr)
        return 1

    image = qrcode.make(url, image_factory=SvgPathImage)
    image.save(str(OUTPUT_PATH))
    add_description(OUTPUT_PATH, url)

    print(url)
    print(f"wrote {OUTPUT_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
