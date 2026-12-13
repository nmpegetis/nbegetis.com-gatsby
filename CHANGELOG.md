# Changelog

## 2026-12-14 — Content update from CV

- Replaced placeholder resume entries with current experience, education, skills and languages.
- Added personal projects, updated Home and About, and added a downloadable CV (`static/resume.pdf`).

## 2025-12-29 — Project content update

- Added per-repo project pages under `src/content/projects/` for public repositories.
- Enriched project pages with metadata: `stars`, `language`, `lastUpdated` and README excerpts via `scripts/enrich_project_pages.sh`.
- Fixed SSR crash by guarding against missing `tags` in `src/templates/projects-post.js` and `src/components/ProjectLink.js`.
- Included Lighthouse and Pa11y artifacts in the repository for audit and QA.

(See merged PR for details.)
