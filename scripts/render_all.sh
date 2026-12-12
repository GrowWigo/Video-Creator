#!/usr/bin/env bash
# Usage: render_all.sh <slug>  -> out/<slug>/long.mp4 + short-N.mp4
set -euo pipefail
slug=$1; mkdir -p out/$slug
node scripts/validate.js $slug
mkdir -p public/stories/$slug && cp data/stories/$slug/story.json public/stories/$slug/
npx remotion render Long out/$slug/long.mp4 --props="{\"slug\":\"$slug\"}"
n=$(node -e "console.log(require('./data/stories/$slug/story.json').shorts.length)")
for i in $(seq 0 $((n-1))); do
  npx remotion render Short out/$slug/short-$((i+1)).mp4 --props="{\"slug\":\"$slug\",\"index\":$i}"
done
bash scripts/thumbnail.sh $slug
