#!/usr/bin/env bash
# Lumen one-line installer (curl | bash)
#   curl -fsSL https://raw.githubusercontent.com/baodium/baodium-home/refs/heads/main/public/lumen/install.sh | bash
set -euo pipefail

# jsDelivr is primary (GitHub raw caches aggressively). Override with LUMEN_UPDATE_BASE.
PRIMARY="${LUMEN_UPDATE_BASE:-https://cdn.jsdelivr.net/gh/baodium/baodium-home@main/public/lumen}"
FALLBACK="${LUMEN_UPDATE_FALLBACK:-https://raw.githubusercontent.com/baodium/baodium-home/refs/heads/main/public/lumen}"
RELEASE_BASE="${LUMEN_RELEASE_BASE:-https://github.com/baodium/baodium-home/releases/download}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo ""
echo "  Lumen installer (curl)"
echo "  ─────────────────────"

MANIFEST="$TMP/latest.json"
BASE="$PRIMARY"
if ! curl -fsSL "$PRIMARY/latest.json" -o "$MANIFEST"; then
  echo "  Primary channel failed — trying GitHub raw…"
  BASE="$FALLBACK"
  if ! curl -fsSL "$FALLBACK/latest.json" -o "$MANIFEST"; then
    echo "  ERROR: could not download latest.json from:"
    echo "    $PRIMARY"
    echo "    $FALLBACK"
    exit 1
  fi
fi
# Prefer the release-attached latest.json when present (always matches the binaries).
REL_MANIFEST_URL="$(python3 -c 'import json,sys; j=json.load(open(sys.argv[1])); print((j.get("releaseBase") or "")+"/"+(j.get("tag") or "")+"/latest.json")' "$MANIFEST" 2>/dev/null || true)"
if [[ -n "$REL_MANIFEST_URL" ]] && curl -fsSL "$REL_MANIFEST_URL" -o "$TMP/rel-latest.json"; then
  mv "$TMP/rel-latest.json" "$MANIFEST"
  echo "  Manifest: release channel"
fi

VERSION="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' "$MANIFEST" 2>/dev/null \
  || node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).version)' "$MANIFEST")"
TAG="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("tag") or ("lumen-v"+json.load(open(sys.argv[1]))["version"]))' "$MANIFEST" 2>/dev/null \
  || node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));console.log(j.tag||("lumen-v"+j.version))' "$MANIFEST")"
INSTALLER_URL="$(python3 -c 'import json,sys; j=json.load(open(sys.argv[1])); print(j.get("installerUrl") or "")' "$MANIFEST" 2>/dev/null || true)"
if [[ -z "$INSTALLER_URL" ]]; then
  INSTALLER_URL="$RELEASE_BASE/$TAG/Install-Lumen.command"
fi
SHA="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("installerSha256") or "")' "$MANIFEST" 2>/dev/null || true)"

echo "  Latest: v$VERSION"
echo "  Fetch:  $INSTALLER_URL"

INSTALLER="$TMP/Install-Lumen.command"
curl -fsSL "$INSTALLER_URL" -o "$INSTALLER"
SIZE=$(wc -c < "$INSTALLER" | tr -d ' ')
if [[ "$SIZE" -lt 50000 ]]; then
  echo "  ERROR: download looks too small ($SIZE bytes). Got an HTML error page?"
  head -c 200 "$INSTALLER"; echo
  exit 1
fi

if [[ -n "$SHA" ]]; then
  if command -v shasum >/dev/null 2>&1; then
    GOT="$(shasum -a 256 "$INSTALLER" | awk '{print $1}')"
  else
    GOT="$(sha256sum "$INSTALLER" | awk '{print $1}')"
  fi
  if [[ "$GOT" != "$SHA" ]]; then
    echo "  ERROR: checksum mismatch"
    echo "  expected $SHA"
    echo "  got      $GOT"
    exit 1
  fi
  echo "  Checksum OK"
fi

chmod +x "$INSTALLER"
# Preserve OPENAI_API_KEY if exported; installer also keeps existing AI settings.
bash "$INSTALLER" "$@"
