#!/usr/bin/env bash
# Prove that the committed V1 (legacy CMP) snapshot is exactly what starlight-versions generates
# from its pinned source commit. The snapshot has hundreds of generated files, too many for a
# line-by-line review, so this check stands in for one.
#
# Usage: .github/scripts/check-v1-snapshot.sh [--write]
#   --write  replace the committed snapshot with a freshly generated one instead of checking it.

set -euo pipefail

# The commit the snapshot is generated from: main with the zcp-docs#209 legacy fixes, plus the
# versioning code, plus the French encryption pages synced with English (ZCP-2046). It holds no snapshot, so building it makes the plugin generate one.
SOURCE_SHA='4d3d1bc5eccea1534bb3bc56cd09c1253c1489ba'

MODE="${1:-check}"
REPO_ROOT="$(git rev-parse --show-toplevel)"
WORK_DIR="$(mktemp -d)"
trap 'rm -rf "$WORK_DIR"' EXIT

# Lists the snapshot files under a directory: every */v1/* file and the version's sidebar config.
list_snapshot() {
  (
    cd "$1"
    find src public -path '*/v1/*' -type f
    if [ -f src/content/versions/v1.json ]; then echo src/content/versions/v1.json; fi
  ) | LC_ALL=C sort
}

if [ "$MODE" = check ] && [ -z "$(list_snapshot "$REPO_ROOT")" ]; then
  echo '[INFO] No V1 snapshot is committed; nothing to check.'
  exit 0
fi

echo "[INFO] Generating the V1 snapshot from ${SOURCE_SHA}"
if ! git -C "$REPO_ROOT" cat-file -e "${SOURCE_SHA}^{commit}" 2>/dev/null; then
  git -C "$REPO_ROOT" fetch --quiet --no-tags --depth=1 origin "$SOURCE_SHA"
fi
git -C "$REPO_ROOT" archive "$SOURCE_SHA" | tar -x -C "$WORK_DIR"

(
  cd "$WORK_DIR"
  pnpm install --frozen-lockfile --silent
  pnpm exec astro build --silent
  # Format the generated files the way the repository formats everything else.
  pnpm exec prettier --write --log-level warn src/content/docs/v1 src/content/docs/fr/v1 \
    src/content/versions
)

if [ "$MODE" = --write ]; then
  list_snapshot "$REPO_ROOT" | (cd "$REPO_ROOT" && xargs rm -f)
  list_snapshot "$WORK_DIR" | (cd "$WORK_DIR" && xargs tar -cf -) | tar -x -C "$REPO_ROOT"
  echo "[OK] Wrote $(list_snapshot "$WORK_DIR" | wc -l | tr -d ' ') snapshot files"
  exit 0
fi

if ! diff -u <(list_snapshot "$WORK_DIR") <(list_snapshot "$REPO_ROOT"); then
  echo '[ERROR] The committed snapshot has different files from the generated one (- generated, + committed).'
  exit 1
fi

changed=0
while IFS= read -r file; do
  if ! cmp -s "$WORK_DIR/$file" "$REPO_ROOT/$file"; then
    echo "[ERROR] Differs from the generated snapshot: $file"
    changed=1
  fi
done < <(list_snapshot "$WORK_DIR")

if [ "$changed" -ne 0 ]; then
  echo '[ERROR] Regenerate with .github/scripts/check-v1-snapshot.sh --write, or fix the source.'
  exit 1
fi

echo "[OK] The V1 snapshot matches ${SOURCE_SHA} ($(list_snapshot "$WORK_DIR" | wc -l | tr -d ' ') files)"
