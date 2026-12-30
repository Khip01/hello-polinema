# Exploration Log

## 2026-11-01: initial site mapping

### Sources checked

- `https://www.polinema.ac.id/`
- `https://www.polinema.ac.id/profil/`
- `https://www.polinema.ac.id/jurusan/`
- `https://www.polinema.ac.id/akademik/`
- `https://www.polinema.ac.id/layanan/`
- `https://www.polinema.ac.id/en/`
- `https://www.polinema.ac.id/robots.txt`
- `https://www.polinema.ac.id/wp-json/`
- `https://www.polinema.ac.id/wp-json/wp/v2/types`
- `https://www.polinema.ac.id/wp-json/wp/v2/pages?per_page=100`
- `https://www.polinema.ac.id/wp-json/wp/v2/posts?per_page=100`

### Observations

- Main navigation exposes Profile, Departments, Academics, Information
  Systems, Services, Accountability, Opini, and news areas.
- The English site exposes some branches that are not mirrored exactly in the
  Indonesian navigation, including Research and Campus Life.
- The Departments page states 7 departments and 46 study programs.
- The Academics page includes older admission terminology and scholarship
  names, so these facts need freshness review.
- The Services page identifies BAAK/BAUK, PUSKOM, ETU, international office,
  and quality assurance functions.
- The site links to many external systems. These should be treated as
  destinations unless their public landing pages provide stable descriptions.
- WordPress REST API is reachable and exposes `wp/v2`, but unrestricted
  crawling is not appropriate because `robots.txt` disallows crawling.
- API inventory at retrieval: 113 pages, 1,646 posts, 12 categories, 8,343
  media items.

### Decisions made

- Do not change runtime knowledge in the initial mapping pass.
- Do not lock final Laya labels from the website menu.
- Separate source snapshots, page analysis, taxonomy candidates, and runtime
  knowledge.
- Treat news, announcements, dates, fees, quotas, and current schedules as
  freshness-sensitive.

### Second pass completed

Retrieved 53 selected WordPress pages through the public `wp/v2/pages` API and
stored raw rendered-content extracts under
`exploration/polinema-site/history/snapshots/2026-11-01/selected-pages/`. The selected set covers:

- profile and governance
- all department pages and PSDKU
- admission, international, double-degree, and scholarship pages
- academic program and guidance pages
- services and external destinations
- campus life, facilities, student activities
- research, publications, community service, JPC, and cooperation
- accountability and data-protection pages

The full API payload is retained in `wordpress-selected-pages.json`, with a
compact index in `wordpress-selected-pages-index.json`.

### Findings from the second pass

- The current site has substantially more program information than the 19
  runtime knowledge files.
- The Department overview reports 7 departments and 46 programs, but program
  pages and footer lists need reconciliation before counts are used.
- Admission and scholarship pages are useful but freshness-sensitive.
- Academic handbook and calendar pages link to current-looking 2026 documents;
  these should be analyzed separately from old page prose.
- Several pages are link-only, nearly empty, or contain old content.
- Department pages provide valuable program-level descriptions and contact
  details, but include inconsistent spelling and older wording.

### Next exploration pass

- Inspect current PDF and image documents linked by the academic calendar,
  handbook, and official-document pages.
- Retrieve current SPMB and scholarship landing pages conservatively.
- Create one analysis file for each high-priority department and admission
  source.
- Reconcile program names, levels, PSDKU locations, and freshness before
  proposing final taxonomy labels.
- Do not modify runtime `knowledge/*.json` yet.

### Official document pass

Downloaded three linked official documents for source inspection:

- 2026/2027 academic calendar PDF
- 2026 academic regulation PDF
- public service guideline PDF

The documents are image/scanned PDFs with little or no extractable text. The
calendar was visually inspected and is clearly date-scoped to academic year
2026/2027. The other documents remain source snapshots pending visual/OCR
review. Do not feed their unverified content into runtime knowledge.

### Routing taxonomy approval

On 2026-11-01, the broad routing strategy was approved as `taxonomy-v1`:

- `profil-institusi`
- `program-studi`
- `calon-mahasiswa`
- `akademik`
- `layanan-kampus`
- `kehidupan-kampus`
- `informasi-institusi`
- `luar-topik`

The website retains more detailed knowledge topics. Runtime items will map
those detail topics to one or more `routingTopics`. The current 19 runtime
items were mapped provisionally to preserve compatibility while the expanded
knowledge batch remains pending approval.
