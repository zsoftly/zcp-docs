#!/usr/bin/env bash
# Add Core's public product docs to the release tarball under /docs (ZCP-1804).
# The pin lives in core-docs.env. REGISTRY_TOKEN must be able to read the image.

set -euo pipefail

TARBALL="${1:?Usage: .github/scripts/add-core-docs.sh <release-tarball> [pin-file]}"
PIN_FILE="${2:-core-docs.env}"

fail() {
  echo "[FAIL] $*"
  exit 1
}

# The release artifact carries the source revision's pin as data.
CORE_DOCS_IMAGE="" CORE_DOCS_DIGEST="" CORE_DOCS_RELEASE="" CORE_DOCS_CONSOLE_URL=""
while IFS= read -r line || [[ -n "$line" ]]; do
  case "$line" in
    '' | \#*) continue ;;
  esac
  key="${line%%=*}"
  case "$key" in
    CORE_DOCS_IMAGE | CORE_DOCS_DIGEST | CORE_DOCS_RELEASE | CORE_DOCS_CONSOLE_URL)
      [[ -z "${!key}" ]] || fail 'Duplicate setting in the Core docs pin'
      value="${line#*=}"
      [[ -n "$value" && "$value" != "$line" ]] || fail 'Empty setting in the Core docs pin'
      printf -v "$key" '%s' "$value"
      ;;
    *) fail 'Unexpected setting in the Core docs pin' ;;
  esac
done <"$PIN_FILE"

[[ "$CORE_DOCS_IMAGE" == ghcr.io/zsoftly/zcp-core-docs ]] || fail "CORE_DOCS_IMAGE must point to the Core docs package"
[[ "${CORE_DOCS_DIGEST:-}" =~ ^sha256:[0-9a-f]{64}$ ]] || fail "CORE_DOCS_DIGEST is not a sha256 digest"
[[ "${CORE_DOCS_RELEASE:-}" =~ ^[0-9a-f]{40}$ ]] || fail "CORE_DOCS_RELEASE is not a full commit SHA"
[[ "$CORE_DOCS_CONSOLE_URL" == https://console.zcp.zsoftly.ca/ ]] || fail "CORE_DOCS_CONSOLE_URL must be the approved console address"
[[ -f "$TARBALL" ]] || fail "release tarball not found at $TARBALL"
: "${REGISTRY_TOKEN:?REGISTRY_TOKEN is required}"

work="$(mktemp -d "${RUNNER_TEMP:-/tmp}/core-docs.XXXXXX")"
ref="${CORE_DOCS_IMAGE}@${CORE_DOCS_DIGEST}"
container=""

cleanup() {
  if [[ -n "$container" ]]; then
    docker rm -f "$container" >/dev/null 2>&1 || true
  fi
  docker rmi -f "$ref" >/dev/null 2>&1 || true
  rm -rf "$work"
}
trap cleanup EXIT

# A private Docker config keeps the login out of the runner's shared one.
export DOCKER_CONFIG="$work/docker"
mkdir -p "$DOCKER_CONFIG" "$work/site"
printf '%s' "$REGISTRY_TOKEN" | docker login ghcr.io -u "${GITHUB_ACTOR:-zcp-docs}" --password-stdin >/dev/null

docker pull --quiet "$ref" >/dev/null
# The image is FROM scratch with no command, so docker create needs one. It never runs.
container="$(docker create "$ref" /unused)"
docker cp "$container:/docs" "$work/docs"

for language in en fr; do
  [[ -f "$work/docs/$language/index.html" ]] || fail "Core docs have no /docs/$language/index.html"
done

# The site serves *.js and *.css as immutable for a year, and Core's asset names
# carry no hash, so the release ID in the query string makes each release fetch
# its own copy.
version="${CORE_DOCS_RELEASE:0:8}"
find "$work/docs" -name '*.html' -print0 \
  | xargs -0 perl -pi -e "
      s{class=\"console\" href=\"/\"}{class=\"console\" href=\"${CORE_DOCS_CONSOLE_URL}\"}g;
      s{\"/docs/docs\.js\"}{\"/docs/docs.js?v=${version}\"}g;
      s{\"/docs/docs\.css\"}{\"/docs/docs.css?v=${version}\"}g;
    "

if grep -rlq --include='*.html' 'class="console" href="/"' "$work/docs"; then
  fail "a console link still points at this site's home page"
fi
grep -q "href=\"${CORE_DOCS_CONSOLE_URL}\"" "$work/docs/en/index.html" || fail "the console link was not rewritten"

tar -xzf "$TARBALL" -C "$work/site"
[[ ! -e "$work/site/docs" ]] || fail "the Astro build already has /docs; it would collide with Core's docs"
cp -R "$work/docs" "$work/site/docs"
printf '%s\n' "$CORE_DOCS_RELEASE" >"$work/site/docs/core-release.txt"
tar -czf "$TARBALL" -C "$work/site" .

pages="$(find "$work/site/docs" -name 'index.html' | wc -l | tr -d ' ')"
echo "[OK] added Core docs ${version} (${pages} pages) from ${ref}"
