# Structured Data

JSON is the machine-readable layer; Markdown remains the readable research layer. Schemas are in `../schemas/`.

## Current contents

- `handoff-notes.json` contains eight notes derived from the user-provided Central Hub. They are explicitly handoff-only and not independently verified event records.
- No canonical event, company, game, or timeline records have been imported in this setup. This is a statement about this repository, not about the state of the separate archive/workspace referenced by the handoff.
- `../sources/source-index.json` contains the metadata for the supplied handoff.

## Adding records

Add event records only after checking existing material, linking available sources, and assigning evidence labels supported by those sources. Use stable IDs and update related source and timeline references in the same small change batch. Keep historical status changes rather than replacing them silently.

Create category-specific directories as records are imported. Do not add empty placeholders that could be mistaken for actual research.
