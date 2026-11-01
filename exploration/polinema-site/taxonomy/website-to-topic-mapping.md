# Website Section to Candidate Topic Map

This map separates website navigation from chatbot knowledge design.

| Website section | Candidate knowledge topics | Default freshness | Initial handling |
|---|---|---|---|
| Profil | institutional profile, contacts | static | analyze and candidate for knowledge |
| Jurusan | departments, study programs, PSDKU | semi-static | analyze carefully, track counts and links |
| Akademik/Mahasiswa | academic calendar, handbook, MBKM, schedules, programs | semi-static/dynamic | link-first with review metadata |
| Akademik/Calon Mahasiswa | admission, international, double degree, scholarships | semi-static | high priority, source and date required |
| Pengumuman SPMB | current admission announcements | dynamic | link and freshness warning |
| Sistem Informasi | external systems and destinations | external | guidance, do not claim live data |
| Layanan | administrative, technical, student, quality services | static/semi-static | candidate knowledge or directory |
| Penelitian | research, community service, publications | mixed | likely link-first for first release |
| Campus Life | events, student life, activities, facilities | mixed/dynamic | scope decision required |
| Akuntabilitas | plans, reports, official accountability documents | mixed | document directory or link-first |
| Berita/Opini | news and opinions | dynamic | excluded from timeless knowledge by default |

## Known naming differences

The Indonesian navigation exposes `Sistem Informasi`, while the English
navigation exposes a `Research` branch. The source site may have translation
coverage differences. This must be recorded rather than silently normalized.

The website currently lists 7 departments and 46 study programs in the
Departments overview, while individual footer links and page content may use
older or differently grouped names. This is an unresolved source audit item.
