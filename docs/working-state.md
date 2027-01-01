# Working state and handoff

Read this first after a context compaction. It records what was built, what the
review data looks like now, and which rules must not be broken.

Last updated: 2027-01-01.

## Where the work lives

- Repository: `/mnt/external/Khip/campus/Sem 7/Skripsi/0000_Workspace/projects/hello-polinema`
- Branch: `main`
- Working tree: has the 2027-01-01 batch-009 review application changes
  (`data/training-v1/batch-009/`, validator, and docs) waiting for commit
  approval, on top of commit `6a4f5c4`.
- `origin/main` is synced through `6a4f5c4`. Recent commits:
  - `6a4f5c4 feat: tambah kandidat batch-009 dengan review Kimi dan DeepSeek`
  - `434a44f feat: terapkan keputusan review batch-008`
  - `e0fa0a0 feat: tambah kamus istilah dan legenda knowledge di board`
  - `88e9bf0 feat: tambah kandidat batch-008 dengan review Kimi dan DeepSeek`
  - `71c4027 feat: terapkan keputusan review batch-007`
  - `d4e7042 fix: simpan pengosongan pilihan review ke board-decisions`
- `private_thesis_needs` is synced through `bcb428e` on `origin/main`
  (`docs: catat snapshot SN-TRAIN5 dan sinkronkan status batch-005`);
  `SN-TRAIN6` is not created yet.
- Latest records: `docs/routing-criteria-and-head-budget.md`, snapshots
  through `SN-TRAIN5-2026-12-28/`, the frozen 64-item evaluation set in
  `data/routing-evaluation-v1.json`, and reviewed batch-005 through
  batch-009.
- Runtime knowledge provenance: `knowledge/manifest.json` points to snapshot
  `2026-12-30T15-06-00.592+0700`; 90 items across 10 topic folders with 59
  unique sources; `verify:provenance` passes 90/90. The 15 promoted items are
  under `knowledge/layanan-web/`.
- Exploration layout: active artifacts under `exploration/polinema-site/`,
  old notes and legacy snapshots under
  `exploration/polinema-site/history/`, and agent protocol at
  `.opencode/skills/knowledge-collection/reference/protocol.md`.
- Run shortcuts at the repository root: `./help`, `./run-api`, `./run-board`,
  `./run-capture`.
- All nine candidate batches are now reviewed and applied. Knowledge freeze,
  pool freeze, split, final independent test set, and fine-tuning decision are
  the next gates. The evaluation set was expanded to 64 items (8 per label)
  and frozen on 2026-12-19. Batch-006, batch-007, batch-008, and batch-009
  human reviews are complete; batch-009 is ready for its application commit.
  Cross-family review is optional strengthening, not a freeze requirement;
  batch-003 through batch-009 have one and batches 001/002 do not.

## Review data state

All nine candidate batches are fully decided by the researcher. Treat this
data as irreplaceable. See "Hard rules" below.

| Batch | Decided | By source | Validated | Locked | Grounding | Needs attention |
|---|---|---|---|---|---|---|
| batch-001 | 80/80 | Gen 71, R1 9 | yes | yes (default) | grounded 67, no_knowledge_match 3, by_design 10 | 12 |
| batch-002 | 80/80 | Gen 76, R2 4 | yes | yes (default) | grounded 70, by_design 10 | 10 |
| batch-003 | 80/80 | Gen 77, R1 3 | yes | yes (default) | grounded 70, by_design 10 | 0 |
| batch-004 | 80/80 | Gen 71, R1 9 | yes | yes (default) | grounded 70, by_design 10 | 0 |
| batch-005 | 80/80 | Gen 75, R1 3, R2 2 | yes | yes (default) | grounded 70, by_design 10 | 0 |
| batch-006 | 80/80 | Gen 68, R1 6, R2 6 | yes | yes (default) | grounded 72, by_design 8 | 0 |
| batch-007 | 80/80 | Gen 64, R2 16 | yes | yes (default) | grounded 70, by_design 10 | 2 |
| batch-008 | 80/80 | Gen 65, R1 3, R2 12 | yes | yes (default) | grounded 70, by_design 10 | 2 |
| batch-009 | 80/80 | Gen 66, R1 2, R2 12 | yes | yes (default) | grounded 70, by_design 10 | 2 |

