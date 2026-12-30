# Snapshot-Based Knowledge Provenance Redesign

Status: implemented and applied on 2026-12-30. First complete snapshot:
`exploration/polinema-site/snapshots/2026-12-30T15-06-00.592+0700/`
(125/125 sources, 113 WordPress pages indexed). Runtime `knowledge/` migration
is applied: all 75 items and 15 candidates include `snapshotRefs`, and
`knowledge/manifest.json` passes `npm run verify:provenance` with 75/75
coverage. Migration proposal artifacts remain local only and are ignored by
Git. The failed diagnostic snapshot was removed after its redirect failure was
recorded.

Historical design baseline: this document was written before implementation and
records the original design.

## 1. Objectives

1. Maintain one central source catalog instead of creating a `plan.json` inside
   each snapshot result directory.
2. Capture all catalog sources into an immutable timestamped snapshot on every
   successful run.
3. Guarantee full coverage: every `source` in runtime knowledge and in pending
   candidates must exist in the central catalog and in the applied snapshot.
4. Add per-item provenance (`snapshotRefs`) so each knowledge item points to
   the exact snapshot file and SHA-256 that supports it.
5. Add a root checkpoint at `knowledge/manifest.json` that records which
   snapshot is applied, when knowledge was updated, and which catalog was used.
6. Keep capture deterministic and separate from LLM-assisted extraction.
7. Print and save a ready-to-paste prompt after capture so the researcher can
   hand the snapshot to an agent using the `knowledge-collection` skill.
8. Keep human approval as the gate before any runtime `knowledge/` change.

Non-goals:

- No unrestricted crawler or automatic link following.
- No login pages, private dashboards, applicant data, or credentials.
- No automatic LLM promotion into `knowledge/`.
- No routing taxonomy change and no runtime answer-generation change.
- No deletion of existing legacy snapshots.

## 2. Current baseline

- Runtime knowledge: 75 items, 46 unique `source` URLs, 9 topic folders
  (`kontak` exists but has no JSON item).
- Pending candidates under `exploration/polinema-site/candidates/2026-12-29/`:
  15 items, 14 unique `source` URLs, 1 source URL overlaps with runtime
  knowledge.
- Union of runtime and candidate source URLs: 59 unique URLs.
- WordPress page API index 2026-12-29: 113 page records, 103 with non-empty
  rendered content.
- Legacy snapshot directories `2026-11-01` and `2026-12-29` are archived
  under `exploration/polinema-site/history/snapshots/` as historical pilot
  evidence.

## 3. Layer model

| Layer | Location | Mutability | Owner |
|---|---|---|---|
| Source catalog | `exploration/polinema-site/source-catalog.json` | Versioned configuration | Researcher or developer |
| Snapshot | `exploration/polinema-site/snapshots/<snapshot-id>/` | Immutable evidence | Capture script |
| Candidate | `exploration/polinema-site/candidates/<date>/<topic>/` | Working proposal | Agent plus skill |
| Runtime knowledge | `knowledge/<topic>/*.json` | Approved runtime data | Researcher approval |
| Knowledge checkpoint | `knowledge/manifest.json` | Generated after approved update | Deterministic generator script |

## 4. Central source catalog

Path:

```text
exploration/polinema-site/source-catalog.json
```

Proposed schema:

```json
{
  "schemaVersion": 1,
  "catalogVersion": "<human-readable version or date.sequence>",
  "updatedAt": "<ISO-8601 timestamp with timezone>",
  "policy": "Explicit public official Polinema sources. Read-only capture. No login or private endpoints.",
  "sources": [
    {
      "id": "pmb-polinema",
      "url": "https://www.polinema.ac.id/akademik/calon-mahasiswa/penerimaan-mahasiswa-baru/",
      "kind": "html",
      "section": "akademik",
      "note": "optional human note"
    }
  ]
}
```

Rules:

- `id` is unique lowercase kebab-case and becomes the stable `sourceId`.
- `url` is unique after normalization (trailing slash ignored for matching).
- `kind` is one of `html`, `json`, or `pdf` and determines the default file
  extension. Unknown kinds are rejected.
- `section` is an inventory grouping for reports, not a routing label.
- Catalog entries are explicit. The capture script never adds discovered links
  automatically to the catalog.
- Login, logout, admin, credential, and private endpoints are rejected.
- Catalog content is built from the union of:
  - all 46 unique runtime knowledge source URLs,
  - all 14 unique candidate source URLs,
  - all active public pages from the WordPress page index,
  - public service and unit pages from `exploration/polinema-site/history/notes-2026-12-29/activity-inventory.md`,
  - public subdomain landing pages referenced by official pages,
  - public PDFs that are referenced by knowledge or candidates.
