# Polinema Site Exploration Index

Status values:

- `mapped`: found in navigation or API inventory, not fully analyzed
- `analyzed`: page content reviewed and recorded
- `candidate`: likely useful for runtime knowledge, pending taxonomy approval
- `external`: linked system outside the main site
- `dynamic`: recorded but not a timeless knowledge candidate
- `unresolved`: requires source or human review

## Main pages

| ID | Section | Page | URL | Class | Status | Notes |
|---|---|---|---|---|---|---|
| `home` | root | Beranda | https://www.polinema.ac.id/ | mixed | analyzed | Main navigation and current news/announcements |
| `profile-index` | profil | Profil | https://www.polinema.ac.id/profil/ | static | analyzed | Institutional overview |
| `departments-index` | jurusan | Jurusan | https://www.polinema.ac.id/jurusan/ | semi-static | analyzed | 7 departments, programs, PSDKU |
| `academics-index` | akademik | Akademik | https://www.polinema.ac.id/akademik/ | mixed | analyzed | Admissions, scholarships, academic areas |
| `services-index` | layanan | Layanan | https://www.polinema.ac.id/layanan/ | static | analyzed | Administrative and support units |
| `prospective-students-index` | calon-mahasiswa | Calon Mahasiswa | https://www.polinema.ac.id/akademik/calon-mahasiswa/ | semi-static | mapped | High-priority next branch |
| `student-index` | akademik | Mahasiswa | https://www.polinema.ac.id/akademik/mahasiswa/ | semi-static | mapped | Academic services |
| `research-index` | penelitian | Research | https://www.polinema.ac.id/en/penelitian/ | static/mixed | mapped | Indonesian menu is not exposed in the same location |
| `campus-life-index` | kehidupan-kampus | Campus Life | https://www.polinema.ac.id/en/kehidupan-kampus/ | mixed | mapped | English navigation branch |
| `information-systems-index` | sistem-informasi | Sistem Informasi | https://www.polinema.ac.id/sistem-informasi/ | external | mapped | Mostly linked systems |
| `accountability-index` | akuntabilitas | Akuntabilitas | https://www.polinema.ac.id/akuntabilitas/ | static/mixed | mapped | Official documents and reports |

## Focused analysis notes

| Area | Analysis file | Status |
|---|---|---|
| Admission | `pages/calon-mahasiswa/penerimaan-mahasiswa-baru.md` | analyzed |
| Scholarships | `pages/calon-mahasiswa/beasiswa.md` | analyzed |
| International programs | `pages/calon-mahasiswa/program-internasional.md` | analyzed |
| Double degree | `pages/calon-mahasiswa/program-double-degree.md` | analyzed |
| Academic calendar | `pages/akademik/kalender-akademik.md` | analyzed |
| Academic handbook | `pages/akademik/pedoman-akademik.md` | analyzed |
| Diploma, applied bachelor, applied master | `pages/akademik/program-*.md` | analyzed |
| Departments | `pages/jurusan/*.md` | analyzed |
| PSDKU | `pages/jurusan/psdku.md` | analyzed |
| Services | `pages/layanan/*.md` | selected pages analyzed |
| Campus life | `pages/kehidupan-kampus.md` | analyzed |
| Research | `pages/penelitian.md` | analyzed |
| Accountability | `pages/akuntabilitas/index.md` | analyzed |

## Profile pages