Notes:

- `batch-001` keeps its older decisions in `reviews/human.json` and
  `reviews/human.md`. The 9 items that were pending were filled from the board
  into `reviews/board-decisions.json`. At read time the two sources are merged,
  so the board shows 80/80. Opening `board-decisions.json` alone shows only the
  9 newer decisions; that is expected, not data loss.
- On 2026-12-15 the 9 pending items of batch-001 were re-reviewed by the
  researcher through the board, and the decisions were copied into the
  decision column of `reviews/human.md`. The old reconciliation note is kept
  there as the trail, with the review date added.
- `batch-002` stores everything in `reviews/board-decisions.json` plus the
  readable `reviews/board.md`.
- On 2026-12-15 the researcher's decisions for batch-002 were applied to
  `data.json`: 109 moved to `layanan-kampus`, 113 was rewritten as an RPL
  question under `akademik`, 120 moved to `calon-mahasiswa` with confusable
  `program-studi`, and 145 and 148 were rewritten. All 70 non-out-of-scope
  items are now grounded; no `label_not_in_routing` items remain.
- The reviewed label composition of batch-002 is pinned per batch in
  `scripts/validate-training-v1-batch.ts`: profil-institusi 9, program-studi
  8, calon-mahasiswa 11, akademik 11, layanan-kampus 11, kehidupan-kampus 10,
  informasi-institusi 10, luar-topik 10. Global groups remain 56 in-scope,
  8 out-of-scope, and 16 hard-negative.
- `reviews/board-decisions.json` reflects the final applied fields for 109 and
  113, and keeps the researcher's notes intact. `reviews/knowledge-coverage.*`
  and `reviews/board.md` were refreshed to match the applied data.
- `batch-003` candidate is committed (`77a7c92`) and its review was completed
  and applied on 2026-12-20: 77 Gen, 3 R1. Items 219 moved to
  `calon-mahasiswa` with confusable `program-studi`, 239 moved to
  `program-studi` with confusable `akademik`, and 268 moved to
  `layanan-kampus`. Item 249 stayed `layanan-kampus` by researcher decision.
  The reviewed composition is pinned in `scripts/validate-training-v1-batch.ts`.
  Batch status is `candidate_quality_reviewed_pending_freeze`.
- `batch-004` review was completed and applied on 2026-12-27: 71 Gen, 9 R1.
  Seven items moved label: 299 to `akademik` with confusable `program-studi`,
  302 to `akademik`, 307 to `program-studi`, 309 to `layanan-kampus` with
  confusable `calon-mahasiswa`, 319 to `informasi-institusi` with confusable
  `akademik`, 320 to `layanan-kampus` with confusable `akademik`, and 339 to
  `layanan-kampus` with confusable `kehidupan-kampus`. Items 310 and 340 chose
  R1 but R1 accepted them; item 300 stayed `program-studi` with confusable
  `profil-institusi` by researcher decision. The reviewed composition is
  pinned in `scripts/validate-training-v1-batch.ts`. Batch status is
  `candidate_quality_reviewed_pending_freeze`.
- `batch-005` candidate is committed locally (`597c053`) and its review was
  completed and applied on 2026-12-28: 75 Gen, 3 R1 (389, 390, 438), 2 R2 (388,
  417). Three items moved label: 388 to `program-studi`, 389 to
  `layanan-kampus` with confusable `calon-mahasiswa`, and 417 to
  `layanan-kampus`. Items 390 and 438 chose R1 but R1 accepted them. The
  reviewed composition is pinned in `scripts/validate-training-v1-batch.ts`:
  profil-institusi 10, program-studi 11, calon-mahasiswa 8, akademik 10,
  layanan-kampus 12, kehidupan-kampus 9, informasi-institusi 10, luar-topik 10;
  hard-negative 2, 2, 1, 2, 3, 2, 2, 2. Batch status is
  `candidate_quality_reviewed_pending_freeze`.
