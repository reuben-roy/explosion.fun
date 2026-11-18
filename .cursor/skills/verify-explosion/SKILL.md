---
name: verify-explosion
description: Drive and verify the explosion.fun static site (Next.js static export served locally) over plain HTTP — launch, health-check, page assertions, evidence capture, teardown. Reach for it whenever behavior of the site's pages, routes, or build output must be proven rather than assumed.
---

# Verify explosion.fun

explosion.fun is a statically exported Next.js 15 site (`output: 'export'` in `next.config.js`).
There is no app server: verification serves the prebuilt `out/` directory over plain HTTP and
asserts on real served pages. The user path for this app *is* loading pages and reading them,
so fetching routes and asserting on status codes plus rendered content exercises the real path —
no internal setters or test-only endpoints are involved.

All commands below go through the bundled helper. It uses only `bash`, `python3`, and `curl`.

- Helper: `.cursor/skills/verify-explosion/scripts/control-explosion`
- Feature map: `.cursor/skills/verify-explosion/features/` (index at `features/README.md`)
- Run state: `/tmp/explosion-verify/<run-id>/` (server pid, port, url)
- Proof artifacts: `/tmp/explosion-verify/<run-id>/artifacts/` (survives cleanup by design)

Set `EXPLOSION_RUN_ID` to pick a stable run id (defaults to the shell PID). Every invocation
that needs the running instance takes `--run-id` or reads that variable. Different run ids on
different ports can run side by side — static files are never mutated by a drive.

## Launch

Serve the prebuilt static export:

```bash
.cursor/skills/verify-explosion/scripts/control-explosion launch
```

This picks a free port starting at 8321, starts `python3 -m http.server` rooted at `out/`,
waits until the port answers, and prints the base URL. Record the run id and URL for later steps.
To serve a specific build or port:

```bash
.cursor/skills/verify-explosion/scripts/control-explosion launch --port 8321 --dir out
```

To verify uncommitted source changes first, rebuild the export (requires CMS network access for
blog pages; offline this may fail — in that case say so and verify against the existing `out/`):

```bash
npm run build
```

Then launch as above. Teardown is under Cleanup below.

Ready means: the server process is alive AND `GET /` returns 200 with the homepage title
`Explosion.fun — A lab for things worth making`.

## Doctor

One read-only check, run first whenever anything looks off and before every drive:

```bash
.cursor/skills/verify-explosion/scripts/control-explosion doctor
```

It verifies: state files exist for the run id, the recorded PID is alive, the recorded port
is owned by that PID, the base URL answers 200, and the homepage carries the expected title.
It also prints the repo `main` SHA so evidence can be tied to a build. Any failure prints
which check failed; do not drive an instance that fails doctor — relaunch instead.

Never drive the user's own dev server (`npm run dev`, default port 3000) or the live site:
only drive an instance this skill launched.

## Drive

Recipe: `fetch` a route, assert HTTP 200, assert on content strings taken from the feature map.
Exact commands:

```bash
# Fetch and print status + matched proof lines
.cursor/skills/verify-explosion/scripts/control-explosion check /cv/ \
  '<title>CV | Reuben Roy' '"@type":"Person"' 'src/content/cv.md'
```

Wait — the third pattern above is illustrative; use the literal patterns listed in the feature
file you are driving (each feature file's `Driving it with control-explosion` section gives
the exact `check` invocations). A `check` fails non-zero on first missing pattern and prints
which one, so failures point at the page, not the harness.

Conventions (also stated in `features/README.md`):

- Start every recipe from the baseline (fresh launch of the current `out/`) unless the feature
  file's preconditions say otherwise.
- Treat every path and pattern as literal. Keep trailing slashes: the export uses
  `trailingSlash: true`, so `/cv/` serves `out/cv/index.html` but `/cv` may 404 or redirect
  depending on the static server.
- Prefer `<title>` contents, visible headings, and JSON-LD markers over fragile full-body hashes.
- The D3/Three.js interactive pages (`/projects/time-management`, `/projects/youtube-scholar`,
  solar-system post) render charts client-side from `public/data/*.json`; over plain HTTP you
  can only prove the shell, the data-file links, and the JSON artifacts themselves — never claim
  a chart rendered without a real browser. Each affected feature file says exactly this.

## Evidence

For each driven feature, capture the action and the resulting state:

```bash
.cursor/skills/verify-explosion/scripts/control-explosion snapshot /cv/ --out artifacts/cv-page
```

`snapshot` writes `<out>.headers.txt` (response headers), `<out>.body.html` (full response body),
and prints the HTTP status plus SHA-256 of the body to stdout for the report. Capture the
action (the exact `check` command and its output) alongside the state (the snapshot files).

Proof standards:

- Exercise the real user path: `GET` the public route a visitor loads, not a partial or
  internal file.
- Capture the action and the resulting state, not just the final screen (command output plus
  snapshot files).
- Verify side effects where the feature has them: `/cv.md` byte-identical to `src/content/cv.md`
  (the `sync-cv.mjs` contract), data JSON present under `/data/` for dashboard pages.
- No mocks anywhere: the server is the real build output and there are no external calls at
  serve time (CMS fetch happens at build time).

## Cleanup

```bash
.cursor/skills/verify-explosion/scripts/control-explosion stop
```

This kills only the server PID recorded for the run id and removes the server state files
(`pid`, `port`, `url`). It never touches `artifacts/`. After every run — pass or fail — execute
`stop`, then confirm the proof artifacts still exist:

```bash
ls /tmp/explosion-verify/<run-id>/artifacts/
```

A cleanup that eats the proof fails verification. Also rerun `stop` after every failed
iteration so broken attempts do not strand processes and ports. Never kill by process name
(`pkill -f http.server` risks killing unrelated servers); kill only what this skill started.

## Helpers

The skill ships one helper. It is executable; invoke it exactly as shown above.

- `scripts/control-explosion launch [--port N] [--dir out] [--run-id ID]` — start the
  static server for a run, print the base URL.
- `scripts/control-explosion doctor [--run-id ID]` — read-only health check, exit non-zero
  with the failing check named.
- `scripts/control-explosion check <path> <pattern>... [--run-id ID]` — assert 200 plus
  every literal pattern, print matches.
- `scripts/control-explosion snapshot <path> --out <prefix> [--run-id ID]` — save headers
  and body evidence, print status and body SHA-256.
- `scripts/control-explosion stop [--run-id ID]` — tear down this run's server only.
