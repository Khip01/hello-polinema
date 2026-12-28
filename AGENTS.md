# Project instructions

This repository contains Hello Polinema, an Indonesian-language campus
information chatbot prototype for Politeknik Negeri Malang. It is a research
prototype, not an official institutional service.

Do not change the research architecture, add RAG, add an agent framework, add
user login, or add a chatbot UI without explicit researcher approval.

## Read first

- `docs/working-state.md`: current branch, commits, review data state,
  verification commands, backups, and open items. Start here after a context
  compaction.
- `docs/ui-design-playbook.md`: design principles, research sources, measured
  failures, and layout rationale for the review board.
- `data/training-v1/README.md`: board endpoints, knowledge search behavior,
  lock and unlock, and the legacy review format merge.

## Language policy

The chatbot serves users in Bahasa Indonesia. Preserve Indonesian in:

- Knowledge titles, summaries, tags, and factual content.
- Laya instructions and routing criteria.
- Training, pilot, and evaluation utterances.
- Routing labels and user-facing chatbot replies.
- Research metadata whose meaning depends on Indonesian data.

Use English for repository-facing material:

- Markdown documentation, comments, identifiers, and filenames where safe.
- CLI output, validation errors, OpenAPI descriptions, and package metadata.
- Export scripts and developer instructions.

Do not translate Indonesian research data merely to make the repository look
English. The language of that data is part of the experiment.

## Architecture and runtime

This is a campus-information chatbot, not a general-purpose assistant. The
runtime flow is:

1. The user sends one Indonesian message.
2. Laya selects one broad routing area through one `choice` question. Laya
   does not store campus facts and does not write the answer.
3. The application loads knowledge items whose `routingTopics` match the area.
4. The answer model responds only from the loaded knowledge.
5. The application attaches sources, follow-up questions, a menu, or a static
   rejection message.

The correct architectural description is routing area, curated knowledge, then
grounded answer generation. Do not describe this repository as RAG.

Runtime constraints:

- Runtime code is strict TypeScript ESM running on Fastify with TypeBox schemas.
- The repository exposes `POST /v1/ask`, generated OpenAPI, and Scalar
  documentation at `/docs`.
- Do not imitate `/v1/chat/completions`.
- Authentication uses `Authorization: Bearer <token>` from the server
  environment. Do not place the token in browser JavaScript.
- Authentication failures must be rejected before Laya is called.
- Laya inference runs in the separate `runlaya` service.
- This repository calls `POST /v1/predict`; it does not run local Laya.
- `RUNLAYA_URL`, `RUNLAYA_TOKEN`, and `RUNLAYA_MODEL` configure the client.
- If runlaya is unavailable, `POST /v1/ask` returns
  `503 routing_unavailable`.
- There is no local Laya fallback.
- The answer model must use only the loaded knowledge and answer in Indonesian.
- If answer generation fails, the application may return the loaded knowledge as
  a fallback. This is a fallback answer, not a semantic coverage decision.

Start runlaya with its own documented workflow before starting this service.
The model files and inference engine belong to the runlaya repository and must
not be added to this repository.

## Laya and routing

Laya is a decision model, not a generative answer model. A forward pass returns
decisions such as `choice`, `score`, and `noul` with probabilities. It does not
write factual answers. A high confidence score can still be wrong.

The project has used these public Laya checkpoint variants:

| Checkpoint | Encoder | Approximate parameters | Context window |
|---|---|---:|---:|
| `laya` | ModernBERT-large | 421 million | 512 |
| `laya-multilingual` | mmBERT-base | 322 million | 1,024, with longer configured limits possible |
| `laya-typed-decisions` | ModernBERT-large | 421 million | 1,024 |

Use the multilingual checkpoint for Indonesian messages where applicable.
Model selection is configured through runlaya and must not be hard-coded into
the chatbot runtime.

The approved broad routing snapshot is `taxonomy-v1`:

- `profil-institusi`
- `program-studi`
- `calon-mahasiswa`
- `akademik`
- `layanan-kampus`
- `kehidupan-kampus`
- `informasi-institusi`
- `luar-topik`

These Indonesian labels are research data and must not be translated casually.
Changing or splitting an area requires a new taxonomy version and a new
evaluation set. Runtime and taxonomy-v1 evaluation use one `choice` request.
`choice` returns one winner, so a multi-topic question is routed to its
dominant area. Knowledge may still be shared through `routingTopics`.

