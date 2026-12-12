# Projects

Projects is the portfolio hub at `/projects` plus one page per build: Auto-Apply, Greatness,
Side-Track, YouTube Scholar, Time Management, Agent-Star-Growth, Employment-by-Sex. Dashboard-style
pages consume pre-aggregated JSON under `/data/` produced offline by `scripts/`.

## Sub-features

- `projects-hub` lists every project with links to its page.
- `projects-deep-dive` renders a project's write-up (e.g. Auto-Apply).
- `projects-dashboard` serves a data page shell plus its JSON artifacts (e.g. Time Management).

## How to get to it (user POV)

- Open `/projects` and follow any project card.
- Open a project URL directly, e.g. `/projects/auto-apply`.

## Driving it with control-explosion

Preconditions:

- Instance launched from the current `out/` and `control-explosion doctor` reports OK.

- **Open the hub.** Fetch the index. Run `control-explosion check /projects/ '<title>Projects | Explosion.fun' auto-apply`. HTTP 200 with the title and at least one project link.
- **Check the directory.** Run `control-explosion snapshot /projects/ --out "$PWD/.checks/projects"` and `python3 tests/smoke/projects.py .checks/projects.body.html`. The badge must count featured and regular cards. Links to demos and repositories must describe their destination.
- **Open a deep dive.** Fetch the Auto-Apply page. Run `control-explosion check /projects/auto-apply/ '<title>Auto-Apply — Autonomous Job-Application Agent'`. HTTP 200 and the title pattern is found.
- **Prove a dashboard's data.** Fetch a data artifact a dashboard reads. Run `control-explosion check /projects/time-management/ '<title>Time Management'`
  and then confirm its JSON exists: `control-explosion check /data/time-management/activities_data.json 'Time Entry'`
  (list `out/data/` first and use a real filename plus a key actually present in the file).
  HTTP 200 on both the shell and the JSON.
- **Proof.** Snapshot the hub and the deep dive. Run `control-explosion snapshot /projects/ --out artifacts/projects-hub`
  and `control-explosion snapshot /projects/auto-apply/ --out artifacts/projects-auto-apply`. The printed
  SHA-256 values identify the exact bytes verified.

## Gotchas

- Dashboard charts render client-side from the JSON; over plain HTTP you prove the shell plus the
  data files, never the drawn chart.
- Data JSON is produced by `scripts/` offline. If a JSON file is missing or stale, rerun the relevant
  `npm run <script>` and rebuild — do not hand-edit files under `out/` or `public/data/`.
- Project slugs are directory names under `src/app/projects/`; verify against that listing.
