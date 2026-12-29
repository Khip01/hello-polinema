# Knowledge Collection Protocol

This defines how web-derived knowledge candidates are collected, reviewed, and
promoted into runtime `knowledge/*.json`. It covers factual knowledge and
website activity/functionality knowledge. It does not change `taxonomy-v1`
routing labels and never promotes candidate files automatically.

## Scope and layers

Keep four layers separate:

1. **Snapshot**: dated raw source files plus `manifest.json` under
   `exploration/polinema-site/snapshots/<YYYY-MM-DD>/`.
2. **Candidate**: proposed JSON items under
   `exploration/polinema-site/candidates/<YYYY-MM-DD>/`.
3. **Runtime knowledge**: approved `knowledge/<topic>/<id>.json` files only.
4. **Routing taxonomy**: the eight frozen `taxonomy-v1` labels. A website
   section or menu is not a routing label.

Knowledge topics are organizational folders. Add a new topic folder such as
`layanan-web` for website activities without adding a routing label. Assign
`routingTopics` from the existing eight labels according to the area that owns
the activity.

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

1. Official Polinema pages and official Polinema subdomains are primary.
2. Official linked external systems may be recorded as destinations or
   activity entry points.
3. News, journals, theses, and third-party sites require explicit researcher
   approval before being used as a knowledge source. Mark such candidates as
   requiring source-policy approval in the review packet.
4. Respect `robots.txt`: no unrestricted crawler and no bypass. Use a small,
   targeted, read-only retrieval set with recorded URLs and dates.
5. Never access login-only dashboards, private data, credentials, or applicant
   data. Do not claim the chatbot can submit a form, pay, or check a private
   status.
6. Do not infer facts from a page title or navigation label alone. Save and
   read the page content.

## Reproducible pipeline

### 1. Capture a dated snapshot

Capture is deterministic and does not use an LLM. Use the project script through the repository wrapper
`./run-capture` (or `node scripts/capture-polinema-snapshot.ts` directly):

```sh
./run-capture --date <YYYY-MM-DD> \
  --plan exploration/polinema-site/snapshots/<YYYY-MM-DD>/plan.json
```

The plan is an explicit, researcher-curated source list:

```json
{
  "snapshotId": "polinema-site-YYYY-MM-DD",
  "policy": "Read-only targeted retrieval from an explicit source plan.",
  "note": "Raw responses and derived index.",
  "sources": [
    {
      "id": "page-id",
      "url": "https://www.polinema.ac.id/path/",
      "file": "raw/page-id.html"
    }
  ]
}
```

Script behavior and limits:

- Sequential read-only GET requests only, with a default 1 second delay and
  30 second timeout. It does not follow discovered links or submit forms.
- Every URL must be listed in the plan. The default maximum is 30 sources,
  and plans must have unique IDs, URLs, and safe `raw/` filenames.
- Login, logout, admin, and credential-like URLs or query parameters are
  refused. No account, private data, or form submission is allowed.
- The script requires `--force` to overwrite an existing `manifest.json`, so a
  new capture date is the normal path.
- It writes `raw/` responses and `manifest.json`. Each manifest entry records
  `id`, `url`, `finalUrl`, `httpStatus`, `contentType`, `fetchedAt`, `bytes`,
  `sha256`, `file`, and optional `note`.
- If the plan contains `wordpress-pages-<n>` JSON payloads, the script derives
  `wordpress-pages-index.json` from the fetched payloads.
- `--dry-run` validates and prints the plan without network access. `--out`
  can point to a scratch directory for verification.

A retrieval must be repeatable from the plan and manifest URL and must keep
the raw response used for every claim. Do not add a new snapshot date silently;
record the date, policy, and source plan.

### 2. Build the activity inventory

Before extracting knowledge, inventory the website from the official menus and
captured pages:

- top-level sections and their pages
- public forms, application flows, and document downloads
- service units and their entry points
- external systems and their public landing pages

For each inventory entry record a status: `covered` by existing knowledge,
`candidate`, `link-first`, `out-of-scope`, or `unresolved`. This prevents
arbitrary sampling and makes absent coverage visible.

### 3. Extract candidates with the project skill

Run the project skill `knowledge-collection` explicitly. It must read the
dated snapshot and the existing knowledge index, produce candidate JSON only
under `candidates/<date>/<topic>/`, and never write to `knowledge/`.

Candidate items use the runtime schema plus normal review metadata:

```json
{
  "id": "layanan-web-example",
  "title": "Contoh Aktivitas Web",
  "topic": "layanan-web",
  "routingTopics": ["calon-mahasiswa"],
  "summary": "Ringkasan singkat. Tidak memuat batasan cakupan.",
  "tags": ["contoh", "aktivitas"],
  "content": "Aktivitas: ...; untuk: ...; langkah: ...; hasil: ...; batasan: ...",
  "source": "https://official.example/page/",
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
  saved snapshot or an approved source.
- `source` must be a URL from the snapshot manifest (`url` or `finalUrl`) or a page URL that has rendered content in the snapshot WordPress API page payload (`wordpress-pages-index.json` plus the raw API JSON). Approved PDF URLs may also be used.
- Include the actual entry-point URL in `content` when the activity has a
  public destination.
- Do not duplicate an existing knowledge item. If an existing item covers the
  same activity, improve it through a separate approved edit instead of adding
  a near-duplicate.
- Use `currentInfoWarning: true` and all review fields for activity items.

### 4. Validate and review

From the repository root:

```sh
KNOWLEDGE_DIR=exploration/polinema-site/candidates/<date> node scripts/verify-knowledge.ts
```

Also check that every candidate `source` appears in the relevant snapshot
manifest (matching `url` or `finalUrl`) or in the snapshot API page index with
`hasRenderedContent: true`, and that candidate IDs do not collide with
existing `knowledge/` IDs. Present a review packet per item with source
link, evidence, routing label, and unresolved source-policy notes. Runtime
promotion requires explicit researcher approval per item.

### 5. Promote and audit

After approval, copy only approved candidates to the matching topic folder in
`knowledge/`. Update the snapshot manifest or knowledge manifest, then run:

```sh
node scripts/verify-knowledge.ts
node scripts/audit-knowledge-freeze.ts
```

The current freeze audit hardcodes the `2026-11-01` snapshot directory. Before
promoting items from a new snapshot date, update it to read all dated snapshot
manifests and API page indexes (or a configured snapshot list) and check
`url`/`finalUrl` plus rendered API page URLs. Do not change the existing 75
items merely to make a new candidate pass.

## Current pilot

- Snapshot: `exploration/polinema-site/snapshots/2026-12-29/`
- Source plan: `exploration/polinema-site/snapshots/2026-12-29/plan.json`
- Capture script: `scripts/capture-polinema-snapshot.ts`
- Candidates: `exploration/polinema-site/candidates/2026-12-29/`
- Review packet: `exploration/polinema-site/candidates/2026-12-29/review.md`
- Existing knowledge baseline: 75 items, `retrievedAt: 2026-11-01`,
  `lastReviewed: 2026-11-18`

## Explicit non-goals

- No new routing label or taxonomy change in this protocol.
- No automatic promotion from LLM output to `knowledge/`.
- No private dashboards, login flows, personal data, or live claims.
- No pretending that an absence from knowledge means an absence from the
  website. Absences must be checked against the web snapshot and recorded as
  scope boundaries with their date.