Do not run Laya through Ollama, LM Studio, a generic `text-classification`
pipeline, or a ComfyUI LLM node. Do not use Laya to answer campus facts.

The historical experiments used independent `noul` decisions. Their results
must not be compared directly with the current taxonomy-v1 `choice` runtime.
Do not choose a routing threshold from intuition. Measure it on an approved
validation set if a threshold is required.

## Knowledge and answer generation

Knowledge items live in `knowledge/<topic>/*.json`, one item per file. An item
may serve multiple routing areas through `routingTopics`.

- Knowledge is the source of factual answers, not Laya.
- `summary` should describe the Indonesian knowledge and its coverage boundary.
- Follow-up generation uses a catalog of titles and summaries, not raw keyword
  search. An item without a summary exposes its title and produces a warning.
- Tags are metadata, not evidence that a subject is covered.
- Sources must remain traceable to a dated snapshot or an official document.
- Date-sensitive items require `lastReviewed`, `freshness`, and
  `currentInfoWarning` metadata.
- Unknown routing predictions are treated as `luar-topik`.
- Questions outside the knowledge scope must not become invented factual
  answers.

The knowledge item fields are documented in `API.md`. Keep factual `content`,
titles, summaries, routing labels, and user-facing chatbot replies in
Indonesian. After changing knowledge, run:

```sh
npm run verify:knowledge
npm run audit:knowledge:freeze
```

The freeze audit distinguishes hard criteria from advisory warnings. Passing
the script does not by itself constitute researcher approval.

The runtime has three separate responsibility boundaries:

| Stage | Decision maker | Decision basis |
|---|---|---|
| Select an area | Laya through runlaya `/v1/predict` | User message and `CHOICE_QUESTION.criteria`; Laya does not read knowledge |
| Load knowledge | Deterministic application filter | Whether `routingTopics` contains the Laya result; no keyword or semantic search |
| Determine answer coverage | Gemini through `answerWithKnowledge` | The loaded item content, which Gemini reads before answering in Indonesian or stating that information is unavailable |

The application decides which knowledge is sent to Gemini. It does not decide
whether that knowledge answers the question. If the routed area has no items,
the application returns a static Indonesian message and does not call Gemini.
If the area has items but none answers the question, Gemini states that the
information is unavailable based on the item content.

## Training and evaluation rules

Fine-tuning teaches Laya to recognize broad routing areas in Indonesian user
utterances. It does not teach Laya to memorize campus facts. The historical
five-label dataset and its target counts are not the taxonomy-v1 design.

The taxonomy-v1 dataset must use one `choice` label from the approved snapshot,
consistent criteria, a non-leaking split, and an independent test set. The
final dataset size, threshold, and fine-tuning decision remain open until the
evaluation design is reviewed.

Candidate data lives in `data/training-v1/batch-NNN/`:

- Only `data.json` is training data. Files under `reviews/` are review data.
- Each batch records its generating model, reviewing model, and review type.
- Every item needs provenance before the batch can be called reviewed.
- Model actors use canonical `<provider_id>/<model_id>` identifiers.
- Human approval is recorded per item as `accepted`, `rejected`, or `deferred`.
- LLM review is not final approval. A human researcher approves the data.
- Frozen data belongs in `data/training-v1/frozen/`.
- Pilot and evaluation sets must not enter the training pool.
- Laya probe results are metadata and must not be copied into training data.
- Outliers are flagged for review, not removed automatically.

Per-item provenance must record, at minimum, the creator, creation time, last
editor, last edit time, last reviewer, last review time, change reason, and a
change log. Each actor record identifies the actor type and canonical actor ID.
Each change-log entry records the action, fields, summarized old and new
values, reason, and human approval reference.

Do not fill missing provenance from memory or guesswork. An item with missing
provenance remains `provenance_incomplete` and must not be described as
reviewed.

Before changing `data.json`, compare the current model identity with
`meta.generated_by`, `meta.reviewed_by`, and item provenance. A model different
from the creator or reviewer may propose a change, but must report the item ID,
old value, proposed value, evidence, and canonical model identity. Apply the
change only after explicit human approval.

