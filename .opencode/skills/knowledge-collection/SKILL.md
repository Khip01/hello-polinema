---
name: knowledge-collection
description: "Capture dated Polinema website snapshots and prepare validated knowledge candidates from them. Use only when explicitly asked to capture, collect, or review web activity knowledge for the Hello Polinema research repo. Capture uses the deterministic repository script; candidates stay under exploration/polinema-site/candidates and never enter knowledge/ without explicit researcher approval."
metadata:
  opencode/autoinvoke: false
---

# Knowledge Collection

Follow
`exploration/polinema-site/method/knowledge-collection.md` as the source of
truth. This skill covers two separate steps:

1. **Snapshot capture**: deterministic HTTP retrieval with
   `scripts/capture-polinema-snapshot.ts`, driven by an explicit source plan.
   No LLM writes HTTP scrape code for this step.
2. **Candidate extraction**: reading the dated snapshot and producing candidate
   JSON for researcher review.

A human researcher approves every item before promotion to `knowledge/`.

## When to use

- Explicit request to capture a dated snapshot of approved official Polinema
  URLs.
- Explicit request to inventory Polinema website activities or forms.
- Explicit request to turn a dated website snapshot into candidate knowledge
  JSON for review.
- Explicit request to audit a candidate knowledge folder.

Do not use for ordinary chatbot development, routing dataset generation, or
editing existing runtime knowledge without approval.

## Workflow

### Snapshot capture

1. Confirm the researcher-approved source list and date. Write or update
   `exploration/polinema-site/snapshots/<date>/plan.json` with `id`, `url`,
   and `file` for each source. Keep the list small and targeted.
2. Validate the plan without network access:
   ```sh
   ./run-capture --date <date> \
     --plan exploration/polinema-site/snapshots/<date>/plan.json --dry-run
   ```
3. Run the deterministic capture:
   ```sh
   ./run-capture --date <date> \
     --plan exploration/polinema-site/snapshots/<date>/plan.json
   ```
   It performs sequential read-only GETs, writes raw responses, records SHA-256
   metadata in `manifest.json`, and derives `wordpress-pages-index.json` when
   WordPress pages payloads are present.
4. Do not overwrite an existing manifest without an explicit reason and
   `--force`. Never work around the plan limit by adding a crawler or
   ad hoc scrape loop.

### Candidate extraction

1. Read the protocol and current snapshot manifest:
   - `exploration/polinema-site/method/knowledge-collection.md`
   - `exploration/polinema-site/snapshots/<date>/manifest.json`
   - relevant raw files in that snapshot
   - `knowledge/` index to avoid duplicate items
2. Identify the source page and the user activity or fact it supports. Quote or
   ground every claim in the captured source. Do not use memory or outside
   sources unless they are in the snapshot or explicitly approved.
3. Produce candidate JSON only in
   `exploration/polinema-site/candidates/<date>/<topic>/<id>.json`.
   - Use `topic: "layanan-web"` for website activity items.
   - Use only existing `taxonomy-v1` labels in `routingTopics`.
   - Include `source`, `retrievedAt`, `lastReviewed`, `reviewInterval`,
     `freshness`, `currentInfoWarning`, and a summary ending with a scope
     boundary containing "Tidak memuat".
   - Put steps, entry-point URLs, requirements, outputs, and limits in
     `content`. Keep dynamic schedules/fees link-first.
4. Run validation from the repository root:
   ```sh
   KNOWLEDGE_DIR=exploration/polinema-site/candidates/<date> node scripts/verify-knowledge.ts
   ```
   Check candidate `source` values against the snapshot plan, manifest, or
   rendered WordPress page index, and check ID collisions against `knowledge/`.
5. Write a short review packet under
   `exploration/polinema-site/candidates/<date>/review.md` listing every
   candidate, its source URL, evidence, proposed routing labels, and any item
   that needs approval for news/journal/thesis sources.
6. Stop. Never copy candidates into `knowledge/` until the researcher approves
   each item explicitly.

## Hard rules

- Capture only through the deterministic repository script with an explicit
  plan. Never crawl, follow discovered links, or invent a new scraper.
- Never add a new routing label to `taxonomy-v1` through this workflow.
- Never modify existing `knowledge/` items, training data, or review files.
- Never invent facts, URLs, schedules, fees, or absence claims.
- Never claim the chatbot can submit a form, pay, or access a private account.
- Never use login pages, private data, or credentials.
- Do not use em dash characters or emoji in generated repository files.
