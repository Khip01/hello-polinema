# Freshness Audit

This audit compares WordPress page modification dates from the 2026-11-01
snapshot with the likely chatbot use of each page.

## Recently maintained pages

These pages were modified in 2026 and deserve review because they may contain
current institutional or academic information:

- `kalender-akademik`: 2026-10-07
- `pedoman-akademik`: 2026-10-20
- `organisasi`: 2026-09-14
- `senat`: 2026-05-18
- `teknik-elektro`: 2026-07-07
- `teknik-mesin`: 2026-07-16
- `teknik-sipil`: 2026-04-23
- `teknologi-informasi`: 2026-05-25
- `kantor-jaminan-mutu`: 2026-07-03
- `perlindungan-data`: 2026-07-03
- `reformasi-birokrasi`: 2026-03-02
- `pelayanan-publik`: 2026-02-27

Recent modification does not automatically mean the content is current or
complete. It is a prioritization signal.

## Old pages requiring caution

Several pages that answer likely user questions have old modification dates:

- `jadwal-perkuliahan`: 2013-11-11
- `sistem-pendidikan`: 2018-12-06
- `penerimaan-mahasiswa-internasional`: 2022-03-21
- `program-double-degree`: 2022-03-21
- `beasiswa`: 2022-03-17
- `program-diploma`: 2022-03-18
- `program-sarjana`: 2022-03-21
- `magister-terapan`: 2022-03-18
- many service-unit pages from 2014-2021

Do not present old operational details as current without a current source or
explicit date qualification.

## High-priority freshness-sensitive sources

- Current calendar: includes 2026-2027 image and PDF links.
- Academic handbook: links to a 2026 academic regulation PDF and other
  program-specific documents.
- Admission page: last modified 2023, so its current routes must be compared
  with SPMB and current announcements.
- Scholarship page: last modified 2022 and links to a separate scholarship
  system.

## Recommended metadata for future runtime items

```json
{
  "source": "https://www.polinema.ac.id/...",
  "retrievedAt": "2026-11-01",
  "lastReviewed": "2026-11-01",
  "reviewInterval": "semesterly",
  "freshness": "semi-static",
  "currentInfoWarning": true
}
```

The runtime schema now accepts these optional fields. The first expanded batch
should use them for admission, scholarships, academic documents, contacts, and
other information that can change.