Self-check by the same model is not independent review. Human decisions must
be recorded per item in `reviews/board.md` and collected into
`reviews/board-decisions.json` before a batch status is raised. Do not describe
a proposal as approved or applied until the target file changes and its diff
has been inspected.

### Model identity before any review

Before reviewing, validating, or judging a batch, an agent must know its own
identity. State it explicitly at the start of the work.

- Read the session model name and canonical ID, then write it as
  `<provider_id>/<model_id>`.
- Compare it with the batch `meta.generated_by` and `meta.reviewed_by`.
- If the identity matches the generator, the result is a same-model self-check.
  It is not independent, and the artifact must say so.
- If the identity differs from the generator, the result is a cross-variant
  LLM review. Record it as such, together with the generator identity.
- If the provider differs but the base model family is the same, say so
  explicitly, for example `cross-provider same-base-model review`. Do not
  present such a review as fully independent.
- If the identity cannot be determined, stop and ask the researcher. Do not
  guess a model name, and do not sign a review with an unknown author.

Every review artifact must record:

| Field | Content |
|---|---|
| `reviewer` | canonical `<provider_id>/<model_id>` of the reviewer |
| `review_type` | `same-model self-check`, `cross-variant LLM review`, or `cross-provider same-base-model review` |
| `generator` | canonical identity from `meta.generated_by` |
| `generator_is_reviewer` | `true` when the reviewer is the generator |
| `reviewed_at` | date in `YYYY-MM-DD` |
| `reviewer_independence` | one sentence stating what the review can and cannot claim |
| `bias_declaration` | what this reviewer cannot detect, and what it must not be used for |
| `prior_reviews_read` | the earlier reviews this reviewer read, empty when none |

### Multi-reviewer board

A batch can be reviewed by more than one LLM. Each reviewer gets its own
review pair, named after the reviewer, and each one becomes a column in one
board file.

| Artefact | Purpose |
|---|---|
| `reviews/board.md` | The board: one table per label, one column per reviewer, and the human choice cell |
| `reviews/llm-<model>.md` | One reviewer sheet, named after the reviewer identity |
| `reviews/llm-<model>.json` | The same review in machine form |
| `reviews/board-decisions.json` | Output of `collect:training:board`, the human decisions per item |

File names are derived from the canonical reviewer identity, so two reviewers
never share a file. The name is a label, not an authorisation: the reviewer
identity inside the file is what counts.

The board replaces the old human review sheet. It holds the objective checks,
every reviewer opinion, and the human decision in one place.

Rules for the board:

- One column per reviewer. A reviewer may disagree with another reviewer and
  may reject an earlier proposal.
- The choice cell holds one checkbox per source: `Gen` for the generated item
  as it is, plus one per reviewer.
- Exactly one checkbox per item. No tick means undecided. Two ticks on one row
  is an error, not an ambiguous choice.
- A reviewer that changes text, label, group, or distractor label must state
  the item id, the old value, the proposed value, and the evidence.
- The human note column is optional and free text.

Rules for a reviewer:

- Read the earlier reviews if they exist, and record which ones were read in
  `prior_reviews_read`.
- Do not anchor on an earlier verdict. Every item is judged again from
  `data.json` and `knowledge/`.
- Record `generator_is_reviewer` truthfully. A self-check must say it is one.
- State the bias in `bias_declaration`: what the reviewer cannot detect, and
  what it must not be used for.

### Objective checks are computed, not claimed

The objective conditions are mechanical and are computed by the script, so they
are not left to reviewer opinion:

| Check | How it is computed |
|---|---|
| Knowledge support | The knowledge ids named in `reviews/knowledge-coverage.json` are resolved, and the item label is looked up in their `routingTopics` |
| Coverage mapping | A note that names a file such as `fasilitas.json` is resolved to its knowledge id |

A reviewer must not write that an item is grounded. It must report the evidence
it used, and the script decides the status. An item whose label is not among the
labels declared by the knowledge that answers it shows as `Bukti dari label lain`
in the board. That is information, not a verdict: a question about study programs
can legitimately come from a prospective student, so the label and the evidence
may differ without either being wrong.

The reviewer still owns the judgement: whether the question is ambiguous,
whether two items ask the same thing, and whether the wording is natural.

Run validation with:

