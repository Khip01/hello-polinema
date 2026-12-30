# Website Section to Candidate Topic Map

This map separates website navigation, detailed knowledge topics, and the
approved broad routing labels in `taxonomy-v1`.

| Website section | Candidate knowledge topics | Default freshness | Initial handling |
|---|---|---|---|
| Profil | institutional profile, contacts | static | `profil-institusi`, `layanan-kampus` |
| Jurusan | departments, study programs, PSDKU | semi-static | `program-studi` |
| Akademik/Mahasiswa | academic calendar, handbook, MBKM, schedules, programs | semi-static/dynamic | `akademik` |
| Akademik/Calon Mahasiswa | admission, international, double degree, scholarships | semi-static | `calon-mahasiswa` |
| Pengumuman SPMB | current admission announcements | dynamic | `calon-mahasiswa`, link-first |
| Sistem Informasi | external systems and destinations | external | `layanan-kampus`, guidance only |
| Layanan | administrative, technical, student, quality services | static/semi-static | `layanan-kampus` |
| Penelitian | research, community service, publications | mixed | `informasi-institusi`, likely link-first |
| Campus Life | events, student life, activities, facilities | mixed/dynamic | `kehidupan-kampus` |
| Akuntabilitas | plans, reports, official accountability documents | mixed | `informasi-institusi`, document-first |
| Berita/Opini | news and opinions | dynamic | excluded from timeless knowledge by default |

## Known naming differences

The Indonesian navigation exposes `Sistem Informasi`, while the English
navigation exposes a `Research` branch. The source site may have translation
coverage differences. This must be recorded rather than silently normalized.

The website currently lists 7 departments and 46 study programs in the
Departments overview, while individual footer links and page content may use
older or differently grouped names. This is an unresolved source audit item.
