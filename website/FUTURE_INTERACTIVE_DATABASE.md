# Future Interactive Database Roadmap

The archive starts with readable Markdown, structured JSON, and stable IDs. A future site can consume those files without moving the source of truth into a proprietary database.

## Current boundary

The companion site is an initial public-facing overview of the provided handoff. The repository does not yet contain canonical event records or the wider research archive. Search and filtering should only cover records that have actually been imported, and every page must show source and verification limits.

## Suggested phases

1. **Inventory and import:** inspect the existing registers, indexes, snapshots, workbooks, and source collections; preserve originals; document an import map; add only reviewed records.
2. **Stable data interface:** define a versioned JSON manifest or generated index that lists records and their paths. Validate references in CI. Avoid making the site depend on hand-maintained duplicate copies.
3. **Static public browser:** build category, company, game, platform, timeline, and source views from the JSON files. Use static generation or a small read-only API only if repository size requires it.
4. **Search and history:** add full-text search, filters, dated comparisons, and record-development history while keeping the files portable.
5. **Contribution paths:** consider corrections or community submissions only with moderation, source requirements, abuse controls, and privacy review.
6. **Publishing:** evaluate GitHub Pages for a static site after the content inventory and publication workflow are reliable. Keep public reading account-free and free of paywalls.

## Design constraints

- Markdown and JSON remain the canonical editable source.
- A database may be introduced later as a generated index/cache, never as the only copy.
- Keep IDs stable and URLs predictable.
- Preserve earlier statuses when a claim changes.
- Do not expose private source material or credentials.
- No maps, community submission system, account features, or live feeds are required for the initial foundation.