- `batch-006` review completed and applied on 2026-12-30: 68 Gen, 6 R1 (452,
  459, 469, 490, 500, 509), and 6 R2 (453, 460, 470, 479, 480, 510). Item 453
  was rewritten through R2 to ask total learning hours; item 469 moved to
  `akademik` with confusable `calon-mahasiswa`. After 15 `layanan-web`
  knowledge candidates were approved and promoted, items 519 and 520 were
  revised: 519 moved to `calon-mahasiswa` with confusable `akademik`, and 520
  moved to `kehidupan-kampus` with confusable `calon-mahasiswa`; both remain
  hard-negative and are covered by the new knowledge. Reviewed composition
  pinned in validator: profil-institusi 10, program-studi 10, calon-mahasiswa
  10, akademik 11, layanan-kampus 10, kehidupan-kampus 11,
  informasi-institusi 10, luar-topik 8; hard-negative 2, 2, 2, 3, 2, 3, 2, 0.
  Batch status is `candidate_quality_reviewed_pending_freeze`.
- `batch-007` review completed on 2026-12-30: 64 Gen and 16 R2 (529, 530,
  539, 540, 549, 550, 559, 560, 569, 570, 579, 580, 589, 590, 599, 600). All
  80 decisions are accept with no text, label, group, or confusable_with
  changes; the reviewed composition stays uniform (10 items per label, 56
  in-scope, 8 out-of-scope, 16 hard-negative). Batch status is
  `candidate_quality_reviewed_pending_freeze`.
- `batch-008` review completed on 2026-12-31: 65 Gen, 3 R1 (649, 679, 680), and
  12 R2 (610, 619, 620, 629, 630, 640, 650, 659, 660, 669, 670, 639). Item 609
  moved to `program-studi` with confusable `profil-institusi`; all other
  decisions are accept with no field changes. Reviewed composition pinned in
  validator: profil-institusi 9, program-studi 11, calon-mahasiswa 10, akademik
  10, layanan-kampus 10, kehidupan-kampus 10, informasi-institusi 10,
  luar-topik 10; hard-negative 1, 3, 2, 2, 2, 2, 2, 2. Batch status is
  `candidate_quality_reviewed_pending_freeze`.
- `batch-009` review completed on 2027-01-01: 66 Gen, 2 R1 (759, 760), and 12
  R2 (689, 690, 699, 700, 709, 719, 720, 729, 730, 740, 749, 750). Item 739
  moved to `layanan-kampus` with confusable `kehidupan-kampus`; item 710 stayed
  `calon-mahasiswa` with confusable `akademik`; all other decisions are accept
  with no field changes. Reviewed composition pinned in validator:
  profil-institusi 10, program-studi 10, calon-mahasiswa 10, akademik 10,
  layanan-kampus 11, kehidupan-kampus 9, informasi-institusi 10, luar-topik 10;
  hard-negative 2, 2, 2, 2, 3, 1, 2, 2. Batch status is
  `candidate_quality_reviewed_pending_freeze`.
- Lock state for a validated batch lives in `reviews/board-access.json`, which
  is gitignored. No file means locked.

## What was built in this session

`src/public/board.*` is a local review board at `http://127.0.0.1:4310`:

- Labeling stream: one focused item, queue on the left, keyboard shortcuts,
  folded filters, batch selector, progress and per-source counts.
- Knowledge explorer inside the item stage (not a drawer or overlay): the
  question and reviewer verdicts stay visible; the source cards collapse into a
  verdict strip.
- Knowledge search endpoints, read-only: `GET /v1/knowledge/meta`,
  `GET /v1/knowledge/search`, `GET /v1/knowledge/:id`.
- Knowledge search matches every knowledge that contains at least one active
  content keyword and ranks by the number of matched keywords, then field
  score. Partial results stay visible even when an exact match exists. Question
  words are excluded from matching so they do not pull the whole corpus.
- Knowledge cards, previews, grounding detail, and data mode show the relative
  file path such as `knowledge/kontak/email.json`.
- `pin=` returns the knowledge the item was grounded with in a separate
  `pinned` array, even when keywords do not match it. This matters: 8 of the 70
  items with knowledge in batch-002 are not found by automatic keywords, and 7
  of those 8 are `grounded`.
- Master-detail with preview, two-document compare, and "Salin bukti" that
  copies item, reviewer verdicts, knowledge, matched tokens, and quotes.
- Resizable split between list and preview (300 to 560 px, saved in
  localStorage), plus "Fokus daftar" to hide the preview.
- Width-responsive: below 900 px it becomes a single column with list/preview
  tabs.

### Fixes made after the first version

