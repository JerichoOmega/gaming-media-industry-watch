# gaming-media-industry-watch
Gaming and Media data archive

# Gaming & Media Industry Watch (GMIW)

An independent, source-led archive for developments across gaming, entertainment, technology, media, consumer rights, and digital preservation. The archive is designed to preserve what was known, when it was known, and how each claim was assessed.

## Current state

This repository contains the initial foundation and preserves original project snapshots from Batch 1 plus research-register and matrix exports from Batches 2–4. It does **not** yet have an operational canonical register set or the wider research archive. The handoff says earlier attempted register updates were not successfully saved; the imported snapshots do not claim those updates were incorporated.

Handoff notes are not independently verified event records. The supplied Central Hub is preserved in `historical/hand-offs/2026-11-30_GMIW_CENTRAL_HUB.md` and is the only source represented in the initial source index.

## Start here

- [`PROJECT_RULES.md`](PROJECT_RULES.md) — evidence, sourcing, preservation, and safety rules
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — how to make small, reviewable changes
- [`research/UPDATE_WORKFLOW.md`](research/UPDATE_WORKFLOW.md) — repeatable research and update process
- [`research/IMPORT_STATUS.md`](research/IMPORT_STATUS.md) — what has and has not been imported
- [`data/README.md`](data/README.md) — structured-data layout and initial boundaries
- [`schemas/`](schemas/) — JSON Schemas for events, sources, companies, games, timelines, and handoff notes
- [`website/FUTURE_INTERACTIVE_DATABASE.md`](website/FUTURE_INTERACTIVE_DATABASE.md) — vendor-neutral website roadmap
- [`CHANGELOG.md`](CHANGELOG.md) — dated archive-structure changes

## Validate data

Run the built-in checks with Node.js:

```sh
node scripts/validate-data.mjs
```

The validator checks JSON syntax, required fields, stable unique IDs, dates, status/category values, source references, and internal record references. It flags potential duplicate event titles instead of deleting or merging anything. Optional source-link checks can be run with:

```sh
node scripts/validate-data.mjs --check-links
```

## Archive structure

```text
data/
  events/                 # structured event records, added only after source review
  handoff-notes.json      # clearly labeled notes from the supplied project handoff
sources/
  source-index.json       # source metadata and record references
research/                 # readable research notes and update workflow
timelines/                # chronological views that refer to stable record IDs
historical/
  hand-offs/              # preserved, dated project handoffs
  imports/
    batch-01/             # original core project snapshots
    batch-02/             # original PlayStation and legal-register snapshots
    batch-03/             # original physical-media register and matrix snapshots
    batch-04/             # original AI and game-development register snapshot
schemas/                  # JSON Schema definitions
scripts/                  # non-destructive validation and maintenance tools
website/                  # future site architecture and roadmap
```

Category-specific folders should be added when source material is inventoried. Empty placeholders are intentionally avoided so the repository does not imply that research has already been imported.

## Public access and reuse

The repository is public and readable without an account. No reuse license has been added; public visibility should not be read as a grant of copyright or reuse rights. Do not add credentials, private personal information, or restricted material.

## Imported Batch 1 snapshots

The original core project files from Batch 1 are preserved unchanged as dated historical snapshots. The imported `CURRENT_STATUS.md` and master index are not operational status files; consult [`research/IMPORT_STATUS.md`](research/IMPORT_STATUS.md) for dates, duplicate handling, and missing references.

- [Gaming and Media Master Index (2026-11-07)](historical/imports/batch-01/Gaming_and_Media_Master_Index_2026-11-07.md)
- [Current Status snapshot](historical/imports/batch-01/CURRENT_STATUS.md)
- [Central Hub (2026-11-30)](historical/imports/batch-01/GMIW_CENTRAL_HUB.md)

## Imported Batch 2 register snapshots

These original register exports are preserved unchanged as historical source documents. They were not merged into operational copies; see [`research/IMPORT_STATUS.md`](research/IMPORT_STATUS.md) for provenance and duplicate-check results.

- [PlayStation Security](historical/imports/batch-02/PlayStation_Security.md)
- [Legal and Consumer Rights](historical/imports/batch-02/Legal_and_Consumer_Rights.md)

## Imported Batch 3 physical-media snapshots

These three original files are preserved unchanged, including the `(1)` suffix in the register filename. They remain historical source documents rather than operational copies; see [`research/IMPORT_STATUS.md`](research/IMPORT_STATUS.md) for hashes and related-file notes.

- [Physical Media and Preservation register](historical/imports/batch-03/Physical_Media_and_Preservation(1).md)
- [Physical-edition matrix, August–November 2026](historical/imports/batch-03/2026-11-10_Physical_Edition_Matrix_Aug10-Nov10_2026.md)
- [PS5 and Xbox physical-edition deepening matrix](historical/imports/batch-03/2026-11-10_Physical_Edition_Matrix_PS5_Xbox_Deepening.md)

## Imported Batch 4 AI and game-development snapshot

This original register is preserved unchanged as a historical source document, not an operational copy. See [`research/IMPORT_STATUS.md`](research/IMPORT_STATUS.md) for its hash and related-material notes.

- [AI and Game Development](historical/imports/batch-04/AI_and_Game_Development.md)
