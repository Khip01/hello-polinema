# Exploration Status

## Current run

- Exploration date: 2026-11-01
- Source: https://www.polinema.ac.id/
- Mode: read-only
- Runtime knowledge changed: provisional routing metadata only; expanded batch not approved
- Laya labels changed: no
- Dataset or training changed: no
- Broad routing taxonomy: approved as `taxonomy-v1` on 2026-11-01
- First runtime knowledge batch: not approved yet

## Completed

- Confirmed the main navigation and major site sections.
- Confirmed the public WordPress REST API and its available namespaces.
- Retrieved the API root and post type information.
- Retrieved the first page of WordPress pages and posts for inventory work.
- Retrieved both pages of the WordPress page index (113 page records) and the
  category index into the dated snapshot.
- Stored extracted text snapshots for the home, Profile, Departments,
  Academics, and Services pages.
- Confirmed `robots.txt` disallows automated crawling with `Disallow: /`.
- Analyzed the main Profile, Departments, Academics, and Services pages at a
  first-pass level through the rendered site content.
- Retrieved and stored 53 selected high-value WordPress pages, including
  departments, programs, admission, scholarships, academic guidance, services,
  campus life, research, and accountability pages.
- Added freshness and source-quality audits based on page modification dates,
  download links, placeholder links, and stale terminology.
- Added focused analysis notes for admission, scholarship, academic programs,
  all seven departments, PSDKU, selected services, campus life, research, and
  accountability.
- Identified static, semi-static, dynamic, and external-system candidates.
- Recorded an initial taxonomy map without treating site sections as final
  Laya labels.

## Initial inventory observations

- WordPress API page count: 113 at retrieval time.
- WordPress API post count: 1,646 at retrieval time.
- WordPress API category count: 12 at retrieval time.
- WordPress API media count: 8,343 at retrieval time.
- These counts are dated observations and must not be presented as permanent.

## Currently processing

- Approving the first runtime knowledge batch from the candidate backlog.
- Reconciling program names, education levels, PSDKU locations, and source dates.
- Comparing current SPMB and scholarship destinations with old main-site prose.
- Preparing a taxonomy-v1 routing evaluation before any training dataset.

## Next actions

1. Approve the first runtime knowledge batch from the candidate backlog.
2. Map each approved item to its detailed `topic` and one or more v1
   `routingTopics`.
3. Inspect linked PDF and image documents selectively, recording their URLs and
   dates rather than copying every document into runtime knowledge.
4. Resolve contradictions and stale terminology for approved items.
5. Update runtime `knowledge/*.json` only after the batch is approved.
6. Design the web data-entry schema from the approved knowledge model.
7. Create evaluation questions for the new taxonomy before any training.

## Open decisions

- Which v1 knowledge items are approved for the first runtime batch?
- Which semi-static pages require `lastReviewed` and a review interval?
- Which current PDF documents need OCR or manual transcription?
- Should research, services, accountability, and campus life be factual items or
  link-first guidance?
- Which external systems are only destinations rather than knowledge sources?
- What date and commit will freeze taxonomy-v1 for a future Laya experiment?