```sh
npm run validate:training:batch <batch>
npm run check:training:similarity <batch>
npm run build:training:board <batch>
npm run collect:training:board <batch>
```

`build:training:board` regenerates `reviews/board.md` from `data.json` and the
reviewer files. It overwrites the board, so any manual edits to the board are
lost. Put the human notes in the note column before rebuilding, or collect the
decisions first.

`collect:training:board` reads the ticks, writes `reviews/board-decisions.json`,
and prints what would change in `data.json`. It never edits `data.json`.
Applying a change needs explicit human approval per item.

### The review board web app

The board can also be used through a local web app. It is the same board, but
the questions and reasons are readable instead of squeezed into table cells.

```sh
./run-board              # http://127.0.0.1:4310
```

Rules for the web app:

- It binds to `127.0.0.1` only. It is a private tool for this machine.
- It writes only inside `reviews/`. It must never write `data.json`.
- `reviews/board-decisions.json` is the source of truth for the human choices.
  `reviews/board.md` is regenerated from it after every save, so the two cannot
  drift apart.
- Every write is atomic and keeps a timestamped backup before overwriting.
- The effective outcome of a source is computed by one shared function in
  `src/lib/board-preview.ts`. The web app, the collect script, and the board
  builder must all use it, so the preview cannot promise something that collect
  does not apply.
- A `flag_outlier` decision never changes a field on its own. It asks for a
  researcher decision, so applying it would decide what the reviewer asked the
  researcher to decide.
- The board exposes read-only knowledge endpoints so the researcher can check a
  label against the corpus without leaving the item. They never write anything:
  `GET /v1/knowledge/meta`, `GET /v1/knowledge/search`, `GET /v1/knowledge/:id`.
- The board has two modes. `Review` shows reviewer proposals and lets the
  researcher choose a source and write notes. `Data` shows the final
  `data.json` content of a decided batch and never writes anything: it has no
  source cards, no note field, and no save button. The mode is signalled by the
  accent color, a text band under the top bar, and the browser tab title, so
  color is never the only signal.
- A batch may only appear in `Data` mode when every item has a recorded
  decision and no recorded decision disagrees with `data.json`. Otherwise the
  mode would present unreviewed raw data as the approved result. The mode
  button is disabled for such a batch and the band states the reason.
- Review decisions may live in several files at once: `reviews/board-decisions.json`,
  `reviews/human.json`, and `reviews/human.md`. All of them are merged, never
  one replacing another, so an older recorded decision cannot disappear from
  the screen. The board file wins per item, `human.json` fills the rest, and
  `human.md` fills the remainder. An item still marked `Belum` in `human.md`
  counts as decided when another source already holds its decision.
- The data mode endpoints are read only: `GET /v1/final-batches` and
  `GET /v1/final-batch/:batch`. Neither writes anything.
- A batch with `validated_by_human: true` is locked by default in the web app.
  Its recorded decisions are shown and protected. The researcher can unlock it
  explicitly from the board with a confirmation; that choice is stored in
  `reviews/board-access.json`, never in `data.json`. When a locked batch is
  edited, the app refuses with 409 and writes nothing.

### UI design knowledge

Design decisions, the research behind them, and the mistakes already paid for
live in [`docs/ui-design-playbook.md`](docs/ui-design-playbook.md). Read it
before changing the board UI. Do not repeat the patterns listed there as
failures.

The short version:

- One item focus per screen. The item is the interface, not the chrome.
- The page never scrolls. Only the queue and the focus panel may scroll
  internally.
- Keyboard is a first class path, and every shortcut has a visible twin.
- No sentence that only restates the state. If a label needs an explanation,
  rename the label.
- Never force a panel to fill the viewport when its content is short. Empty
  space inside a card reads as broken; empty space outside a panel reads as
  layout.

### One rule for effective outcomes

The preview and the collect script share the same rule:

| Decision | What changes |
|---|---|
| `accept` | Nothing |
| `rewrite` | The text, when the proposed text differs from the current text |
| `change_label` | The label |
| `change_group` | The group, and the distractor label is cleared |
| `delete` | The item is marked for removal |
| `flag_outlier` | Nothing. The item is flagged for the researcher |

A rewrite whose proposed text equals the current text changes nothing. The
board shows a warning for that case, because a badge that says "rewrite" with
no actual difference is misleading.

### Knowledge before labels

