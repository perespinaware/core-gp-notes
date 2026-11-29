#!/bin/sh
# Rebuild the dark versions of every PDF guide (run from the site root after replacing any guide).
for f in guides/*.pdf; do case "$f" in *_Dark.pdf) continue;; esac; python3 tools/darken_pdf.py "$f" "${f%.pdf}_Dark.pdf"; done
