# Polinema Website Exploration

This folder holds active research artifacts for official Polinema web sources.
Approved runtime knowledge lives outside this folder in `../../knowledge/`.

## Active layout

| Path | Purpose |
|---|---|
| `source-catalog.json` | Central explicit catalog of 125 public official Polinema URLs |
| `snapshots/LATEST.txt` | Pointer to the newest complete active snapshot |
| `snapshots/2026-12-30T15-06-00.592+0700/` | Active complete snapshot: nested raw files, v2 manifest, catalog copy, indexes, and next prompt |
| `candidates/2026-12-29/` | 15 pending `layanan-web` candidates with `snapshotRefs`, manifest, and `review.md` |
| `history/` | Archived exploration notes, legacy snapshots, design notes, and local ignored migration artifacts |

## Current pipeline

- Capture command: `./run-capture` or `./run-capture --dry-run`.
- Agent skill: `.opencode/skills/knowledge-collection/SKILL.md`.
- Agent reference protocol: `.opencode/skills/knowledge-collection/reference/protocol.md`.
- Active snapshot: `2026-12-30T15-06-00.592+0700` (125/125 sources,
  113 WordPress pages indexed).
- Runtime checkpoint: `../../knowledge/manifest.json`.
- Provenance validation: `npm run verify:provenance`.
- Knowledge validation: `npm run verify:knowledge`.
- Freeze audit: `npm run audit:knowledge:freeze`.

## What lives in history

- `history/snapshots/2026-11-01/` and `history/snapshots/2026-12-29/`:
  tracked legacy snapshots from earlier exploration and pilot phases.
- `history/notes-2026-11-01/`: initial exploration pages, analysis notes,
  external-system notes, taxonomy notes, and old notebook indexes.
- `history/notes-2026-12-29/activity-inventory.md`: activity inventory from the
  2026-12-29 exploration pass.
- `history/knowledge-provenance-redesign.md`: historical design document for
  the provenance pipeline.
- `history/migration-2026-12-30/`: local-only applied migration proposal
  artifacts, ignored by Git.

## Separation rules

- `snapshots/` stores primary raw evidence and manifests for active provenance.
- `candidates/` stores proposed knowledge awaiting researcher approval.
- `../../knowledge/` stores only approved runtime knowledge.
- `history/` is archive only and is not read by runtime or validation scripts.
- Human-facing documentation stays in the repository root `README.md` and
  `docs/`; agent operational instructions stay under `.opencode/`.
