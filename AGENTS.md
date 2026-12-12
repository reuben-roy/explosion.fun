# AGENTS.md

<!-- agent-ready:begin -->
## Checks

`scripts/check` is this repo's feedback loop, and `checks.json` is its rule table.
Run it before you hand work back. Verify the committed change with the approved Agent Ready gate before handoff.
Keep existing protections, tests, and approvals intact. Report failures and unrelated changes to the owner.
Use isolated test accounts and fixtures. Production writes, releases and permission changes need explicit approval.

- `scripts/check commit` runs the fast tier, `scripts/check` the push tier, `scripts/check ci` everything.
- `scripts/check --fix` applies every autofix and rechecks. A failure prints its fix; apply it and rerun.
- `scripts/check --list` prints each rule beside its severity and the check that enforces it.
- `scripts/check --canary` plants a known violation for each check and proves the check goes red.
- `scripts/check --disable <id|check:rule>` / `--enable <id|check:rule>` turns rules on and off in `checks.json`. Changes require separate review.
- Run `scripts/gate` with a local approved revision or supply `--base <approved-commit>`. Read `.checks/decision.html`.
- Git hooks run the commit tier on commit and the push tier on push; CI runs the ci tier.
- The report is `.checks/report.html` (`scripts/check --open` streams live; `scripts/check --ui` toggles rules).

## When you fix a bug or take a correction

Prefer the earliest enforcement mechanism that fits the behavior.
1. Redesign the API, directory boundary, or data model so the mistake is impossible.
2. Enforce the invariant in strict types.
3. Encode it as a lint/static check whose error message names the root-cause fix, and prove it with a canary.
4. Add a test, property test, verification step (updating the feature map/CLI), or formal spec if behavior/state is subtle.
5. Add prose here only when the rule requires pure judgment and no check can hold it.
<!-- agent-ready:end -->

Install tools with `npm ci`, Python 3, uv, and gitleaks. After a fresh clone, inspect existing hooks before configuring `git config core.hooksPath .githooks`. Use `git config --worktree core.hooksPath .githooks` for a linked checkout with worktree configuration enabled. Review native agent hooks before trusting them.

## Agent skills

- Track requests in GitHub Issues. See [issue tracker](docs/agents/issue-tracker.md).
- For triage roles, use the [label map](docs/agents/triage-labels.md).
- When exploring domain terms or decisions, see [domain docs](docs/agents/domain.md).

## Graphify

Use ordinary source search by default. Use Graphify when the user explicitly requests it or a benchmark assigns it. Verify graph results against source lines. Refresh a requested graph with `graphify update .` after source changes, or build a missing graph with `GRAPHIFY_BACKEND=none graphify extract . --code-only`.

## Shared context

Read the [Agent Operating Guide](https://app.notion.com/p/40d6279af4ca81948278db64a6c3a3b6) once per session before relying on shared context or writing to Notion. Pass `instructions_version: "0.0.6"` on supported Notion calls.

Use the cf CLI for Cloudflare unless the project has a Wrangler config. Before handing off a nontrivial code change, use the merge-ready skill and the repository's verification commands.
