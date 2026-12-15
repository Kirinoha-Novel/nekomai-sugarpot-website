#!/usr/bin/env sh
# Runs a function from one of these scripts in a browser on the dev server and
# writes the data URL it resolves to into a file:
#   in-browser.sh <module under scripts/> <exported function> <output file>
# Used by head-mask.sh and still.sh, which draw from the model. Needs the dev
# server running (`astro dev --background`) and agent-browser on the PATH
# (`nix develop`).
set -eu
cd "$(dirname "$0")/.."
module="$1"
run="$2"
out="$3"
url="${DEV_URL:-http://localhost:4321}"

export AGENT_BROWSER_SESSION="in-browser-$run"
agent-browser open "$url/teapot" >/dev/null
# it may take longer than one eval may wait: start it, then ask until it is done
agent-browser eval "import('/scripts/$module').then((m) => m.$run()).then(
  (url) => { window.result = url; },
  (error) => { window.result = 'failed: ' + error; }), 'started'" >/dev/null
while :; do
  sleep 2
  result="$(agent-browser eval "window.result ?? ''")"
  [ "$result" = '""' ] || break
done
agent-browser close >/dev/null
case "$result" in '"failed'*) echo "$result" >&2; exit 1 ;; esac

# a quoted data URL: keep the base64 between the comma and the closing quote
printf '%s' "$result" | sed 's/^"[^,]*,//; s/"$//' | base64 -d >"$out"
echo "wrote $out"
