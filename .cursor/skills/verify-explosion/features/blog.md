# Blog

Blog is the ranked media-review index at `/blog`, the ranked view at `/blog/ranked`, and the
CMS-backed post pages under `/blog/post/`. Content is fetched from WordPress at build time, so
these pages prove the build pipeline as well as the presentation.

## Sub-features

- `blog-index` lists recent posts with titles and links.
- `blog-ranked` shows the scored/ranked review view.
- `blog-post` renders an individual review or essay, including interactive long-form pages.

## How to get to it (user POV)

- Choose `Blog` in the site nav, landing on `/blog`.
- Choose the ranked view, landing on `/blog/ranked`.
- Follow any post link to `/blog/post/<slug>`.

## Driving it with control-explosion

Preconditions:

- Instance launched from the current `out/` and `control-explosion doctor` reports OK.
- Verification of post content is against the build-time CMS snapshot; a fresh CMS publish
  requires `npm run build` before it appears here.

- **Open the index.** Fetch the blog root. Run `control-explosion check /blog/ '<title>Blog | Explosion.fun'`. HTTP 200 and the title pattern is found.
- **Open the ranked view.** Fetch the ranked page. Run `control-explosion check /blog/ranked/ '<title>Ranked Reviews | Explosion.fun'`. HTTP 200 and the title pattern is found.
- **Open a post.** Fetch a known post. Run `control-explosion check /blog/post/akira/ akira` (use the
  slug as the case-insensitive body marker; replace `akira` with any slug present in `out/blog/post/`).
  HTTP 200 and post content is found.
- **Proof.** Snapshot the index and one post. Run `control-explosion snapshot /blog/ --out artifacts/blog-index`
  and `control-explosion snapshot /blog/post/akira/ --out artifacts/blog-post`. The printed SHA-256
  values identify the exact bytes verified.

## Gotchas

- Post slugs come from the CMS; if a slug 404s, list `out/blog/post/` for a current slug rather
  than guessing — do not report a renamed slug as a regression without checking the directory.
- CMS-backed pages need network at build time, not at serve time. A stale post proves serving
  works but says nothing about the current CMS state; rebuild before claiming freshness.
- Interactive posts (Three.js/D3) render visuals client-side; over plain HTTP prove the shell and
  content, never the rendered scene.
