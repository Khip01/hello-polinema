# Polinema Website Exploration

This folder is the research notebook for exploring the official Polinema
website before expanding the chatbot knowledge base.

## Purpose

The exploration layer keeps source observations, page analysis, taxonomy
candidates, and unresolved issues separate from the approved runtime
knowledge in `../../knowledge/`. The broad routing design is now approved as
`taxonomy-v1`, but the first runtime knowledge batch is not yet approved. The
runtime also has a separate taxonomy-v1 evaluator; its output must not be
mixed with the historical five-label result.

Do not copy every page into runtime knowledge automatically. A page becomes
runtime knowledge only after its scope, freshness, usefulness, source, and
routing implications have been reviewed.

## Source

- Primary site: https://www.polinema.ac.id/
- Exploration started: 2026-11-01
- Retrieval method: read-only HTTP requests and the public WordPress REST API,
  captured with the deterministic script `scripts/capture-polinema-snapshot.ts`
  from an explicit source plan
- Current site API: `https://www.polinema.ac.id/wp-json/`

The website disallows automated crawling in `robots.txt` with `Disallow: /`.
This exploration therefore uses a conservative, documented, read-only approach
rather than an unrestricted crawler. Rate limits, page scope, and retrieval
time must be recorded in `crawl-manifest.json`.

## How to resume after compaction

Read these files in order:

1. `README.md`
2. `STATUS.md`
3. `INDEX.md`
4. `taxonomy/unresolved-taxonomy.md`
5. `analysis/candidate-knowledge.md`
6. The page files linked from `INDEX.md`

Then continue from the `Next actions` section in `STATUS.md`. Do not assume
that a website navigation item is already approved as a Laya label.

## Folder map

| Path | Purpose |
|---|---|
| `STATUS.md` | Current position, completed work, and next actions |
| `INDEX.md` | Page inventory and analysis status |
| `crawl-manifest.json` | Retrieval metadata and reproducibility records |
| `exploration-log.md` | Chronological exploration decisions and observations |
| `scope-and-policy.md` | Inclusion, freshness, and safety policy |
| `taxonomy/` | Candidate topics and candidate routing labels |
| `pages/` | One analysis file per important website page |
| `external-systems/` | Linked systems outside the main website |
| `analysis/` | Cross-page conclusions, gaps, contradictions, and candidates |
| `snapshots/` | Dated source extracts, separate from interpretation |

## Important separation

- `snapshots/` records what the website exposed at a point in time.
- `pages/` records the agent's analysis of one page.
- `analysis/` records conclusions across multiple pages.
- `../../knowledge/` contains only approved chatbot knowledge.

## Current discovery summary

The official navigation currently exposes Profile, Departments, Academics,
Information Systems, Services, Accountability, and news/opinion areas. It also
links to external systems such as SPMB, Webmail, Library, PPID, academic
information systems, alumni, SKKM, PDDikti, and researcher profiles.

The first pass now includes 53 selected WordPress page snapshots and landing
notes for the SPMB and scholarship systems. These are source records, not
approved runtime knowledge. The next pass focuses on current PDFs, admission
and scholarship freshness, and taxonomy reconciliation.

The WordPress REST API is publicly reachable and reports at least 113 pages,
1,646 posts, 12 categories, and 8,343 media items at the first retrieval.
These counts are observations from 2026-11-01, not permanent facts.

The site contains stale and time-sensitive material side by side. News,
announcements, admission schedules, and current programs must not be treated
like timeless institutional facts without a freshness policy.

## Knowledge-collection pipeline

- Method: `method/knowledge-collection.md`
- Central catalog: `source-catalog.json`
- Capture script: `scripts/capture-polinema-snapshot.ts`
- Snapshot: timestamped directories under `snapshots/`
- Candidates (pending review): `candidates/2026-12-29/`
- Review packet: `candidates/2026-12-29/review.md`
- Activity inventory: `analysis/activity-inventory.md`
- Legacy snapshots: `snapshots/2026-11-01/`, `snapshots/2026-12-29/`