- WordPress posts, media files, and unrelated attachments are out of scope
  unless the researcher explicitly adds a specific URL to the catalog.

Before running capture, the script copies the exact catalog bytes to the new
snapshot as `catalog.used.json` and records its SHA-256 in `manifest.json`.

## 5. Snapshot naming

Format in Asia/Jakarta:

```text
<YYYY-MM-DD>T<HH-mm-ss>.<mmm>+0700
```

Example:

```text
2026-12-30T14-05-09.123+0700
```

Rules:

- All numeric fields are zero-padded and fixed width.
- Filesystem-safe: no colon in the folder name.
- Snapshot ID is reused as `snapshotId` and directly as the directory name.
- ISO timestamps with colons are stored inside JSON fields where needed.
- Ascending alphabetical sort is chronological, oldest first.
- To display newest first, sort directory names descending.
- Write `exploration/polinema-site/snapshots/LATEST.txt` containing the newest
  complete snapshot ID. This avoids depending on file explorer sort direction.
- Never overwrite an existing snapshot ID. A collision aborts the run.

## 6. Snapshot directory layout

```text
exploration/polinema-site/snapshots/<snapshot-id>/
  manifest.json
  catalog.used.json
  next-prompt.md
  index/
    sources.json
    wordpress-pages.json
  raw/
    www.polinema.ac.id/
      akademik/calon-mahasiswa/penerimaan-mahasiswa-baru.html
      e-learning.html
      wp-json/wp/v2/pages/page-0001.json
    spmb.polinema.ac.id/
      index.html
      portal/informasi_2026/rpl_transfer_gel2.html
    ppid.polinema.ac.id/
      informasi-setiap-saat.html
    library.polinema.ac.id/
      index.html
```

Path mapping rules handled by the capture script:

- `raw/<host>/<url-path>` mirrors the URL path for human browsing.
- Lowercase the host; preserve URL path case where safe.
- A path ending in `/` becomes `index.html` or `index.json` by `kind`.
- A path without an extension gets `.html`, `.json`, or `.pdf` by `kind`.
- Query strings never become directory names. They become a deterministic safe
  filename with a short hash, except documented special cases such as the
  WordPress pages API, which maps to
  `raw/www.polinema.ac.id/wp-json/wp/v2/pages/page-NNNN.json`.
- A path that would collide with an existing file gets a deterministic short
  hash suffix.
- The mapping is always recorded in `manifest.json`; the actual stored file
  path is authoritative.

`index/sources.json` is a sorted summary of all catalog entries with `id`,
`url`, `file`, `httpStatus`, `bytes`, and `sha256`.
`index/wordpress-pages.json` is generated only when WordPress page payloads are
present.

## 7. Capture workflow

Command:

```sh
./run-capture
```

Steps:

1. Generate snapshot ID from current Asia/Jakarta time with millisecond
   precision. Unless `--dry-run`, require that snapshot directory does not
   exist.
2. Read `source-catalog.json` and validate schema, IDs, URLs, kinds, safety
   rules, and uniqueness.
3. Preflight coverage check:
   - scan `knowledge/*/*.json` and collect every `source` URL,
   - scan active candidate server files if present and collect every `source`,
   - normalize trailing slashes,
   - assert every required URL has a catalog entry,
   - abort with a list of missing URLs and item IDs if any URL is missing.
4. Print a summary: snapshot ID, catalog version, source count, required
   knowledge source count, delay, timeout. If `--dry-run`, stop here.
5. Save `catalog.used.json` in the new snapshot directory.
6. Fetch every catalog entry sequentially using read-only GET with a clear
   User-Agent, default 1000 ms delay, and default 30000 ms timeout.
7. Save raw bytes to the mapped path and compute SHA-256.
8. Record each attempt in `manifest.json`, including HTTP failures. Continue
   after individual failures to produce a complete failure report.
9. If any source failed, mark manifest status `incomplete`, write the failure
   list, exit with code 1, and do not update `LATEST.txt`. An incomplete
   snapshot cannot be applied to knowledge.
10. If all sources succeeded, write `manifest.json` status `complete`, write
    `index/sources.json`, derive `index/wordpress-pages.json` when applicable,
    update `LATEST.txt`, write `next-prompt.md`, and print the prompt to the
    terminal.

Snapshot manifest v2 additions over the current schema:

