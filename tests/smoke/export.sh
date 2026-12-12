#!/usr/bin/env bash
set -euo pipefail
driver=$1
artifacts=$2

"$driver" check / /projects /blog /cv
"$driver" check /cv/ '<title>CV | Reuben Roy' '"@type":"Person"'
"$driver" snapshot /cv.md --out "$artifacts/cv"
cmp "$artifacts/cv.body.html" src/content/cv.md
printf 'The served /cv.md matches src/content/cv.md. SHA-256 follows.\n' > "$artifacts/cv.txt"
shasum -a 256 src/content/cv.md >> "$artifacts/cv.txt"
"$driver" check /projects/ auto-apply
"$driver" snapshot /projects/ --out "$artifacts/projects"
python3 tests/smoke/projects.py "$artifacts/projects.body.html" | tee "$artifacts/projects.txt"
"$driver" check /projects/auto-apply/ 'Auto-Apply'
"$driver" check /blog/ 'Smoke Review'
"$driver" check /blog/post/smoke-review/ 'Smoke review content'
"$driver" check /side-track/ 'Side-Track'
"$driver" snapshot / --out "$artifacts/home"
