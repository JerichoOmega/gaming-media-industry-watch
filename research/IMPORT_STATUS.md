# Import Status

**Status date:** 2026-12-01

## Batch 1 — core project files

**Import date:** 2026-12-01  
**Source:** `GMIW_Batch_1_Core_Transfer.zip`  
**Originals preserved unchanged:** Yes. The three Markdown files are stored as historical snapshots; no operational copy was created.

| Original filename | Repository location | SHA-256 |
| --- | --- | --- |
| `Gaming_and_Media_Master_Index_2026-11-07.md` | `historical/imports/batch-01/Gaming_and_Media_Master_Index_2026-11-07.md` | `23a21ab2c2a0882ca726718f53f72bf67585bf2580222c167c50e7e51750cfa6` |
| `CURRENT_STATUS.md` | `historical/imports/batch-01/CURRENT_STATUS.md` | `b3caac1400b98002d76e8628c59d1cdee01024a10505e64db6b82c5ba01f5b2c` |
| `GMIW_CENTRAL_HUB.md` | `historical/imports/batch-01/GMIW_CENTRAL_HUB.md` | `d6b3c30641c2980f4850e326995af0c175d678e8e5075633a2b621c03d6c9016` |

### Duplicate and date notes

- The imported Central Hub is byte-for-byte identical to `historical/hand-offs/2026-11-30_GMIW_CENTRAL_HUB.md`. Both copies are retained because Batch 1 originals must be preserved at their import location.
- The master-index filename is dated 2026-11-07 but its append-only content includes later entries through at least 2026-11-22.
- `CURRENT_STATUS.md` states `2026-11-10 13:02 Central` as its status date but also contains later appendices through at least 2026-11-22. It is preserved as supplied and is not treated as current status.
- No duplicate of the imported master index or status file was found in the repository tree before import.

### Missing references and remaining imports

The master index and status snapshot refer to canonical research registers, supporting research references, historical checkpoints, source archives, and workbooks that were not in Batch 1 and are not present in the repository tree checked for this import. Those references have not been audited against any external archive. The seven core topic registers and the wider research archive remain unimported; the overall migration is not complete.

## Available in this repository

- Requirements from the supplied project brief, reflected in `PROJECT_RULES.md` and `CONTRIBUTING.md`. The original brief is not archived in this repository.
- The user-provided Central Hub, preserved as a dated handoff and as the Batch 1 historical import.
- The Batch 1 master index and `CURRENT_STATUS.md`, preserved as historical snapshots only.
- A source index entry describing that handoff.
- Eight structured handoff notes that preserve its caveats.
- Project rules, schemas, an update workflow, and validation tooling.

## Not imported or audited

The canonical research registers, supporting research references, historical checkpoints, source archives, and workbooks referenced by the imported master index and Central Hub were not included in Batch 1. Their contents, completeness, and latest state therefore remain unknown here. The imported master index and `CURRENT_STATUS.md` are snapshots, not substitutes for those records.

The Central Hub says previous attempted register updates were not successfully saved. This repository does not claim those updates were incorporated. Do not update `CURRENT_STATUS.md` or claim a broader migration is complete until the relevant materials are inventoried and audited.

## Safe next import

When the archive is supplied, inventory every file before changing anything. Map canonical documents, duplicates, snapshots, source indexes, incomplete research, and unsupported file types. Preserve original files unchanged and use a reviewed import map before adding derived records.
