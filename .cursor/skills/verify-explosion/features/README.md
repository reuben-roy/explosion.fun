# explosion.fun verification map

This directory is the maintained source for verifying the user-facing behavior of explosion.fun.
Read this index before driving the site, then use the matching feature file as the recipe.

## Baseline preconditions

- Serve the static export with `control-explosion launch` (serves `out/`, prints the base URL).
- Export `EXPLOSION_RUN_ID` (or pass `--run-id`) so every command in a run addresses the same instance.
- Rebuild with `npm run build` first only when verifying uncommitted source changes; otherwise
  verify the existing `out/` and say so in the report.
- Run `control-explosion doctor` and require OK before every drive.
- Never drive an instance this skill did not start (no `npm run dev`, no live site).

## Driving conventions

- Start every recipe from the baseline state unless its preconditions say otherwise.
- Treat every path and quoted pattern as literal. Keep trailing slashes: the export uses
  `trailingSlash: true`, so `/cv/` works but `/cv` may not.
- Run page assertions through `control-explosion check <path> <pattern>...`.
- Capture proof with `control-explosion snapshot <path> --out artifacts/<name>`.
- Restore nothing: drives are read-only GETs against static files; there is no state to reset.
  Do not remove proof artifacts during cleanup.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen: report the exact
  `check` command and its output plus the snapshot files and body SHA-256.
- Proof for a page is: HTTP 200, the title/heading patterns from its feature file, and a snapshot
  (headers + full body) showing the same.
- Mutation-style proof (byte comparisons, e.g. `/cv.md` vs source) includes the comparison command
  and its output.
- Record the feature ID and route used with every artifact.
- Report an unreachable route with the attempted command and the HTTP status received.
- Do not report a skipped entry point as verified through a different path. In particular, never
  claim a D3/Three.js chart rendered on the basis of an HTTP fetch — the shell and data files are
  verifiable; pixels require a real browser and must be reported as skipped without one.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior.
It then uses exactly four H2 sections in this order.

1. `Sub-features` lists short IDs with one line for each behavior.
2. `How to get to it (user POV)` lists every user entry point.
3. `Driving it with control-explosion` starts with `Preconditions:` and uses labeled bullets that
   pair each user action with an exact command and observable result.
4. `Gotchas` lists traps that can waste or invalidate a verification run.

Keep implementation details out of the map. Name only user paths, stable handles, required state,
commands, and observable proof.

## Features

- [Home](./home.md) covers the landing page shell, project/blog entry points, and feed cards.
- [Blog](./blog.md) covers the blog index, ranked reviews, and CMS-backed post pages.
- [CV](./cv.md) covers the rendered CV, agent-readable Markdown, and structured data.
- [Projects](./projects.md) covers the project hub and dashboard pages with data artifacts.
- [Side-Track](./side-track.md) covers the product shell: landing, changelog, legal, support.
