#!/usr/bin/env sh
# Traces the mask for her head into src/assets/models/nekomai.head.png (see headMask.ts).
# Run it again whenever the model changes, with the dev server running
# (`astro dev --background`) and agent-browser on the PATH (`nix develop`).
set -eu
cd "$(dirname "$0")/.."
url="${DEV_URL:-http://localhost:4321}"
out=src/assets/models/nekomai.head.png

export AGENT_BROWSER_SESSION=head-mask
agent-browser open "$url/teapot" >/dev/null
# tracing takes a minute or so, longer than one eval may wait: start it, then ask until it is done
agent-browser eval "import('/scripts/headMask.ts').then((m) => m.traceHead()).then(
  (png) => { window.headMask = png; },
  (error) => { window.headMask = 'failed: ' + error; }), 'started'" >/dev/null
while :; do
  sleep 5
  result="$(agent-browser eval "window.headMask ?? ''")"
  [ "$result" = '""' ] || break
done
agent-browser close >/dev/null
case "$result" in '"failed'*) echo "$result" >&2; exit 1 ;; esac

# a quoted data URL: keep the base64 between the comma and the closing quote
printf '%s' "$result" | sed 's/^"[^,]*,//; s/"$//' | base64 -d >"$out"
echo "wrote $out"
