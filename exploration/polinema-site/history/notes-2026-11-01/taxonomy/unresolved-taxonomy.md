# Taxonomy Decisions and Remaining Questions

## Resolved on 2026-11-01

1. Admission, scholarships, international programs, and double degree use the
   broad routing label `calon-mahasiswa` for v1.
2. Academic calendar, academic handbook, MBKM, schedules, and academic
   programs use `akademik` for v1.
3. PSDKU remains detailed knowledge under `program-studi`, not a separate v1
   routing label.
4. Administrative, technical, contact, and external destinations use
   `layanan-kampus` for v1.
5. Research, community service, publications, cooperation, and accountability
   use `informasi-institusi`; they can remain link-first in the first release.
6. News and announcements remain dynamic and link-first by default.
7. External systems are described as destinations, not as live data sources.
8. Conflicting counts, names, or outdated details are preserved in exploration
   notes and are not silently promoted into runtime knowledge.
9. The chatbot chooses one broad area with `choice`; related knowledge items
   may belong to multiple broad areas through `routingTopics`.
10. The approved broad routing snapshot is `taxonomy-v1`.

## Still open

- Which v1 knowledge items are approved for the first runtime export?
- Which current PDF documents need OCR or manual transcription?
- Should the first release include student-life and institutional-information
  topics, or keep them link-first?
- What exact taxonomy snapshot will be frozen for a future training experiment?

## Decision rule

Review source content, expected user questions, freshness, destination, and
evaluation cost. A website section is not automatically a routing label.