| ID | Page | URL | Class | Status |
|---|---|---|---|---|
| `profile-welcome` | Sambutan Direktur | https://www.polinema.ac.id/profil/sambutan-direktur/ | static | mapped |
| `profile-history` | Sejarah Singkat | https://www.polinema.ac.id/profil/sejarah-singkat/ | static | mapped |
| `profile-vision` | Visi dan Misi | https://www.polinema.ac.id/profil/visi-misi/ | static | mapped |
| `profile-organization` | Organisasi | https://www.polinema.ac.id/profil/organisasi/ | static | mapped |
| `profile-senate` | Senat | https://www.polinema.ac.id/profil/senat/ | static | mapped |
| `profile-education-system` | Sistem Pendidikan | https://www.polinema.ac.id/profil/sistem-pendidikan/ | static/semi-static | mapped |
| `profile-official-documents` | Dokumen Resmi | https://www.polinema.ac.id/profil/dokumen-resmi/ | mixed | mapped |
| `profile-public-service` | Pelayanan Publik | https://www.polinema.ac.id/profil/pelayanan-publik/ | semi-static | mapped |
| `profile-bureaucratic-reform` | Reformasi Birokrasi | https://www.polinema.ac.id/profil/reformasi-birokrasi/ | static/mixed | mapped |

## Department pages

| ID | Page | URL | Class | Status |
|---|---|---|---|---|
| `department-electrical` | Teknik Elektro | https://www.polinema.ac.id/jurusan/jurusan-teknik-elektro/ | semi-static | mapped |
| `department-mechanical` | Teknik Mesin | https://www.polinema.ac.id/jurusan/jurusan-teknik-mesin/ | semi-static | mapped |
| `department-civil` | Teknik Sipil | https://www.polinema.ac.id/jurusan/teknik-sipil/ | semi-static | mapped |
| `department-accounting` | Akuntansi | https://www.polinema.ac.id/jurusan/akuntansi/ | semi-static | mapped |
| `department-business` | Administrasi Niaga | https://www.polinema.ac.id/jurusan/administrasi-niaga/ | semi-static | mapped |
| `department-chemical` | Teknik Kimia | https://www.polinema.ac.id/jurusan/jurusan-teknik-kimia/ | semi-static | mapped |
| `department-information-technology` | Teknologi Informasi | https://www.polinema.ac.id/jurusan/teknologi-informasi/ | semi-static | mapped |
| `department-psdku` | PSDKU | https://www.polinema.ac.id/psdku/ | semi-static | mapped |

## Academic and prospective-student pages

| ID | Page | URL | Class | Status |
|---|---|---|---|---|
| `academic-calendar` | Kalender Akademik | https://www.polinema.ac.id/akademik/mahasiswa/kalender-akademik/ | semi-static | mapped |
| `academic-handbook` | Pedoman Akademik | https://www.polinema.ac.id/akademik/mahasiswa/pedoman-akademik/ | semi-static | mapped |
| `academic-mbkm` | Pedoman MBKM | https://www.polinema.ac.id/akademik/mahasiswa/pedoman-mbkm/ | semi-static | mapped |
| `academic-schedule` | Jadwal Perkuliahan | https://www.polinema.ac.id/akademik/mahasiswa/jadwal-perkuliahan/ | dynamic/semi-static | mapped |
| `academic-bachelor` | Program Sarjana Terapan | https://www.polinema.ac.id/akademik/mahasiswa/program-sarjana/ | semi-static | mapped |
| `academic-diploma` | Program Diploma | https://www.polinema.ac.id/akademik/mahasiswa/program-diploma/ | semi-static | mapped |
| `academic-collaboration` | Kelas Kerjasama | https://www.polinema.ac.id/akademik/mahasiswa/kelas-kerjasama/ | semi-static | mapped |
| `academic-master` | Magister Terapan | https://www.polinema.ac.id/akademik/mahasiswa/magister-terapan/ | semi-static | mapped |
| `admission-index` | Penerimaan Mahasiswa Baru | https://www.polinema.ac.id/akademik/calon-mahasiswa/penerimaan-mahasiswa-baru/ | semi-static | mapped |
| `international-program` | Kelas Internasional | https://www.polinema.ac.id/akademik/calon-mahasiswa/penerimaan-mahasiswa-internasional/ | semi-static | mapped |
| `double-degree` | Double Degree | https://www.polinema.ac.id/akademik/calon-mahasiswa/program-double-degree/ | semi-static | mapped |
| `scholarship` | Beasiswa | https://www.polinema.ac.id/akademik/calon-mahasiswa/beasiswa/ | semi-static | mapped |
| `spmb-announcement` | Pengumuman SPMB | https://www.polinema.ac.id/pengumuman-spmb/ | dynamic | mapped |

