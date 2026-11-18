# Side-Track

Side-Track is the product shell under `/side-track`: landing page, changelog, support, and legal
(privacy, terms). It is static content with no backend, so every page is fully provable over HTTP.

## Sub-features

- `side-track-landing` presents the product page.
- `side-track-changelog` lists release entries.
- `side-track-legal` serves privacy and terms pages.
- `side-track-support` serves the support page.

## How to get to it (user POV)

- Open `/side-track` for the landing page.
- Follow links to `/side-track/changelog`, `/side-track/support`, `/side-track/privacy`, `/side-track/terms`.

## Driving it with control-explosion

Preconditions:

- Instance launched from the current `out/` and `control-explosion doctor` reports OK.

- **Open the landing page.** Fetch it. Run `control-explosion check /side-track/ '<title>Side-Track | explosion.fun'`. HTTP 200 and the title pattern is found.
- **Open the changelog.** Fetch it and assert entry content. Run `control-explosion check /side-track/changelog/ Changelog` (adjust the second pattern to a word actually rendered; inspect on failure).
  HTTP 200 and changelog content is found.
- **Open legal and support.** Fetch each. Run `control-explosion check /side-track/privacy/ Privacy`,
  `control-explosion check /side-track/terms/ Terms`, and `control-explosion check /side-track/support/ Support`
  (adjust patterns to rendered words; inspect on failure). HTTP 200 on each.
- **Proof.** Snapshot the landing page. Run `control-explosion snapshot /side-track/ --out artifacts/side-track-landing`. The printed SHA-256 identifies the exact bytes verified.

## Gotchas

- Route directories use lowercase names (`changelog`, `privacy`, `terms`, `support`); confirm
  against `src/app/side-track/` if a path 404s.
- Legal/support copy changes often; if a keyword pattern fails, fetch the page, read what it
  actually renders, and update the feature file — a renamed heading is not a site outage.
