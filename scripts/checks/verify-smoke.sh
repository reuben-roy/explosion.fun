#!/usr/bin/env bash
set -euo pipefail

driver=.cursor/skills/verify-explosion/scripts/control-explosion
export EXPLOSION_STATE_BASE
EXPLOSION_STATE_BASE=$(mktemp -d)
export EXPLOSION_RUN_ID=agent-ready
artifacts=${CHECK_ARTIFACTS_DIR:-.checks/artifacts/verify-smoke}
mkdir -p "$artifacts" .checks
artifacts=$(cd "$artifacts" && pwd)
build_dir=$(mktemp -d .checks/smoke-build.XXXXXX)
repo=$PWD

cleanup() {
  "$driver" stop
  rm -rf "$EXPLOSION_STATE_BASE" "$build_dir"
}
trap cleanup EXIT

cp -R src docs public "$build_dir/"
mkdir -p "$build_dir/scripts" "$build_dir/tests/smoke"
cp scripts/sync-cv.mjs "$build_dir/scripts/"
cp tests/smoke/cms-fixture.mjs tests/smoke/font-fixture.cjs "$build_dir/tests/smoke/"
cp next.config.js jsconfig.json package.json "$build_dir/"
ln -s "$repo/node_modules" "$build_dir/node_modules"

if ! (
  cd "$build_dir"
  export NEXT_FONT_GOOGLE_MOCKED_RESPONSES="$PWD/tests/smoke/font-fixture.cjs"
  NODE_OPTIONS="${NODE_OPTIONS:+$NODE_OPTIONS }--import=./tests/smoke/cms-fixture.mjs" npm run build -- --no-lint
) > "$artifacts/build.txt" 2>&1; then
  tail -60 "$artifacts/build.txt"
  exit 1
fi
"$driver" launch --dir "$build_dir/out"
"$driver" doctor
for suite in tests/smoke/*.sh; do
  bash "$suite" "$driver" "$artifacts"
done
