# Candidate Knowledge Backlog

This is a backlog, not approved runtime knowledge.

Status update 2026-11-18: most of this backlog is now implemented as runtime
knowledge. `knowledge/` holds 75 items across 10 topics and passes
`npm run audit:knowledge:freeze`. Remaining backlog items that are still absent
because no source exists in the snapshot: admission quota, entrance physical
test, SMK-specific admission rules, KIP Kuliah scheme, dormitory, BAK service
hours, and a partner list. The backlog below is kept as the original planning
record, not as the current state.

## Priority 1: prospective users and institutional basics

These areas are closest to the current chatbot purpose and likely user needs:

- institutional profile, history, vision, and location
- department and study-program overview
- department-specific descriptions
- PSDKU campuses and programs
- prospective-student admission overview
- admission destinations and official SPMB link
- scholarship overview and scholarship-system destination
- contact and service destinations

The current source review already shows that the 19-item runtime base is
missing Teknik Kimia, PSDKU, many study programs, scholarships, and current
academic guidance. The existing items have provisional broad mappings only;
they are not approval of the expanded runtime batch.

## Priority 2: current students and academic guidance

- academic calendar
- academic handbook
- MBKM guide
- study schedules and academic system destination
- diploma, applied bachelor, and applied master descriptions
- collaboration-based programs
- international and double-degree programs

These require freshness metadata and careful source wording.

## Priority 3: services and campus support

- BAK and BAUK roles
- PUSKOM and technical support
- library destination
- language, printing, archive, and general service units
- quality assurance and public service guidance
- data protection and recovery information

## Priority 4: institutional information

- research and community service
- publications and journals
- cooperation and international office
- accountability plans and reports
- campus life, student organizations, activities, and facilities

These can begin as link-first content if the first chatbot release is focused on
prospective students and general information.

## Excluded by default

- individual news articles
- opinions
- event announcements
- current selection results
- current fees, quotas, or deadlines without a refresh policy
- private data from external systems

## Recommended first runtime batch

Do not export every page at once. The first approved batch should likely be:

1. institutional overview, history, vision, and location
2. department overview and all seven department summaries
3. study-program overview with education level and PSDKU location
4. admission overview with a current SPMB destination link
5. scholarship overview with a current scholarship-system destination
6. academic calendar as a date-scoped item or link-only item
7. service directory and official contact destinations

The academic handbook, program-specific handbooks, research pages, and campus
life pages should remain in the backlog until their user value and freshness
policy are clear.

## Approval checklist

Before converting a candidate into `knowledge/*.json`, verify:

- exact source URL
- retrieval date and last review date
- language and source authority
- static or time-sensitive classification
- clear summary and scope boundary
- expected user questions
- candidate topic and routing label
- related external destination
- contradiction or stale-content review
- test questions for the chatbot
- whether a page or PDF should be link-first instead of copied
