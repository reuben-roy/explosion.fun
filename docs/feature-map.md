# Export verification

Run `scripts/check ci --only verify-smoke` to build the site and serve the actual export through [the HTTP driver](../.cursor/skills/verify-explosion/SKILL.md). The build uses local responses for the CMS and Google Fonts. The assertions and HTML captures live in the check report.

| Feature | Entry point | Proof |
| --- | --- | --- |
| Home navigation | `/` | Homepage title and links to blog, projects, and CV |
| CV | `/cv/`, `/cv.md` | Rendered title and Person schema, raw Markdown matches source byte for byte |
| Project directory | `/projects/`, `/projects/auto-apply/` | Count matches cards, external labels match destinations, Auto-Apply page served |
| Blog | `/blog/`, `/blog/post/smoke-review/` | Fixture review listed and detail body served |
| Side-Track | `/side-track/` | Landing page served successfully |

The existing driver also provides routes and assertions for a live-CMS build. Client interaction, authentication, and database writes need their own verification.
