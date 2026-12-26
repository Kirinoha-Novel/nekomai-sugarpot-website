#!/usr/bin/env sh
# Traces the mask for her head into src/assets/models/nekomai.head.png (see headMask.ts).
# Run it again whenever the model changes (it takes a minute or so); see in-browser.sh
# for what it needs.
set -eu
exec "$(dirname "$0")/in-browser.sh" headMask.ts traceHead src/assets/models/nekomai.head.png
