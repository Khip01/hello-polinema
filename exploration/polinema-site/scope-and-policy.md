# Exploration Scope and Policy

## Goal

Map the official Polinema website and identify reliable, useful material for
an information chatbot. This is an exploration record, not a general web
crawler and not a final knowledge export.

## Source priority

1. Official Indonesian Polinema pages on `www.polinema.ac.id`.
2. Official English pages only as a comparison or translation aid.
3. Official linked subdomains and services, recorded as external destinations.
4. Other sources are not included unless explicitly approved.

## Content classes

### Static

Information expected to change rarely:

- institutional identity
- history
- vision and mission
- organization and senate
- department descriptions
- service-unit descriptions
- stable contact and location information

Candidate for runtime knowledge after review.

### Semi-static

Information that can change by semester, academic year, or policy cycle:

- academic calendar
- academic handbook
- study programs
- admission routes
- scholarships
- MBKM guidance
- service procedures

Candidate for runtime knowledge only with `source`, `last_reviewed`, and a
review interval. Answers should direct users to the official source for the
latest version.

### Dynamic

Information that changes frequently or is tied to a particular event:

- news
- announcements
- event schedules
- selection results
- current registration windows
- current fees, quotas, or deadlines

Do not copy into timeless local JSON by default. Record the page and direct
users to the official page, unless a separately approved refresh strategy
exists.

### External system

A linked application or subdomain whose data is not part of the main static
website:

- SPMB
- academic information system
- library
- webmail
- alumni system
- PDDikti or researcher services
- PPID and LAPOR!

Record its purpose, audience, URL, public accessibility, and a safe guidance
message. Do not scrape private dashboards or claim live data that was not
verified.

## Source handling

- Record the exact URL and retrieval date for every observation.
- Preserve source wording in snapshots when practical.
- Keep analysis and interpretation outside the raw snapshot.
- Record contradictions instead of silently choosing one value.
- Record broken, placeholder, redirected, or external links.
- Mark stale-looking content for human review.
- Do not infer facts merely from a page title or navigation label.

## Chatbot safety

- The chatbot must not claim that it submitted a form.
- It may explain a general process and link to the official destination.
- It must not expose private information from external systems.
- It must not treat news or old admission pages as current without a date.
- Every approved knowledge item needs a source and a clear scope boundary.
- A `summary` is strongly recommended for follow-up grounding.

## Taxonomy policy

Website navigation, knowledge topics, and Laya routing labels are different
layers. A navigation section is not automatically a model label.

Candidate labels must be evaluated for:

- distinct user intent
- enough source material
- useful answer behavior
- manageable number of classes
- representative evaluation examples
- versionability for future training

Do not change runtime labels during exploration.