Knowledge must be collected and checked before labels are finalized.

- A training label must correspond to knowledge that can answer the question.
- A question with no supporting knowledge is not `in-scope`.
- Human label review is insufficient without access to the relevant knowledge.
- The coverage test uses `content` and `summary`, not `tags`.
- The application must not be described as deciding semantic answer coverage.

Coverage has three distinct statuses:

| Status | Meaning | Training eligibility |
|---|---|---|
| `covered` | The question and answer are present in knowledge | Eligible |
| `partial` | The subject is discussed, but requested detail is missing | Eligible after review |
| `gap` | The subject is absent from all knowledge items | Not eligible |

The boundary test asks whether an item discusses the subject of the question,
not merely its parent category. A `partial` item may still train routing to the
correct area. A `gap` item has no evidence for a label and must not be trained.

The website material in `exploration/polinema-site/` was collected through
targeted, conservative retrieval. Respect the source site's `robots.txt` and
do not turn this repository into a general crawler.

## Review progress is user data

The researcher fills the review board by hand over time. Every choice, note, and
reordering is work that cannot be regenerated. Treat all of it as irreplaceable
and never overwrite it silently.

Files that hold that work:

- `reviews/board-decisions.json` and `reviews/board.md` for batches reviewed
  from the board.
- `reviews/human.json` and `reviews/human.md` for batch-001, which predates the
  board format.
- `reviews/backups/`, the rolling safety copies the app writes before each save.
- `reviews/board-access.json`, which records whether a validated batch was
  unlocked by the researcher.

Hard rules:

- Never delete, truncate, reset, regenerate, or "clean up" any of those files,
  in any batch, for any reason. Not for tests, not to get a clean state, not
  because a run produced output you did not expect.
- Never replace a batch's review files with an empty or partial file. A missing
  file is a lost review; a partial file is worse because it looks complete.
- Before running any script that clicks source cards or saves a note, capture a
  copy of the batch's `reviews/` folder outside the repository and compare
  checksums afterwards. A click writes a decision.
- Prefer read-only verification: opening the knowledge panel, expanding the
  grounding detail, and switching batches write nothing.
- If a check must write, run it against a copy of the batch outside the
  repository, then confirm the real files are byte-identical with `md5sum -c`.
- When a reset seems necessary, stop and ask the researcher first. The answer
  may be no, and that is a valid outcome.
- When work is done, leave the tree exactly as the researcher left it, except
  for the specific files the task approved.

The board encodes this in two ways: a validated batch is locked, and unlocking
it is an explicit action by the researcher stored in `board-access.json`. The
app never rewrites `data.json` to change that state.

## Recorded research status

The following numbers are exploratory records, not final claims:

- The runtime knowledge set contains 75 items. The mechanical knowledge audit
  passes, but formal freezing still requires researcher approval.
- Batch-001 coverage was recorded as 58 `covered`, 12 `partial`, and 0 `gap`,
  with 10 by-design off-topic items.
- Batch-002 coverage was recorded as 57 `covered`, 13 `partial`, and 0 `gap`,
  with 10 by-design off-topic items, after the researcher decisions of
  2026-12-15 were applied to `data.json`.
- Batch-003 candidate has 80 items in three groups (56 in-scope, 16
  hard-negative, 8 out-of-scope). Coverage is 68 `covered`, 2 `partial`, 0
  `gap`, and 10 by-design. Human review completed 2026-12-20: 77 Gen and 3 R1;
  items 219, 239, and 268 changed label. Status is
  `candidate_quality_reviewed_pending_freeze`, not frozen.
- Batch-004 candidate has 80 items in three groups (56 in-scope, 16
  hard-negative, 8 out-of-scope). Coverage is 70 `covered`, 0 `partial`, 0
  `gap`, and 10 by-design. Human review completed 2026-12-27: 71 Gen and 9 R1;
  seven items changed label (299, 302, 307, 309, 319, 320, 339), while 310
  and 340 stayed because R1 accepted and 300 stayed `program-studi` by
  researcher decision. Status is `candidate_quality_reviewed_pending_freeze`,
  not frozen.