- Toolbar was moved full width above both columns. Before that, chrome stacked
  in the left column and left the results list shorter than one card at
  1280x720 and 1366x768. The filter became a popover so opening it adds no
  height and does not cover the list.
- Highlight means "this document is the one shown in the preview". When the
  same document appears in both the pinned section and the results list, both
  cards highlight, because they are the same document. Keyboard focus uses a
  separate underline style.
- Placeholder is short ("Kata kunci") and measured to fit at all tested
  viewports. Instructions live in the title attribute.
- The grounding status wording was made plain: "Bukti dari label lain", with a
  detail that says differing labels are allowed. No raw field names in the UI.
- Validated batches are locked by default, with an explicit "Buka kunci" button
  and confirmation. Unlocking writes `reviews/board-access.json`. While locked,
  the server returns 409 and writes nothing.
- `loadHumanDecisions` merges the legacy files with `board-decisions.json`
  instead of picking one, so older decisions never disappear once a batch
  starts writing from the board.
- Cek knowledge keyword chips can be deactivated by clicking the chip label,
  without removing the keyword. Search queries, status, highlights, and copied
  evidence use only active keywords; inactive chips stay in the row as muted
  pills and can be enabled again. The x button still removes a keyword.
  Disabled state resets when the knowledge panel is reopened. The chip row has
  no native horizontal scrollbar; it fades at overflowing edges, supports
  mouse-wheel horizontal scroll, and uses theme `color-scheme` so vertical
  scrollbars follow light/dark themes.
- On load the board opens the batch right after the last ready batch (the
  active review batch); if no later batch exists, it opens the last ready
  batch; if no batch is ready at all, it opens the first batch.

### Knowledge corpus changes

`calon-mahasiswa` was added to `routingTopics` of:

- `knowledge/program-studi/program-sarjana-terapan.json`
- `knowledge/program-studi/program-diploma-tiga.json`

Reason: a question about study programs can legitimately come from a
prospective student. This resolved items 122, 125, and 126 in batch-002 and
lowered `needs_attention` from 12 to 11.

Current corpus: 75 documents, 9 topic folders, 7 routing labels. Routing label
counts after the change: layanan-kampus 21, akademik 15, program-studi 15,
calon-mahasiswa 13, informasi-institusi 12, profil-institusi 12,
kehidupan-kampus 10.

Note: the RPL question in item 113 is grounded with label `akademik` through
`akademik-jalur-program`; that knowledge is routed to `akademik` and
`calon-mahasiswa`.

### Review decisions applied (2026-12-15)

After the researcher finished the board notes, the decisions were applied to
`data/training-v1/batch-002/data.json`:

- 109: label `profil-institusi` -> `layanan-kampus`.
- 113: text rewritten to "Apakah pengalaman kerja bisa diakui sebagai capaian
  pembelajaran lewat RPL di Polinema?" and label `program-studi` -> `akademik`.
  The answer is in `knowledge/akademik/jalur-program.json`, whose
  `routingTopics` include `akademik`.
- 120: label `program-studi` -> `calon-mahasiswa`, confusable `calon-mahasiswa`
  -> `program-studi`.
- 145 and 148: text rewritten according to reviewer R2 (SKLA and PDM via
  SIAKAD), both still answered by their existing knowledge.

`data.json` now records the applied changes under `meta.human_review_applied`
and the stale review metadata (`reviewed_by`, `llm_review_type`,
`llm_review_artifacts`, `review_note`) was corrected. Coverage became 57
covered, 13 partial, 0 gap, 10 by-design. A pre-apply snapshot lives at
`~/.local/share/hello-polinema-backups/apply-batch2-20261215-150532`.

## Two board modes

The board has two modes, switched with the segmented control in the top bar or
the `M` key:

| Mode | Purpose | Can write |
|---|---|---|
| `Review` | Compare reviewer proposals, pick one source, keep notes | Yes |
| `Data` | Read the final `data.json` content of a decided batch | No |

`Data` mode shows the question, label, group, style, confusable label, item id,
and the knowledge that answers the item, with a full knowledge preview on the
right. There are no source cards, no note field, and no save button in it.

Mode differences are signalled three ways, not by color alone: the accent
color changes across the app, a band under the top bar states the mode in
words, and the browser tab title changes.

