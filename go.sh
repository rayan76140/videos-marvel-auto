#!/bin/bash
cd "$(dirname "$0")" || exit 1
[ -d node_modules/three ] || npm ci --no-audit --no-fund --silent --ignore-scripts || exit 1
command -v ffmpeg >/dev/null || { S=$(command -v sudo); $S apt-get update -qq; $S apt-get install -y -qq ffmpeg >/dev/null; }
command -v ffmpeg >/dev/null || { echo "ERREUR : ffmpeg absent"; exit 1; }
[ -n "$CHROME" ] || for c in /opt/pw-browsers/chromium google-chrome chromium; do p=$(command -v "$c") && [ -f "$p" ] && export CHROME="$p" && break; done
export LEGER=1 SANS_GPU=1
exec node "$@"
