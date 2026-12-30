# Knowledge Collection Protocol

This defines how official Polinema website sources are captured, how candidate
knowledge is extracted, and how approved knowledge is promoted into runtime
`knowledge/`. It covers factual knowledge and website activity/functionality
knowledge. It does not change `taxonomy-v1` routing labels and never promotes
candidate files automatically.

## Scope and layers

Keep these layers separate:

1. **Source catalog**: `exploration/polinema-site/source-catalog.json`, a
   versioned explicit list of public official Polinema URLs.
2. **Snapshot**: immutable timestamped directory under
   `exploration/polinema-site/snapshots/<timestamp>/` with raw responses,
   `manifest.json`, `catalog.used.json`, indexes, and `next-prompt.md`.
3. **Candidate**: proposed JSON items under
   `exploration/polinema-site/candidates/<date>/`.
4. **Runtime knowledge**: approved `knowledge/<topic>/<id>.json` files only.
5. **Knowledge checkpoint**: generated `knowledge/manifest.json` describing
   the active snapshot, catalog used, update timestamp, and coverage counts.
6. **Routing taxonomy**: the frozen `taxonomy-v1` labels. A website section or
   menu is not a routing label.

Knowledge topics are organizational folders. Use `layanan-web` for website
activity items without adding a routing label. Assign `routingTopics` from the
existing eight labels according to the area that owns the activity.

## Knowledge kinds

| Kind | What to record | Default freshness |
|---|---|---|
| `fact` | Stable descriptions, names, numbers, structures, roles | `static` or `semi-static` |
| `activity` | What a user can do on a website, who it is for, steps, entry point URL, output, requirements, limits | `semi-static`, `date-scoped`, `dynamic`, or `external` |
| `destination` | External system or page that the chatbot links to without copying live data | `external` or `dynamic` |

For activities, the `content` must answer at least: what action is possible,
who can do it, where the entry point is, what the user must prepare, what the
result is, and what the chatbot cannot do (for example, submit a form or claim
a live selection result). Dynamic values such as current schedules, fees,
quotas, and announcements stay link-first and carry `currentInfoWarning: true`.

## Source policy

1. Only public official `polinema.ac.id` and `*.polinema.ac.id` sources belong
   in the source catalog.
2. Every URL must be explicit in the catalog. The capture script never follows
   discovered links and never adds links to the catalog automatically.
3. Respect `robots.txt` and server politeness. Capture is a targeted, explicit,
   read-only retrieval set with recorded URLs, timestamps, and hashes.
4. News, journals, theses, and third-party sites require explicit researcher
   approval before being used as a knowledge source. Mark such candidates as
   requiring source-policy approval in the review packet.
5. Never access login-only dashboards, private data, credentials, or applicant
   data. Do not claim the chatbot can submit a form, pay, or check a private
   status.
6. Do not infer facts from a page title or navigation label alone. Save and
   read the page content.

## Reproducible pipeline

### 1. Maintain the central catalog

Catalog path:

```text
exploration/polinema-site/source-catalog.json
```

It contains `schemaVersion`, `catalogVersion`, `updatedAt`, `policy`, and
`sources`. Each source has `id`, `url`, `kind` (`html`, `json`, or `pdf`), and
`section`.

Rules:

- IDs and URLs are unique.
- Catalog entries cover every `source` URL in runtime `knowledge/` and in
  pending candidates.
- The capture script refuses to run if any knowledge or candidate source URL
  is missing from the catalog.
- Update the catalog in an explicit change. Do not hide catalog expansion
  inside a capture run.

### 2. Capture a timestamped snapshot

Capture is deterministic and does not use an LLM. Use:

```sh
./run-capture --dry-run
./run-capture
```

Or call `node scripts/capture-polinema-snapshot.ts` directly.

Timestamp format in Asia/Jakarta:

```text
YYYY-MM-DDTHH-mm-ss.SSS+0700
```

Example: `2026-12-30T14-05-09.123+0700`.

Behavior:

- Validates the central catalog and runs a preflight coverage check against
  all runtime knowledge and candidate source URLs.
- Creates a new directory under `exploration/polinema-site/snapshots/`.
  Existing snapshot directories are never overwritten.
- Copies the exact catalog bytes to `catalog.used.json`.
- Fetches every catalog source sequentially with a default 1000 ms delay and
  30000 ms timeout. It never follows discovered links, submits forms, logs in,
  or writes to `knowledge/`.
- Saves raw responses under `raw/<host>/<url-path>/` with deterministic safe
  filenames. Query strings become hashed suffixes except documented API paths.
- Writes `manifest.json` with schema version 2, status, catalog metadata,
  summary counts, and per-source URL, final URL, HTTP status, content type,
  fetch time, bytes, SHA-256, file path, redirect flag, and error.
- If any source fails, writes status `incomplete`, reports every failure, does
  not update `LATEST.txt`, and cannot be applied to knowledge.
- If all sources succeed, writes status `complete`, `index/sources.json`,
  `index/wordpress-pages.json` when WordPress pages payloads are present,
  updates `snapshots/LATEST.txt`, and writes and prints `next-prompt.md`.

Legacy snapshot directories `2026-11-01` and `2026-12-29` are archived under
`exploration/polinema-site/history/snapshots/` as historical pilot evidence.

### 3. Build the activity inventory

Before extracting knowledge, inventory the website from the official menus and
captured pages:

- top-level sections and their pages
- public forms, application flows, and document downloads
- service units and their entry points
- external systems and their public landing pages

For each inventory entry record a status: `covered` by existing knowledge,
`candidate`, `link-first`, `out-of-scope`, or `unresolved`. This prevents
arbitrary sampling and makes absent coverage visible.

