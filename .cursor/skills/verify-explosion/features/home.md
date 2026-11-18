# Home

Home is the landing page at `/`: hero, toolbelt, project/blog entry points, and live feed cards
(GitHub, LinkedIn, Habitica). It is the first thing a visitor sees and the hub for everything else.

## Sub-features

- `home-shell` renders the hero with the site title and tagline.
- `home-nav` links to every top-level area (projects, blog, about, CV, side-track).
- `home-feeds` shows the GitHub, LinkedIn, and Habitica cards.

## How to get to it (user POV)

- Open the site root `/` in a browser.

## Driving it with control-explosion

Preconditions:

- Instance launched from the current `out/` and `control-explosion doctor` reports OK.

- **Load the landing page.** Fetch the root. Run `control-explosion check / '<title>Explosion.fun — A lab for things worth making'`. HTTP 200 and the title pattern is found.
- **Confirm entry points.** Assert the hub links are present. Run `control-explosion check / /projects /blog /cv`. HTTP 200 and all three href patterns are found.
- **Confirm feed cards.** Assert the live-card mount points exist. Run `control-explosion check / GitHub LinkedIn Habitica`. HTTP 200 and each card name is found.
- **Proof.** Snapshot the page. Run `control-explosion snapshot / --out artifacts/home-page`. The printed SHA-256 identifies the exact bytes verified.

## Gotchas

- Feed cards hydrate client-side from third-party APIs; over plain HTTP you prove their mount
  points and fallback content, not live data. Do not claim live feed data without a browser.
- The export uses `trailingSlash: true`; `/` is the canonical root. Do not strip it.