A batch only appears in `Data` mode when every item has a recorded decision
and no decision disagrees with `data.json`. Right now both batches qualify:
`batch-001` and `batch-002`, 80 of 80 each, no drift.

Batch-001 needed care because its review history is split across three
files. `reviews/human.md` holds 71 decisions, `reviews/human.json` holds 9
from 2026-11-18, and `reviews/board-decisions.json` holds 9 collected through
the board. All three are merged, with the board file winning per item. The
nine items marked `Belum` in `human.md` are exactly the nine the researcher
re-reviewed through the board, so the batch is complete. See
`src/lib/human-decisions.ts` for the merge order.

Read-only endpoints: `GET /v1/final-batches` and `GET /v1/final-batch/:batch`.
Neither writes anything.

Design research and rationale: `docs/board-two-modes-design.md`.

### Highlighting in both modes

Both modes now highlight the question words inside the knowledge text.

- The server sends two keyword lists per item. `search_keywords` stays narrow
  so a search does not return the whole corpus. `highlight_keywords` holds
  every meaningful word of the question, question words included, so the
  answer can be read against the whole question.
- Question words are excluded from search matching so a query like "Polinema
  dipimpin oleh siapa?" does not pull 59 of 75 documents. They remain in the
  highlight list so the preview still shows them against the answer.
- A pinned document is recounted against its own text, so a document that
  plainly contains a keyword is never labelled "tidak cocok dengan kata
  kunci".
- Every keyword has its own color. The keyword badge uses the same color, so
  badge and highlight can be matched without searching for a color.
- In `Data` mode each word of the question is a button. Clicking it turns
  that word's highlight on or off.
- The knowledge card states the three namespaces explicitly: routing label of
  the item, id of the knowledge document, and topic of the document.
- The preview has a search box that highlights in realtime without losing
  focus. Pressing Enter stores the typed phrase, spaces included, as its own
  highlight. Stored phrases live in localStorage per batch and item, can be
  toggled and deleted, and use cyan and indigo so they never look like the
  question words.
- The knowledge document that is open is marked in the list with
  `aria-current`, and its open button is replaced by a "Sedang dibuka"
  label.

### Highlight palette

The palette was rebuilt after the researcher reported that the highlights
looked nearly identical. The cause was measured, not guessed: in the space
OKLCH the old pairs `violet`/`indigo` sat at distance 0.01 and `teal`/`cyan`
at 0.02, which is below the readable threshold.

The new palette uses eight hues. The pale fill is only a backing, and the
saturated three pixel underline carries the hue, so two words with similar
fills stay distinct. The slot order was chosen so neighbouring slots are
far apart, because the words that appear side by side are the ones the
researcher compares. The minimum distance between neighbouring underlines
is 0.29, up from 0.03.

The three highlight layers differ in shape, not only in colour:

| Layer | Shape |
|---|---|
| Question words | Pale fill plus saturated underline |
| Phrase being typed | Wavy underline, no fill |
| Saved phrase | Solid saturated block |

Saved phrases use their own solid palette, one colour per phrase, so two
saved phrases are never identical. The researcher reported that an earlier
version gave every saved phrase the same solid colour, which made five
saved phrases look like five identical blue blocks. What separates a saved
phrase from a question word is the shape, a solid block, not the colour.
Measured separation between the solid blocks is 0.13 or more, and from
the pale question fills 0.41 or more in the light theme.

Read-only verification done for this work: typecheck, `node --check`,
`verify:knowledge`, `audit:knowledge:freeze`, both batch validations, the
similarity check, and browser checks in both modes at 1440, 1024, 760, and
480 pixels in light and dark theme. No console errors, no horizontal
overflow, and `data.json` plus `knowledge/` are unchanged.

## Where the knowledge is written down

- `AGENTS.md`: architecture, language policy, grounding rules, the hard rule
  about never losing review data, and the routing wording rule.
- `docs/ui-design-playbook.md`: design principles, research sources, measured
  failures, the knowledge explorer layout rationale, the highlight rule, the
  toolbar and placeholder lessons, and the two-mode lessons.
- `docs/board-two-modes-design.md`: design research for the review and data
  modes, the mode naming choice, the batch readiness rule, and the tests
  that still have to pass.
- `data/training-v1/README.md`: board endpoints, knowledge search behavior,
  lock/unlock, legacy merge, placeholder and highlight notes.
