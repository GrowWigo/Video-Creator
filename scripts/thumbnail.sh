#!/usr/bin/env bash
# Usage: thumbnail.sh <slug> -> out/<slug>/thumbnail.png (1280x720, title on hook scene)
set -euo pipefail
mkdir -p out/$1 public/stories/$1 && cp data/stories/$1/story.json public/stories/$1/
npx remotion still Thumb out/$1/thumbnail.png --frame=40 --props="{\"slug\":\"$1\"}"
