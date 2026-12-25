#!/bin/zsh
# Rebuild pocket_crew/web/pixel from the pinned Pixel Agents source. Only needed when motor.ts or the pin changes.
# Optional argument: an existing clone with its packages installed.
set -eu
here=${0:A:h}
out=${here:h}/pocket_crew/web/pixel
commit=746663cbc0a35ac7a9ed27b2e5f26f1ad5fe38bc
src=${1:-}
if [[ -z $src ]]; then
  src=$(mktemp -d)
  git clone -q --filter=blob:none https://github.com/pixel-agents-hq/pixel-agents.git "$src"
  git -C "$src" checkout -q $commit
  (cd "$src" && npm ci --ignore-scripts --no-audit --no-fund)
fi
[[ $(git -C "$src" rev-parse HEAD) == $commit ]] || { print "Stopped: expected commit $commit"; exit 1; }
mkdir -p "$src/webview-ui/src/ofis"
cp "$here/motor.ts" "$src/webview-ui/src/ofis/"
cp "$here/vite.config.ts" "$src/webview-ui/vite.ofis.config.ts"
cd "$src/webview-ui"
npx --no-install tsc -p tsconfig.app.json --noEmit
OFIS_OUT="$out" npx --no-install vite build -c vite.ofis.config.ts --logLevel warn
cp "$src/LICENSE" "$out/LICENSE"
cp "$src/webview-ui/public/fonts/FSPixelSansUnicode-Regular.woff2" "$out/"
ls -l "$out"
