# Candidate Knowledge Topics

These are candidates discovered from the website. They are not final Laya
labels and must not be added to runtime routing automatically.

| Candidate topic | Website evidence | Likely user questions | Initial role |
|---|---|---|---|
| `profil-institusi` | Profile pages | identity, history, vision, organization | strong knowledge candidate |
| `jurusan-dan-program-studi` | Departments and program pages | available departments, study programs, levels | strong candidate |
| `pendaftaran` | Prospective student and SPMB pages | routes, requirements, process, destination links | strong but time-sensitive |
| `beasiswa` | Scholarship page and academic menu | available scholarships, eligibility, process | candidate, semi-static |
| `akademik` | Student services, calendar, handbook, schedules | academic calendar, handbook, MBKM, schedules | candidate, mixed freshness |
| `program-internasional` | International and double-degree pages | international study options | candidate |
| `psdku` | PSDKU page | campuses and study programs outside main campus | candidate |
| `layanan-administrasi` | BAK, BAUK, public service pages | where to handle administrative needs | candidate |
| `layanan-teknologi` | PUSKOM and data protection pages | IT support and digital service guidance | candidate |
| `kehidupan-kampus` | Student life, activities, facilities | student activities and campus facilities | candidate |
| `penelitian-dan-pengabdian` | Research and community service pages | institutional research and publications | candidate or link-only |
| `kerja-sama` | JPC, cooperation, international office | collaboration and partnership services | candidate or link-only |
| `akuntabilitas` | official plans and reports | official documents and accountability | link-first candidate |
| `kontak-dan-direktori` | footer and service pages | contact, unit destination, social links | strong candidate |
| `sistem-eksternal` | SPMB, academic system, library, alumni, PPID | where to access a service | guidance/link layer |

## Topic versus label

A topic can be represented by multiple knowledge items. A topic should become
a routing label only when it represents a useful, distinguishable user intent
and has enough examples for evaluation.

The final label set must be versioned before any training experiment. Adding a
new website topic does not automatically require adding a new Laya label.
