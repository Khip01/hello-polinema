# Exploration Status

## Current run

- Exploration date: 2026-11-01
- Source: https://www.polinema.ac.id/
- Mode: read-only
- Runtime knowledge changed: no
- Laya labels changed: no
- Dataset or training changed: no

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

- Turning the 53-page source snapshot into focused page analyses.
- Reconciling program names, education levels, PSDKU locations, and source dates.
- Comparing current SPMB and scholarship destinations with old main-site prose.

## Next actions

1. Analyze the highest-value pages first: admission, scholarship, calendar,
   handbook, departments, programs, and PSDKU.
2. Inspect linked PDF and image documents selectively, recording their URLs and
   dates rather than copying every document into runtime knowledge.
3. Produce a candidate knowledge list with priority, freshness, and proposed
   answer behavior.
4. Produce a candidate label list and compare broad versus fine-grained
   routing.
5. Review contradictions and stale terminology with the user.
6. Only after taxonomy approval, change runtime `knowledge/*.json`.
7. Design the web data-entry schema from the approved knowledge model.

## Open decisions

- Which website sections should become chatbot knowledge?
- Which sections are static enough for local JSON?
- Which semi-static pages require `last_reviewed` and a review interval?
- Should admission and scholarship be separate candidate topics?
- Should research, services, accountability, and campus life be included in
  the first chatbot release or only linked?
- Which external systems are only destinations rather than knowledge sources?
- What taxonomy snapshot should be used for any future Laya experiment?