- Batch-005 candidate has 80 items in three groups (56 in-scope, 16
  hard-negative, 8 out-of-scope). Coverage is 70 `covered`, 0 `partial`, 0
  `gap`, and 10 by-design. Human review completed 2026-12-28: 75 Gen, 3 R1,
  and 2 R2; three items changed label (388 to `program-studi`, 389 to
  `layanan-kampus` with confusable `calon-mahasiswa`, and 417 to
  `layanan-kampus`). Items 390 and 438 chose R1 but R1 accepted them. Status
  is `candidate_quality_reviewed_pending_freeze`, not frozen.
- Baseline Laya probes recorded 43/80 for batch-001 and 28/80 for batch-002.
  Batch-003, batch-004, and batch-005 have not been probed yet.
- The initial taxonomy-v1 baseline recorded 13/32, or 40.6%, for `laya-base`.
- With the K1 criteria adopted on 2026-12-17, the same 192 items (160 pool
  items and 32 evaluation items) recorded 104/192, or 54.2%, against 81/192,
  or 42.2%, for the previous criteria. The evaluation set alone moved from
  13/32 to 20/32. This is a measured candidate result on the earlier 32-item
  evaluation draft, not a final claim.
- On 2026-12-19 the taxonomy-v1 evaluation set was expanded to 64 items (8 per
  label) and frozen. The 32 original items stayed unchanged. Review decisions
  and computed checks are stored beside the dataset. A fresh baseline on the
  frozen 64-item set is pending.
- The first pilot batch recorded 8/16 in an exploratory evaluation.
- The second pilot batch retained eight hard-negative items and recorded seven
  ambiguous items as requiring clarification, with one ambiguous item assigned
  a final label. The current `choice` output does not evaluate clarification
  behavior because it always returns one label.

These values must not be presented as final research results. Do not compare
the initial taxonomy-v1 baseline directly with the historical five-label
result. Expand and review the dataset, freeze the taxonomy and criteria, and
use an independent test set before making a final claim.

The evaluation set is frozen at 64 items; no training dataset is frozen. All
five candidate batches are fully decided by the researcher, and per-item
provenance is filled for all 400 candidate items. Batch-003, batch-004, and
batch-005 have a cross-family review beside its self-check; batches 001/002 do
not. Training and threshold selection are not approved decisions.

After batch-005, four more generation rounds (batch-006 through batch-009)
remain, aiming for about 720 candidate items in total. That is a plan, not a
fixed composition: label counts may differ per batch when the review decisions
and the knowledge routing require it, and the combined pool is what has to stay
reasonably even. Do not force a batch back to an even per-label split by
relabeling items that are already correct.

## ONNX export and dependency rules

Install Node dependencies with:

```sh
npm install --ignore-scripts
```

The `onnxruntime-node` postinstall can hang in the supported local environment,
so the ignore-scripts requirement is intentional. Do not add a local Laya build
step; inference is provided by runlaya.

ONNX export is a one-time workflow under `tools/export-onnx/`. It uses a
project-local Python environment and CPU-only PyTorch. The important pins are:

```text
laya[onnx]==0.3.26
torch==2.14.0
```

The Python `laya` package and the TypeScript runtime must remain on the same
Laya release. The export does not use a GPU, and verification uses
`CPUExecutionProvider`. Use `--index-url`, not `--extra-index-url`, for the CPU
PyTorch index so pip does not select a CUDA build.

The export script must pass its PyTorch-versus-ONNX quality gate, including the
`1e-4` tolerance check, before its output is used. Keep caches, the virtual
environment, and temporary files inside `tools/export-onnx/`. Do not commit
model weights, API keys, tokens, private staging paths, home-directory paths,
personal usernames, hostnames, or IP addresses.

The repository uses `core.filemode=false`. Add new shell scripts with:

```sh
git update-index --chmod=+x path/to/script.sh
```

## Verification and public-release safety

After code or documentation changes, run:

```sh
npm run typecheck
git diff --check
```

Use real command output when documenting results. Do not present exploratory
baselines as final research results.

Before a public release, audit the current tree and the complete Git history
for credentials, tokens, private host information, personal usernames, home
directory paths, staging paths, model weights, and accidental runtime logs.
Removing a value from the current tree does not remove it from Git history.
History cleanup requires explicit review and approval because it rewrites
published references and requires a force push.

The repository is currently private. Do not change visibility, repository
description, topics, license metadata, or remote history without explicit
approval after the proposed values and audit results have been reviewed.
