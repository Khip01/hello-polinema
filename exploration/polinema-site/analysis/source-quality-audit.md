# Source Quality Audit

## Strong candidates for factual knowledge

- Profile and institutional overview pages.
- Department pages with current program descriptions.
- Current academic regulation page, subject to document review.
- Current academic calendar page, if the linked calendar is retained with its
  year and source date.
- Service pages that clearly state a unit's role and destination.

## Link-first candidates

- Admission information with changing routes and requirements.
- Scholarship information with changing quotas and eligibility.
- International and double-degree offerings last modified in 2022.
- Academic schedules and external academic systems.
- Current announcements and event pages.
- Research, publication, and accountability pages when the user needs a
  document or current listing rather than a stable explanation.

## Observed source issues

- Several pages expose old content while the page itself remains published.
- Some pages are mostly download links, not explanatory content.
- Some footer program links point to `#` placeholders.
- Some page text contains typos, duplicated words, or stale terminology.
- Department pages mix current program descriptions with older wording.
- The admission page uses current-looking SNBP/SNBT wording but was modified in
  2023, so it still needs comparison with the current SPMB source.
- The academic page contains older SNMPTN/SNMPN/SBMPTN/SBMPN terminology.
- The English and Indonesian navigation trees are not identical.

## Extraction warning

The REST API exposes rendered HTML, linked PDF files, images, and external
URLs. A page-level text extraction is not necessarily the complete source. PDF
and image content require separate inspection before being treated as facts.

## Rule for runtime export

Do not convert a page into final knowledge merely because it has a successful
HTTP status. Require source relevance, readable content, current-enough
information, clear scope, and a review policy.