### 4. Extract candidates with the project skill

Run the project skill `knowledge-collection` explicitly. It must read the
snapshot manifest, `catalog.used.json`, raw files, and existing knowledge
index. Produce candidate JSON only under `candidates/<date>/<topic>/` and never
write to `knowledge/` without approval.

Each candidate uses the runtime schema plus review metadata and provenance:

```json
{
  "id": "layanan-web-example",
  "title": "Contoh Aktivitas Web",
  "topic": "layanan-web",
  "routingTopics": ["calon-mahasiswa"],
  "summary": "Ringkasan singkat. Tidak memuat batasan cakupan.",
  "tags": ["contoh", "aktivitas"],
  "content": "Aktivitas: ...; untuk: ...; langkah: ...; hasil: ...; batasan: ...",
  "source": "https://www.polinema.ac.id/path/",
  "snapshotRefs": [
    {
      "snapshotId": "<snapshot-id>",
      "sourceId": "<catalog source id>",
      "url": "https://www.polinema.ac.id/path/",
      "finalUrl": "https://www.polinema.ac.id/path/",
      "file": "raw/www.polinema.ac.id/path/index.html",
      "sha256": "<sha256>",
      "capturedAt": "<ISO-8601 with timezone>"
    }
  ],
  "retrievedAt": "YYYY-MM-DD",
  "lastReviewed": "YYYY-MM-DD",
  "reviewInterval": "semesterly",
  "freshness": "semi-static",
  "currentInfoWarning": true
}
```

Rules:

- Indonesian for data fields (`title`, `summary`, `content`, `tags`); IDs and
  file names lowercase kebab-case.
- `routingTopics` must contain only existing `taxonomy-v1` labels.
- `summary` must include a scope boundary with the phrase "Tidak memuat".
- `content` must be at least 300 characters and directly supported by the
  saved snapshot.
- `source` must exist in the central catalog and in the active complete
  snapshot.
- `snapshotRefs` must point to the exact snapshot file and SHA-256.
- `retrievedAt` is the snapshot evidence date. `lastReviewed` is the human
  review date.
- Do not duplicate an existing knowledge item. Improve an existing item through
  a separate approved edit instead.
- Use `currentInfoWarning: true` and all review fields for activity items.

### 5. Validate and review

From the repository root:

```sh
npm run verify:provenance
npm run verify:knowledge
npm run audit:knowledge:freeze
KNOWLEDGE_DIR=exploration/polinema-site/candidates/<date> node scripts/verify-knowledge.ts
```

`npm run verify:provenance` checks the active checkpoint, complete snapshot,
catalog coverage, candidate source coverage, snapshotRefs, file hashes, and
checkpoint counts. A candidate without its source in the catalog and snapshot
must not be presented as ready.

Present a review packet per item with source link, snapshot file, SHA-256,
evidence, routing label, and unresolved source-policy notes. Runtime promotion
requires explicit researcher approval per item.

### 6. Promote and checkpoint

After approval:

1. Copy only approved candidates into the matching `knowledge/<topic>/`.
2. Update per-item `snapshotRefs`, `retrievedAt`, and `lastReviewed`.
3. Generate the root checkpoint with explicit researcher approval:
   ```sh
   npm run knowledge:manifest -- --snapshot-id <snapshot-id> --approved
   ```
4. Run:
   ```sh
   npm run verify:provenance
   npm run verify:knowledge
   npm run audit:knowledge:freeze
   ```

The checkpoint generator is deterministic. It refuses to write
`knowledge/manifest.json` if provenance or coverage checks fail or if
`--approved` is missing.

## Current state

- Central catalog: `exploration/polinema-site/source-catalog.json`,
  catalog version `2026-12-30.2`, 125 sources. The WordPress page
  `/kehidupan-kampus/events/` is excluded because its redirect is broken.
- Required coverage: 75 runtime knowledge items (46 unique sources) plus 15
  candidates (14 unique sources) produce 59 required unique URLs. All 59 are
  in the catalog.
- First complete snapshot: `snapshots/2026-12-30T15-06-00.592+0700/`
  (125/125 sources succeeded, 1 redirect recorded, 113 WordPress pages
  indexed).
- One required source, `https://www.polinema.ac.id/akademik/mahasiswa/pedoman-akademik/`,
  redirected to a 2015 news page. The migration remapped the 8 affected items
  to the replacement page
  `https://www.polinema.ac.id/akademik/mahasiswa/peraturan-akademik/`
  (`wp-11054-peraturan-akademik`). The old source URL is no longer used in
  runtime knowledge.
- Legacy snapshots: `exploration/polinema-site/history/snapshots/2026-11-01/` and `exploration/polinema-site/history/snapshots/2026-12-29/`.
- The failed first capture attempt was discarded after recording the broken
  `/kehidupan-kampus/events/` redirect issue and excluding that URL from the
  catalog.
- Migration applied on 2026-12-30: all 75 runtime knowledge items and 15
  candidates have `snapshotRefs` and updated review dates. Generated
  `knowledge/manifest.json` passes `npm run verify:provenance` with 75/75
  snapshot and catalog coverage. Historical proposal artifacts under
  `exploration/polinema-site/history/migration-2026-12-30/` remain local only and are
  ignored by Git.

## Explicit non-goals

- No new routing label or taxonomy change in this protocol.
- No automatic promotion from LLM output to `knowledge/`.
- No private dashboards, login flows, personal data, or live claims.
- No pretending that an absence from knowledge means an absence from the
  website. Absences must be checked against the web snapshot and recorded as
  scope boundaries with their date.