## Service pages

| ID | Page | URL | Class | Status |
|---|---|---|---|---|
| `service-bak` | BAK | https://www.polinema.ac.id/layanan/bak/ | semi-static | mapped |
| `service-bauk` | BAUK | https://www.polinema.ac.id/layanan/bauk/ | semi-static | mapped |
| `service-puskom` | PUSKOM | https://www.polinema.ac.id/layanan/puskom/ | semi-static | mapped |
| `service-p3ai` | P3AI | https://www.polinema.ac.id/layanan/p3ai/ | static/semi-static | mapped |
| `service-etu` | ETU | https://www.polinema.ac.id/layanan/etu/ | static/semi-static | mapped |
| `service-quality` | P2MPP/KJM | https://www.polinema.ac.id/layanan/kantor-jaminan-mutu/ | static/semi-static | mapped |
| `service-international` | Kantor Urusan Internasional | https://www.polinema.ac.id/layanan/kantor-urusan-internasional/ | static/semi-static | mapped |
| `service-spi` | SPI | https://www.polinema.ac.id/layanan/spi/ | static/semi-static | mapped |
| `service-ppks` | PPKS/PPKPT | https://www.polinema.ac.id/layanan/ppks-polinema/ | semi-static | mapped |
| `service-business` | Pengelola Usaha | https://www.polinema.ac.id/layanan/pengelola-usaha/ | static/semi-static | mapped |
| `service-data-protection` | Perlindungan Data | https://www.polinema.ac.id/layanan/perlindungan-data/ | static/semi-static | mapped |
| `service-upt` | Unit Pelaksana Teknis | https://www.polinema.ac.id/layanan/unit-pelaksana-teknis/ | static/semi-static | mapped |

## External systems

| ID | System | URL | Status | Notes |
|---|---|---|---|---|
| `external-spmb` | SPMB | https://spmb.polinema.ac.id | analyzed | [notes](external-systems/spmb.md) |
| `external-scholarship` | Scholarship system | http://beasiswa.polinema.ac.id | analyzed | [notes](external-systems/scholarship.md) |
| `external-webmail` | Webmail | http://mail.polinema.ac.id | external | |

| `external-elearning` | E-Learning | https://www.polinema.ac.id/e-learning/ | external/service |
| `external-library` | Library | http://library.polinema.ac.id/ | external |
| `external-ppid` | PPID | http://ppid.polinema.ac.id | external |

| `external-lapor` | LAPOR! | https://www.lapor.go.id | external |
| `external-academic` | Sistem Informasi Akademik | http://siap.polinema.ac.id/polinema/laporan/laporan | external |
| `external-alumni` | Sistem Informasi Alumni | http://alumni.polinema.ac.id/ | external |
| `external-skkm` | Sistem SKKM | http://skkm.polinema.ac.id/ | external |
| `external-pddikti` | WS FEEDER PDDikti | http://wsfeeder.polinema.ac.id/ | external |
| `external-researcher` | Profil Peneliti | http://profilpeneliti.polinema.ac.id/ | external |

## Dynamic content branches

| ID | Branch | URL | Default handling |
|---|---|---|---|
| `dynamic-news` | Berita | https://www.polinema.ac.id/berita/ | Do not copy into timeless knowledge |
| `dynamic-opinion` | Opini | https://www.polinema.ac.id/berita/category/opini/ | Do not copy by default |
| `dynamic-announcements` | Pengumuman | https://www.polinema.ac.id/pengumuman | Link and freshness warning |
| `dynamic-events` | Events | https://www.polinema.ac.id/events/ | Link or separate refresh strategy |