- `docs/routing-criteria-and-head-budget.md`: the measured head-budget
  overflow in the routing question, the evidence that the criteria text
  drives accuracy, and the constraints on the fix.
- `docs/working-state.md`: this file, the session handoff.

## How to run and verify

Start the board or API from the repository root:

```sh
./help
./run-api     # http://localhost:PORT/docs (default port from .env)
./run-board   # http://127.0.0.1:4310
```

Checks that must pass:

```sh
npm run typecheck
node --check src/public/board.js
node scripts/verify-knowledge.ts        # 75 files, 0 errors, 0 warnings
node scripts/audit-knowledge-freeze.ts  # hard criteria pass
node scripts/validate-training-v1-batch.ts batch-001   # PASS, 80 items
node scripts/validate-training-v1-batch.ts batch-002   # PASS, 80 items
node scripts/validate-training-v1-batch.ts batch-003   # PASS, 80 items
node scripts/validate-training-v1-batch.ts batch-004   # PASS, 80 items
node scripts/validate-training-v1-batch.ts batch-005   # PASS, 80 items
node scripts/validate-training-v1-batch.ts batch-006   # PASS, 80 items
node scripts/validate-training-v1-batch.ts batch-007   # PASS, 80 items
node scripts/validate-training-v1-batch.ts batch-008   # PASS, 80 items
node scripts/validate-training-v1-batch.ts batch-009   # PASS, 80 items
```

Read-only UI checks that are safe at any time: switching batches, opening the
knowledge panel, expanding the grounding detail, keyboard navigation, opening
filters. They write nothing.

Do **not** run scripts that click source cards against real batch data. Those
clicks write decisions. Earlier temporary test scripts in `/tmp/opencode` did
that, which is how review progress was once lost; those scripts may not exist
anymore and should not be recreated against real data.

## Hard rules

These come from the researcher and from `AGENTS.md`:

- Never delete, truncate, reset, or regenerate any file under
  `data/training-v1/*/reviews/`, including `board-decisions.json`, `board.md`,
  `human.json`, `human.md`, `backups/`, and `board-access.json`.
- Before any script that can write a decision: copy the batch `reviews/` folder
  outside the repository, and verify with `md5sum -c` afterwards that the real
  files are byte-identical.
- Do not edit `data.json` or `knowledge/` without explicit approval for that
  change. `knowledge/` was edited once with approval (routingTopics above).
- Every commit must be GPG-signed. Before every commit: show the proposed
  message and diff, then ask with the question tool whether the user is ready
  to type the passphrase, and wait for an explicit yes. One approval is one
  commit. Push, tag, and release each need their own approval.
- No em dash and no emoji anywhere, including commit messages and docs.
- Batch that is `validated_by_human` stays locked unless the researcher unlocks
  it from the UI.

## Backups and safety copies

- `~/.local/share/hello-polinema-backups/` holds durable copies taken at the
  end of the review sessions.
- `~/.local/share/hello-polinema-backups/apply-batch2-20261215-150532` holds
  batch-002 `data.json` and `reviews/` before applying the review decisions.
- `~/.local/share/hello-polinema-backups/apply-batch3-20261220-202800` holds
  batch-003 `data.json`, `README.md`, and `reviews/` before applying the
  review decisions.
- `~/.local/share/hello-polinema-backups/apply-batch4-20261227-171525` holds
  batch-004 `data.json`, `README.md`, and `reviews/` before applying the
  review decisions.
- `~/.local/share/hello-polinema-backups/apply-batch5-20261228-212247` holds
  batch-005 `data.json`, `README.md`, and `reviews/` before applying the
  review decisions.
- `~/.local/share/hello-polinema-backups/apply-batch6-20261230-172501` holds
  batch-006 `data.json`, `README.md`, and `reviews/` before applying the
  review decisions.
- `~/.local/share/hello-polinema-backups/apply-batch7-20261230-222142` holds
  batch-007 `data.json`, `README.md`, `reviews/`, validator, and candidate
  review files before applying the review decisions.
- `~/.local/share/hello-polinema-backups/apply-batch8-20261231-191810` holds
  batch-008 `data.json`, `README.md`, `reviews/`, validator, and candidate
  review files before applying the review decisions.
