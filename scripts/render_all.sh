#!/bin/bash
# usage: scripts/render_all.sh swiss spotlight uistory
for s in "$@"; do npx remotion render --concurrency=4 src/index.ts Reel out/reel-$s.mp4 --props=data/reel-$s.json > /tmp/render-$s.log 2>&1; done
