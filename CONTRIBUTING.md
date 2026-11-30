# Contributing to GMIW

GMIW is an evidence-based information archive, not a rumor aggregator. Contributions should make the state of the evidence easier to understand and preserve earlier assessments when they change.

## Research update checklist

1. Inspect the repository and related records before researching; identify likely duplicates.
2. Read the relevant canonical register, research note, and historical checkpoint when available. Do not assume an unimported file exists here.
3. Prefer primary sources, then seek independent corroboration. Keep reporting, community evidence, speculation, and unresolved questions distinct.
4. Summarize in original words and link to source material. Do not copy full copyrighted articles or bypass paywalls, authentication, or access controls.
5. Add or update structured data and any related timeline/source-index references in a small, logical batch.
6. Preserve the previous assessment when evidence changes. Add a dated development or snapshot rather than silently replacing the history.
7. Run `node scripts/validate-data.mjs`; review every warning. Use `--check-links` when network checking is appropriate.
8. Read back every changed file and inspect the final diff before committing.

## Record conventions

- IDs are stable, lowercase slugs. Do not change an ID when a title or assessment changes.
- Use ISO `YYYY-MM-DD` dates. If only a month or year is known, keep the date field null and record the appropriate precision.
- Every meaningful factual claim should have a source when one is available. If a source is unavailable, say so plainly and keep the record unresolved or unverified.
- Use the evidence and status values in `PROJECT_RULES.md` and the schemas. Do not use a confidence label to imply certainty beyond the sources.
- Link related records by ID. Do not duplicate a full account across multiple registers.

## Change and Git practices

- Prefer focused commits with messages that describe the archive change, such as `docs: add preservation workflow` or `data: add sourced platform event`.
- Never force-push, delete research collections, overwrite original imports, or reorganize historical files without explicit approval.
- Do not include secrets, access tokens, passwords, private credentials, or personal information in the repository.
- Before a change that makes material public, check the exact files and diff for sensitive information.
- Keep original uploads and source archives intact. Add a derived, reviewed record instead of editing an original archive.

## Review expectations

Review whether the claim is supported, whether its evidence label is accurate, whether the source is traceable, and whether the change preserves the previous state. Flag uncertainty; do not resolve it by guessing.
