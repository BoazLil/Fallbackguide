#!/usr/bin/env bash
set -euo pipefail

TOKEN="${FALLBACKGUIDE_VERCEL_TOKEN:-}"
SCOPE="${FALLBACKGUIDE_VERCEL_SCOPE:-}"
CLI="${VERCEL_CLI_BIN:-$HOME/.npm-global/bin/vercel}"

if [[ -z "$TOKEN" ]]; then
  echo "Missing FALLBACKGUIDE_VERCEL_TOKEN" >&2
  exit 1
fi

if [[ ! -x "$CLI" ]]; then
  CLI="$(command -v vercel || true)"
fi

if [[ -z "$CLI" ]]; then
  echo "Vercel CLI not found. Set VERCEL_CLI_BIN or install vercel." >&2
  exit 1
fi

if [[ $# -eq 0 ]]; then
  set -- --help
fi

case "${1:-}" in
  whoami|login|logout|switch|teams|team)
    exec "$CLI" "$@" --token "$TOKEN"
    ;;
  *)
    if [[ -n "$SCOPE" ]]; then
      exec "$CLI" "$@" --token "$TOKEN" --scope "$SCOPE"
    fi
    exec "$CLI" "$@" --token "$TOKEN"
    ;;
esac
