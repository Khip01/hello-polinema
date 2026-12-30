---
name: knowledge-collection
description: "Capture timestamped Polinema snapshots from the central catalog and prepare validated knowledge candidates with snapshot provenance. Use only when explicitly asked to capture, collect, or review web activity knowledge for the Hello Polinema research repo. Capture uses the deterministic repository script; candidates stay under exploration/polinema-site/candidates and never enter knowledge/ without explicit researcher approval."
metadata:
  opencode/autoinvoke: false
---

# Knowledge Collection

Follow
`.opencode/skills/knowledge-collection/reference/protocol.md` as the source of
truth. This skill covers two separate steps:

1. **Snapshot capture**: deterministic HTTP retrieval with
   `scripts/capture-polinema-snapshot.ts` through `./run-capture`, driven by
   `exploration/polinema-site/source-catalog.json`. No LLM writes scrape code.
2. **Candidate extraction and provenance**: reading the timestamped snapshot,
   producing candidate JSON with `snapshotRefs`, and preparing updates for
   researcher review.

A human researcher approves every item before promotion to `knowledge/`.

## When to use

- Explicit request to capture a snapshot from the central official catalog.
- Explicit request to turn a timestamped snapshot into candidate knowledge
  JSON with provenance.
- Explicit request to audit candidate or runtime knowledge provenance.
- Explicit request to prepare an approved `knowledge/manifest.json` checkpoint.

Do not use for ordinary chatbot development, routing dataset generation, or
editing runtime `knowledge/` without explicit approval.

## Workflow

### Snapshot capture

1. Read `exploration/polinema-site/source-catalog.json` and confirm the
   researcher-approved catalog scope. Never add discovered links automatically.
2. Validate coverage and catalog without network access:
   ```sh
   ./run-capture --dry-run
   ```
   Preflight must report PASS for every runtime knowledge and candidate source.
3. Run the deterministic capture:
   ```sh
   ./run-capture
   ```
   It creates a timestamped immutable snapshot, saves nested raw files,
   `manifest.json`, `catalog.used.json`, indexes, and `next-prompt.md`, then
   prints the prompt to the terminal.
4. If capture reports `incomplete`, fix the catalog or retrieval issue and run
   a new timestamped snapshot. Never apply an incomplete snapshot or edit its
   manifest to pretend it is complete.

### Candidate extraction and updates

1. Read the snapshot files first:
   - `exploration/polinema-site/snapshots/<timestamp>/manifest.json`
   - `catalog.used.json`
   - relevant `raw/` files
   - `knowledge/` index to avoid duplicate items
2. Identify the source page and the user activity or fact it supports. Quote
   or ground every claim in the captured source. Do not use memory or outside
   sources unless they are in the snapshot or explicitly approved.
3. Produce candidate JSON only in
   `exploration/polinema-site/candidates/<date>/<topic>/<id>.json`.
   - Use `topic: "layanan-web"` for website activity items.
   - Use only existing `taxonomy-v1` labels in `routingTopics`.
   - Include `source`, `snapshotRefs`, `retrievedAt`, `lastReviewed`,
     `reviewInterval`, `freshness`, `currentInfoWarning`, and a summary with a
     scope boundary containing "Tidak memuat".
   - Each `snapshotRefs` entry must match a snapshot manifest source exactly:
     `snapshotId`, `sourceId`, `url`, `finalUrl`, `file`, `sha256`, and
     `capturedAt`.
   - Keep dynamic schedules and fees link-first.
4. Run validation:
   ```sh
   npm run verify:provenance
   npm run verify:knowledge
   npm run audit:knowledge:freeze
   KNOWLEDGE_DIR=exploration/polinema-site/candidates/<date> node scripts/verify-knowledge.ts
   ```
5. Write or update the review packet under
   `exploration/polinema-site/candidates/<date>/review.md` listing every
   candidate, its source URL, snapshot evidence, proposed routing labels, and
   any source-policy approval needed.
6. Stop. Never copy candidates into `knowledge/` until the researcher approves
   each item explicitly.

### Checkpoint after approval

1. Apply only approved knowledge updates.
2. Generate `knowledge/manifest.json` only after explicit approval:
   ```sh
   npm run knowledge:manifest -- --snapshot-id <timestamp> --approved
   ```
3. Run `npm run verify:provenance`, `npm run verify:knowledge`, and
   `npm run audit:knowledge:freeze`.

## Hard rules

- Capture only through the deterministic repository script with the explicit
  central catalog. Never crawl, follow discovered links, or invent a scraper.
- Never skip a knowledge or candidate source from the catalog. Missing source
  coverage must fail validation.
- Never add a routing label to `taxonomy-v1` through this workflow.
- Never modify runtime `knowledge/` items, training data, or review files
  without explicit approval.
- Never invent facts, URLs, schedules, fees, hashes, or references.
- Never claim the chatbot can submit a form, pay, or access a private account.
- Never use login pages, private data, or credentials.
- Do not use em dash characters or emoji in generated repository files.
