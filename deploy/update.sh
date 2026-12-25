#!/usr/bin/env bash
# Puts the newest version of the site live. Run as root: cavinza-update
# The new version is built beside the running one. If it does not answer, the old one comes back.
set -euo pipefail
set -a; . /etc/cavinza.env; set +a
export PATH=/opt/node24/bin:$PATH HOME=/opt/cavinza
cd /opt/cavinza
as() { runuser -u cavinza -- env PATH="$PATH" HOME="$HOME" "$@"; }
[ -d repo ] || as git clone -q https://github.com/VEDMAN-Web/cavinza.git repo
as git -C repo fetch -q origin "$BRANCH"
SHA=$(as git -C repo rev-parse --short FETCH_HEAD); NEW=/opt/cavinza/releases/$SHA; OLD=$(readlink -f live || true)
[ "$OLD" = "$NEW" ] && [ "${1:-}" != force ] && { echo "Already live: $SHA"; exit 0; }
[ "$OLD" = "$NEW" ] && { NEW=$NEW-$(date +%s); }
as mkdir -p "$NEW"
as sh -c "git -C /opt/cavinza/repo archive $SHA | tar x -C $NEW"
cd "$NEW"
as nice -n 10 npm ci --no-audit --no-fund --silent
as node scripts/seed.js
as env NODE_OPTIONS=--max-old-space-size=1536 nice -n 10 npx next build > /opt/cavinza/build.log 2>&1 || { tail -30 /opt/cavinza/build.log; rm -rf "$NEW"; echo "Build failed. The site was not changed."; exit 1; }
ln -sfn "$NEW" /opt/cavinza/live; systemctl restart cavinza
for i in $(seq 1 20); do sleep 1; curl -fsS -o /dev/null "http://127.0.0.1:$PORT/perfumes" 2>/dev/null && { echo "Live: $SHA"; ls -1dt /opt/cavinza/releases/*/ | tail -n +4 | xargs -r rm -rf; exit 0; }; done
echo "The new version did not answer."; [ -n "$OLD" ] && { ln -sfn "$OLD" /opt/cavinza/live; systemctl restart cavinza; echo "The old version is back."; }; exit 1