- `~/.local/share/hello-polinema-backups/apply-batch9-20270101-104142` holds
  batch-009 `data.json`, `README.md`, `reviews/`, validator, and candidate
  review files before applying the review decisions.
- `~/.local/share/hello-polinema-backups/revisi-batch6-20261230-173541` holds
  batch-006 `data.json`, `README.md`, `reviews/`, validator, and candidates
  before the knowledge-driven revision.
- `reviews/backups/` inside each batch holds rolling backups the app writes
  before each save.
- `/tmp/opencode/safety/` may hold older snapshots but `/tmp` can be cleared.

## Open items

- Per-item provenance is filled for all 720 candidate items: 160 items on
  2026-12-17, batch-003 80 items on 2026-12-20, batch-004 80 items on
  2026-12-27, batch-005 80 items on 2026-12-28, batch-006 80 items on
  2026-12-30, batch-007 80 items on 2026-12-30, batch-008 80 items on
  2026-12-31, and batch-009 80 items on 2027-01-01. Each item has creator,
  created_at, last_editor, last_edited_at, last_reviewer, last_reviewed_at,
  change_reason, and change_log. Where the old text was not recorded before the
  first commit, `old` is null. Where the record does not name an applier, the
  editor is the recorded human actor (researcher).
- No official ULT Polinema knowledge source yet.
- Batch-004 through batch-009 have a cross-family review by
  `commandcode/deepseek/deepseek-v4.1-flash` beside the generator self-check
  from `commandcode/moonshotai/Kimi-K3.1-Pro`. Both are accessed through the
  same CommandCode gateway, but the model families differ (DeepSeek and Kimi).
  Batch-003 has a cross-provider cross-family review by
  `commandcode/deepseek/deepseek-v4.1-flash` beside the GPT-6.2 Sol self-check.
  Batch-001 has a cross-variant GPT reviewer from the generator's own GPT
  family; batch-002 has a same-model self-check and a cross-provider reviewer
  from the same `deepseek-v4.1-flash` family. Batches 001/002 still lack
  independent cross-family validation. On 2026-12-18 the researcher treated
  cross-family review as optional strengthening, not a freeze requirement.
  Record it as a limitation if skipped.
- Evaluation set frozen on 2026-12-19 at 64 items (8 per label). The 32
  original items are unchanged; 32 added items have `group`, `style`, `source`,
  and provenance. Human review decisions are in
  `data/routing-evaluation-v1-review.json`; computed checks are in
  `data/routing-evaluation-v1-validation.json`. Earlier 192-item measurements
  used the previous 32-item draft and remain historical. A final independent
  test set is still created after the pool is frozen. Fine-tuning not run.
- All nine candidate batches are reviewed and applied. Knowledge freeze, pool
  freeze, split, final independent test set, and fine-tuning decision are next.
- Batch-003 through batch-009 Laya basis probes have not been run yet.
- The routing criteria are the largest single lever on routing accuracy.
  Measured on 2026-12-16: the eight long criteria render at 262 tokens against
  a 256 head budget, so 15 of the 35 instruction tokens are cut and every
  option is capped at 30 tokens. Shortening the criteria so everything fits
  lifts the pool from 68/160 to 84/160 and the evaluation set from 13/32 to
  20/32, with no model or data change. Those evaluation numbers used the
  earlier 32-item draft. On 2026-12-19 the evaluation set was expanded to 64
  frozen items (8 per label); a fresh measurement on it is pending. Truncation alone is only a small part
  of it: a 512 head that removes every truncation adds just 3 items, so the
  criteria wording itself is the dominant factor.
  On 2026-12-17 the short K1 word list was adopted in
  `src/lib/laya.ts`; `head_max_len` stays 256. The three candidates and the
  extra-detail test are in `docs/routing-criteria-and-head-budget.md`. The
  criteria text has to be frozen before any training data is frozen, because
  the criteria are part of every training item.

## Small technical notes

- Root shortcuts: `./help` lists them, `./run-api` starts the API, and
  `./run-board` starts the review board. All three resolve paths from the repo
  root; `./run-api` checks `node_modules` and `.env` first.
- `board.md` and `board-decisions.json` are generated by the app; `board.md` is
  the readable copy and the JSON is the source of truth for board-written
  decisions.
- `reviews/board-access.json` and `reviews/backups/` are gitignored.
- The board server never writes `data.json`.
