#!/usr/bin/env sh
# Draws her pose at rest into src/assets/models/nekomai.still.webp (see still.ts).
# Run it again whenever the model changes; see in-browser.sh for what it needs.
set -eu
exec "$(dirname "$0")/in-browser.sh" still.ts drawStill src/assets/models/nekomai.still.webp