```json
{
  "schemaVersion": 2,
  "snapshotId": "<snapshot-id>",
  "snapshotPath": "exploration/polinema-site/snapshots/<snapshot-id>/",
  "timezone": "Asia/Jakarta",
  "capturedAt": "<ISO-8601 with timezone>",
  "status": "complete",
  "catalog": {
    "path": "catalog.used.json",
    "sha256": "<sha256>",
    "catalogVersion": "<version>",
    "sourceCount": 0
  },
  "summary": {
    "total": 0,
    "succeeded": 0,
    "failed": 0,
    "redirected": 0
  },
  "sources": [
    {
      "id": "<catalog id>",
      "url": "<catalog URL>",
      "finalUrl": "<final URL after redirect>",
      "httpStatus": 200,
      "contentType": "<content type>",
      "fetchedAt": "<ISO-8601 with timezone>",
      "bytes": 0,
      "sha256": "<sha256>",
      "file": "raw/<host>/<path>",
      "redirected": false,
      "error": null
    }
  ]
}
```

Existing fields `id`, `url`, `finalUrl`, `httpStatus`, `contentType`,
`fetchedAt`, `bytes`, `sha256`, and `file` remain compatible. Failed entries
have `httpStatus` null when no response arrived and an `error` string.

## 8. Prompt handoff after capture

`run-capture` prints `next-prompt.md` content to the terminal and saves the
same file inside the snapshot directory. Suggested content template:

```text
Snapshot complete: exploration/polinema-site/snapshots/<snapshot-id>/
Use the knowledge-collection skill and follow
.opencode/skills/knowledge-collection/reference/protocol.md.
Read manifest.json and catalog.used.json first.
Update or create knowledge candidates for this snapshot, add snapshotRefs to
each affected item, update retrievedAt and lastReviewed to the snapshot date,
run the provenance and knowledge validators, and show the diff for human
approval before writing to knowledge/.
Do not invent facts or references. Do not mark items applied without approval.
```

The script must not call an LLM itself. It only prints and writes the prompt.

## 9. Per-item provenance schema

Every runtime knowledge item keeps its canonical `source` field and adds:

```json
"snapshotRefs": [
  {
    "snapshotId": "<snapshot-id>",
    "sourceId": "<catalog source id>",
    "url": "<catalog URL>",
    "finalUrl": "<final URL>",
    "file": "raw/<host>/<path>",
    "sha256": "<sha256>",
    "capturedAt": "<ISO-8601 with timezone>"
  }
]
```

Rules:

- At least one `snapshotRefs` entry is required after migration.
- `snapshotId` must exist and be complete.
- `sourceId` must exist in the catalog used by that snapshot.
- `file` and `sha256` must match the snapshot manifest and the real file.
- Multiple refs are allowed when one knowledge item uses more than one page.
- `source` remains the canonical URL and must match at least one ref `url` or
  `finalUrl` after trailing-slash normalization.
- `retrievedAt` is the date of the snapshot evidence used by the item.
- `lastReviewed` is the date of the human review or approval.
- Existing items are migrated only after the first complete snapshot and after
  researcher approval. Git history keeps the pre-migration state.

## 10. Root knowledge checkpoint

Path:

```text
knowledge/manifest.json
```

Proposed schema:

```json
{
  "schemaVersion": 1,
  "updatedAt": "<ISO-8601 with timezone>",
  "currentSnapshot": {
    "snapshotId": "<snapshot-id>",
    "snapshotPath": "exploration/polinema-site/snapshots/<snapshot-id>/",
    "capturedAt": "<ISO-8601 with timezone>",
    "manifestPath": "exploration/polinema-site/snapshots/<snapshot-id>/manifest.json",
    "manifestSha256": "<sha256>"
  },
  "catalogUsed": {
    "path": "exploration/polinema-site/snapshots/<snapshot-id>/catalog.used.json",
    "sha256": "<sha256>",
    "catalogVersion": "<version>",
    "sourceCount": 0
  },
  "knowledgeState": {
    "itemCount": 0,
    "topicFolderCount": 0,
    "uniqueSourceCount": 0,
    "snapshotRefCoverage": {
      "covered": 0,
      "missing": 0
    },
    "catalogCoverage": {
      "covered": 0,
      "missing": 0
    }
  },
  "lastUpdate": {
    "appliedBy": "knowledge-collection",
    "changedIds": [],
    "humanApproved": true,
    "promptPath": "exploration/polinema-site/snapshots/<snapshot-id>/next-prompt.md"
  }
}
```

Rules:

- All paths are repo-relative. No absolute home, host, or staging paths.
- `knowledge/manifest.json` is generated by a deterministic script, not typed
  manually by an LLM.
- It points to the snapshot actually applied to runtime knowledge. A newer
  captured snapshot that has not been applied must not replace this pointer.
- The generator recomputes counts, hashes, and coverage from the real files.
- Root `manifest.json` is not a knowledge topic JSON item. Existing validators
  that iterate topic directories must ignore it explicitly.
- Archived checkpoints can remain in Git history. Optional future enhancement:
  store copies under `exploration/polinema-site/checkpoints/<updated-at>.json`.

## 11. Generator and validator changes

New or updated commands:

| Command | Purpose |
|---|---|
| `./run-capture` | Capture full catalog into timestamped snapshot and print next prompt |
| `npm run verify:knowledge` | Existing schema/content checks, now ignoring `knowledge/manifest.json` as an item |
| `npm run audit:knowledge:freeze` | Update K2 to read provenance from snapshot refs instead of hardcoded `2026-11-01` |
| `npm run verify:provenance` | New hard gate for snapshot refs, catalog coverage, and file hashes |
| `npm run knowledge:manifest` | Regenerate `knowledge/manifest.json` deterministically |

New provenance validator checks:

- `knowledge/manifest.json` exists and is internally consistent.
- Referenced snapshot manifest exists, is `complete`, and its actual SHA-256
  matches the checkpoint.
- Referenced `catalog.used.json` hash matches the snapshot catalog hash.
- Every runtime knowledge JSON has at least one valid `snapshotRefs` entry.
- Every ref resolves to a manifest entry, existing file, and matching hash.
- Every unique knowledge `source` URL is in the central catalog.
- Every unique knowledge `source` URL appears in the applied complete snapshot
  with HTTP 2xx and a stored file.
- Every candidate in the selected candidate directory has a `source` in the
  catalog and a matching snapshot entry.
- Checkpoint counts match the actual item and source counts.
- Missing, stale, incomplete, or tampered evidence exits with code 1 and lists
  the affected item IDs and reasons.

`npm run knowledge:manifest` must refuse to write a checkpoint if any coverage
check fails.

## 12. Coverage invariant

The hard invariant is:

```text
for every runtime knowledge item K:
  K.source in source-catalog.json
  AND K.snapshotRefs exists
  AND every ref.file exists in applied snapshot
  AND every ref.sha256 matches ref.file

for every pending candidate C:
  C.source in source-catalog.json
  AND C.source appears in the selected complete snapshot
```

The preflight check in `run-capture` additionally enforces the same source
coverage before downloading. Nothing is silently skipped. If a required URL
fails to download, the snapshot is incomplete and cannot be applied.

## 13. Migration plan

### Phase 0: Build catalog only

- Extract all unique sources from 75 runtime knowledge items (46) and 15
  candidates (14 unique, 59 union with runtime).
- Add active WordPress pages and public service/subdomain pages.
- Deduplicate by normalized URL.
- Review catalog for official hosts and public access only.
- No `knowledge/` change.

### Phase 1: Implement capture redesign

- Add timestamped snapshot IDs, nested raw paths, v2 manifest, preflight
  coverage, failure policy, `LATEST.txt`, and `next-prompt.md`.
- Update `./run-capture`, protocol, skill, README, and help.
- Keep legacy snapshots untouched.

### Phase 2: First complete full snapshot

- Run capture to a new timestamped snapshot.
- Require 100% success for all 59 knowledge/candidate source URLs and all other
  catalog entries.
- If a URL fails, fix the catalog URL or retrieval issue and run a new
  timestamped snapshot. Do not patch an incomplete snapshot into `complete`.

### Phase 3: Migrate existing 75 knowledge items

- Generate proposed `snapshotRefs` for all 75 items from the first complete
  snapshot.
- Update `retrievedAt` and `lastReviewed` only as approved.
- Show diff summary and full affected item list to the researcher.
- Apply only after explicit approval for the migration set.
- Run `verify:provenance`, `verify:knowledge`, and `audit:knowledge:freeze`.

### Phase 4: Update 15 candidates and future extraction

- Add snapshotRefs and updated dates to 15 pending candidates.
- Promote only individually approved candidates to `knowledge/layanan-web/`.
- Generate `knowledge/manifest.json` after approved runtime changes.
- Future captures use the printed next prompt and the updated skill.

## 14. Acceptance criteria

1. `./run-capture --dry-run` reports complete catalog coverage for all 59
   required source URLs.
2. Removing any required URL from the catalog makes capture preflight and
   `verify:provenance` fail with the missing URL and item ID.
3. A successful run creates a timestamped directory with nested raw files,
   complete manifest, catalog copy, index files, and next prompt.
4. Corrupting a raw file hash or deleting a raw file makes provenance audit
   fail.
5. Snapshot names sort chronologically under fixed-width zero-padded naming,
   and `LATEST.txt` points to the newest complete snapshot.
6. `knowledge/manifest.json` matches actual runtime knowledge counts and
   applied snapshot hashes.
7. Existing 75 items keep their content and labels after metadata migration;
   only approved provenance and review dates change.
8. No runtime behavior or routing taxonomy changes are introduced.
