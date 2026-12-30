# Activity Inventory

Status: preliminary full-site inventory for knowledge planning. Date: 2026-12-29. This is an inventory, not runtime knowledge and not a claim that the live website has stopped changing.

## Evidence base

- WordPress page index 2026-11-01: `exploration/polinema-site/history/snapshots/2026-11-01/wordpress-pages-index.json` (113 pages).
- Selected page snapshot 2026-11-01: `exploration/polinema-site/history/snapshots/2026-11-01/wordpress-selected-pages-index.json` (53 pages).
- Extracted root pages 2026-11-01: `exploration/polinema-site/history/snapshots/2026-11-01/extracted-pages/` (home, profile, departments, academics, services indexes).
- Focused snapshot 2026-12-29: `exploration/polinema-site/history/snapshots/2026-12-29/manifest.json` (9 raw HTML sources plus 2 WordPress REST API page payloads).
- Full page payload 2026-12-29: `exploration/polinema-site/history/snapshots/2026-12-29/raw/wordpress-pages-1.json`, `wordpress-pages-2.json`, and `wordpress-pages-index.json` (113 page records, 103 with rendered content).
- External-system notes: `external-systems/README.md`, `external-systems/spmb.md`, `external-systems/scholarship.md`.
- Runtime knowledge baseline: `knowledge/` (75 items).
- Pilot candidates: `exploration/polinema-site/candidates/2026-12-29/` (7 items).
- Auth/login observations 2026-12-29: read-only GET of public landing/login URLs only; no account, login, form submission, or private data access.

Page section counts (all 113 records, including legacy/demo): Akademik 15, Akuntabilitas 10, Jurusan 9, Jurusan (arsip) 7, Kehidupan Kampus 5, Kerjasama 5, Layanan 19, Legacy/Demo 9, Penelitian 10, Profil 10, Sistem Informasi 10, Umum/Lainnya 4.

## Site page inventory

`Snapshot` lists stored sources: `selected-11-01` and `extracted-11-01` mark the earlier page extracts; `raw-12-29` marks focused raw HTML; `api-12-29` marks a page present with non-empty `content.rendered` in the 2026-12-29 WordPress REST API payload. `no` means there is no stored rendered content for that record. Direct knowledge/candidate columns show exact `source` URL matches, not semantic coverage.

| ID | Halaman | URL | Bagian | Kelas | Snapshot | Direct knowledge | Candidate |
|---:|---|---|---|---|---|---|---|
| 2 | Sample Page | https://www.polinema.ac.id/ | Legacy/Demo | demo/legacy | extracted-11-01; api-12-29 | - | - |
| 8 | Profil | https://www.polinema.ac.id/profil/ | Profil | active | extracted-11-01; api-12-29 | - | - |
| 9 | Jurusan | https://www.polinema.ac.id/jurusan/ | Jurusan | active | extracted-11-01; api-12-29 | - | - |
| 10 | Akademik | https://www.polinema.ac.id/akademik/ | Akademik | active | extracted-11-01; api-12-29 | - | - |
| 11 | Penelitian | https://www.polinema.ac.id/penelitian/ | Penelitian | active | selected-11-01; api-12-29 | institusi-penelitian | - |
| 148 | Sejarah Singkat | https://www.polinema.ac.id/profil/sejarah-singkat/ | Profil | active | selected-11-01; api-12-29 | profil-sejarah-rinci, profil-sejarah | - |
| 156 | Visi & Misi | https://www.polinema.ac.id/profil/visi-misi/ | Profil | active | selected-11-01; api-12-29 | profil-visi-misi | - |
| 159 | Sambutan Direktur | https://www.polinema.ac.id/profil/sambutan-direktur/ | Profil | active | selected-11-01; api-12-29 | jurusan-daftar, profil-gambaran-umum, profil-pimpinan | - |
| 169 | Dokumentasi | https://www.polinema.ac.id/dokumentasi/ | Legacy/Demo | demo/legacy | no | - | - |
| 170 | Tipografi | https://www.polinema.ac.id/dokumentasi/tipografi/ | Legacy/Demo | demo/legacy | api-12-29 | - | - |
| 176 | Shortcodes | https://www.polinema.ac.id/dokumentasi/shortcodes/ | Legacy/Demo | demo/legacy | api-12-29 | - | - |
| 199 | Template Standar | https://www.polinema.ac.id/dokumentasi/standar/ | Legacy/Demo | demo/legacy | api-12-29 | - | - |
| 204 | Sidebar Kiri | https://www.polinema.ac.id/dokumentasi/sidebar-kiri/ | Legacy/Demo | demo/legacy | api-12-29 | - | - |
| 209 | Fullwidth | https://www.polinema.ac.id/dokumentasi/fullwidth/ | Legacy/Demo | demo/legacy | api-12-29 | - | - |
| 221 | Forms | https://www.polinema.ac.id/dokumentasi/forms/ | Legacy/Demo | demo/legacy | api-12-29 | - | - |
| 234 | Gallery | https://www.polinema.ac.id/dokumentasi/gallery/ | Legacy/Demo | demo/legacy | no | - | - |
| 271 | Kehidupan Kampus | https://www.polinema.ac.id/kehidupan-kampus/ | Kehidupan Kampus | active | selected-11-01; api-12-29 | - | - |
| 272 | Kerjasama | https://www.polinema.ac.id/kerjasama/ | Kerjasama | active | selected-11-01; api-12-29 | institusi-kerjasama | - |
| 274 | Layanan | https://www.polinema.ac.id/layanan/ | Layanan | active | extracted-11-01; api-12-29 | - | - |
| 285 | Teknik Elektro | https://www.polinema.ac.id/jurusan/jurusan-teknik-elektro/ | Jurusan | active | selected-11-01; api-12-29 | jurusan-teknik-elektro | - |
| 287 | Teknik Mesin | https://www.polinema.ac.id/jurusan/jurusan-teknik-mesin/ | Jurusan | active | selected-11-01; api-12-29 | jurusan-teknik-mesin | - |
| 288 | Teknik Kimia | https://www.polinema.ac.id/jurusan/jurusan-teknik-kimia/ | Jurusan | active | selected-11-01; api-12-29 | jurusan-teknik-kimia, program-studi-akreditasi-teknik-kimia | - |
| 355 | Sistem Pendidikan | https://www.polinema.ac.id/profil/sistem-pendidikan/ | Profil | active | selected-11-01; api-12-29 | akademik-sistem-pendidikan | - |
| 364 | Rencana Strategis | https://www.polinema.ac.id/akuntabilitas/rencana-strategis/ | Akuntabilitas | active | api-12-29 | institusi-rencana-strategis | - |
| 371 | Akuntansi | https://www.polinema.ac.id/jurusan/akuntansi/ | Jurusan | active | selected-11-01; api-12-29 | jurusan-akuntansi | - |
| 373 | Teknik Sipil | https://www.polinema.ac.id/jurusan/teknik-sipil/ | Jurusan | active | selected-11-01; api-12-29 | jurusan-teknik-sipil | - |
| 376 | Administrasi Niaga | https://www.polinema.ac.id/jurusan/administrasi-niaga/ | Jurusan | active | selected-11-01; api-12-29 | jurusan-administrasi-niaga | - |
| 422 | Program Sarjana Terapan | https://www.polinema.ac.id/akademik/mahasiswa/program-sarjana/ | Akademik | active | selected-11-01; api-12-29 | program-studi-sarjana-terapan | - |
| 425 | Program Diploma | https://www.polinema.ac.id/akademik/mahasiswa/program-diploma/ | Akademik | active | selected-11-01; api-12-29 | program-studi-diploma-tiga | - |
| 428 | Kelas Kerjasama | https://www.polinema.ac.id/akademik/mahasiswa/kelas-kerjasama/ | Akademik | active | selected-11-01; raw-12-29; api-12-29 | akademik-kelas-kerjasama | - |
| 435 | Kalender Akademik | https://www.polinema.ac.id/akademik/mahasiswa/kalender-akademik/ | Akademik | active | selected-11-01; api-12-29 | akademik-kalender-2026-2027, profil-kementerian-pembina | - |
| 549 | Mahasiswa | https://www.polinema.ac.id/akademik/mahasiswa/ | Akademik | active | selected-11-01; api-12-29 | - | - |
| 604 | Calon Mahasiswa | https://www.polinema.ac.id/akademik/calon-mahasiswa/ | Akademik | active | raw-12-29; api-12-29 | - | - |
| 606 | Penerimaan Mahasiswa Baru | https://www.polinema.ac.id/akademik/calon-mahasiswa/penerimaan-mahasiswa-baru/ | Akademik | active | selected-11-01; raw-12-29; api-12-29 | pendaftaran-biaya, pendaftaran-jadwal, pendaftaran-jalur, pendaftaran-syarat, pendaftaran-tautan-resmi | layanan-web-jalur-kuliah-pekerja |
| 611 | Program Kelas Internasional | https://www.polinema.ac.id/akademik/calon-mahasiswa/penerimaan-mahasiswa-internasional/ | Akademik | active | selected-11-01; api-12-29 | pendaftaran-kelas-internasional | - |
| 614 | Kehidupan Mahasiswa | https://www.polinema.ac.id/kehidupan-kampus/kehidupan-mahasiswa/ | Kehidupan Kampus | active | selected-11-01; api-12-29 | kehidupan-fasilitas-olahraga, kehidupan-keamanan, kehidupan-kesehatan | - |
| 618 | Fasilitas | https://www.polinema.ac.id/kehidupan-kampus/fasilitas/ | Kehidupan Kampus | active | selected-11-01; api-12-29 | kehidupan-fasilitas, kehidupan-perpustakaan | - |
| 621 | Unit Kegiatan Mahasiswa | https://www.polinema.ac.id/kehidupan-kampus/unit-kegiatan-mahasiswa/ | Kehidupan Kampus | active | selected-11-01; api-12-29 | kehidupan-organisasi-mahasiswa, kehidupan-ukm | - |
| 646 | Layanan Kerja Sama | https://www.polinema.ac.id/kerjasama/layanan-kerjasama/ | Kerjasama | active | api-12-29 | layanan-kerjasama | - |
| 656 | Kantor Urusan Internasional | https://www.polinema.ac.id/kerjasama/kantor-urusan-internasional/ | Kerjasama | active | selected-11-01; raw-12-29; api-12-29 | institusi-kui | - |
| 661 | Pusat Penjamin Mutu dan Pengembangan Pembelajaran (P2MPP) | https://www.polinema.ac.id/layanan/kantor-jaminan-mutu/ | Layanan | active | selected-11-01; api-12-29 | institusi-jaminan-mutu | - |
| 664 | ETU | https://www.polinema.ac.id/layanan/etu/ | Layanan | active | selected-11-01; api-12-29 | - | layanan-web-etu |
| 668 | P3AI | https://www.polinema.ac.id/layanan/p3ai/ | Layanan | active | selected-11-01; api-12-29 | - | layanan-web-p3ai |
| 671 | PUSKOM | https://www.polinema.ac.id/layanan/puskom/ | Layanan | active | selected-11-01; api-12-29 | kontak-email, layanan-puskom | - |
| 674 | BAUK | https://www.polinema.ac.id/layanan/bauk/ | Layanan | active | selected-11-01; api-12-29 | layanan-bauk | - |
| 686 | BAK | https://www.polinema.ac.id/layanan/bak/ | Layanan | active | selected-11-01; api-12-29 | kontak-alamat, kontak-telepon, layanan-bak-kontak, layanan-bak-akademik, layanan-bak-alumni, layanan-bak-bantuan, layanan-bak-legalisir, profil-lokasi | - |
| 692 | SPI | https://www.polinema.ac.id/layanan/spi/ | Layanan | active | selected-11-01; api-12-29 | institusi-spi | - |
| 695 | Unit Pelaksana Teknis | https://www.polinema.ac.id/layanan/unit-pelaksana-teknis/ | Layanan | active | selected-11-01; api-12-29 | - | - |
| 698 | UPT P2M | https://www.polinema.ac.id/layanan/unit-pelaksana-teknis/upt-p2m/ | Layanan | active | api-12-29 | - | layanan-web-upt-p2m |
| 782 | JPC | https://www.polinema.ac.id/kerjasama/jpc/ | Kerjasama | active | selected-11-01; api-12-29 | kehidupan-jpc | - |
| 785 | Penelitian | https://www.polinema.ac.id/penelitian/penelitian-sub/ | Penelitian | active | selected-11-01; api-12-29 | - | - |
| 798 | Swadana (DIPA) | https://www.polinema.ac.id/penelitian/penelitian-sub/swadana-dipa/ | Penelitian | active | api-12-29 | - | - |
| 799 | Hibah | https://www.polinema.ac.id/penelitian/penelitian-sub/hibah/ | Penelitian | active | api-12-29 | - | - |
| 800 | Pengabdian Masyarakat | https://www.polinema.ac.id/penelitian/pengabdian-masyarakat/ | Penelitian | active | selected-11-01; api-12-29 | institusi-pengabdian-masyarakat | - |
| 855 | Publikasi | https://www.polinema.ac.id/penelitian/publikasi/ | Penelitian | active | selected-11-01; api-12-29 | institusi-publikasi | - |
| 859 | SENTIA | https://www.polinema.ac.id/penelitian/publikasi/sentia/ | Penelitian | active | api-12-29 | - | - |
| 866 | PKM | https://www.polinema.ac.id/penelitian/penelitian-mahasiswa/pkm/ | Penelitian | active | api-12-29 | - | - |
| 867 | Jurnal | https://www.polinema.ac.id/penelitian/penelitian-mahasiswa/jurnal/ | Penelitian | active | api-12-29 | - | - |
| 880 | UPT Percetakan | https://www.polinema.ac.id/layanan/unit-pelaksana-teknis/upt-percetakan/ | Layanan | active | api-12-29 | - | layanan-web-upt-percetakan |
| 882 | UPT Perpustakaan | https://www.polinema.ac.id/layanan/unit-pelaksana-teknis/upt-perpustakaan/ | Layanan | active | api-12-29 | layanan-upt-perpustakaan | - |
| 883 | UPT MKU | https://www.polinema.ac.id/layanan/unit-pelaksana-teknis/upt-mku/ | Layanan | active | api-12-29 | - | layanan-web-upt-mku |
| 884 | UPT Bahasa | https://www.polinema.ac.id/layanan/unit-pelaksana-teknis/upt-bahasa/ | Layanan | active | api-12-29 | - | layanan-web-upt-bahasa |
| 887 | UPT PP | https://www.polinema.ac.id/layanan/unit-pelaksana-teknis/upt-pp/ | Layanan | active | api-12-29 | - | - |
| 888 | UPT Humas | https://www.polinema.ac.id/layanan/unit-pelaksana-teknis/upt-humas/ | Layanan | active | api-12-29 | - | layanan-web-upt-humas |
| 1438 | Berita | https://www.polinema.ac.id/berita/ | Umum/Lainnya | dynamic | no | - | - |
| 1587 | Beasiswa | https://www.polinema.ac.id/akademik/calon-mahasiswa/beasiswa/ | Akademik | active | selected-11-01; api-12-29 | pendaftaran-beasiswa | - |
| 1598 | Dokumen Resmi | https://www.polinema.ac.id/profil/dokumen-resmi/ | Profil | active | selected-11-01; api-12-29 | profil-akreditasi | - |
| 1707 | Even | https://www.polinema.ac.id/kehidupan-kampus/events/ | Kehidupan Kampus | active | api-12-29 | - | - |
| 1792 | Jadwal Perkuliahan | https://www.polinema.ac.id/akademik/mahasiswa/jadwal-perkuliahan/ | Akademik | active | selected-11-01; api-12-29 | - | - |
| 1830 | Organisasi | https://www.polinema.ac.id/profil/organisasi/ | Profil | active | selected-11-01; api-12-29 | profil-pimpinan-struktur | - |
| 1846 | Senat | https://www.polinema.ac.id/profil/senat/ | Profil | active | selected-11-01; api-12-29 | - | - |
| 2191 | Jurnal ELTEK | https://www.polinema.ac.id/penelitian/publikasi/eltek/ | Penelitian | active | api-12-29 | - | - |
| 2466 | Learning Management System (LMS) | https://www.polinema.ac.id/learning-management-system-lms/ | Jurusan (arsip) | arsip/unlinked | api-12-29 | - | - |
| 2900 | E-learning | https://www.polinema.ac.id/e-learning/ | Umum/Lainnya | active | raw-12-29; api-12-29 | - | layanan-web-elearning |
| 3825 | Teknologi Informasi | https://www.polinema.ac.id/jurusan/teknologi-informasi/ | Jurusan | active | selected-11-01; api-12-29 | jurusan-teknologi-informasi | - |
| 4183 | Dalam Negeri | https://www.polinema.ac.id/kerjasama/dalam-negeri/ | Kerjasama | active | api-12-29 | - | - |
| 4611 | Perjanjian Kinerja | https://www.polinema.ac.id/akuntabilitas/perjanjian-kinerja/ | Akuntabilitas | active | api-12-29 | - | - |
| 4626 | Laporan Kinerja | https://www.polinema.ac.id/akuntabilitas/laporan-kinerja/ | Akuntabilitas | active | api-12-29 | institusi-laporan-kinerja | - |
| 5588 | Sistem Informasi | https://www.polinema.ac.id/sistem-informasi/ | Sistem Informasi | active | api-12-29 | - | - |
| 5594 | Sistem Informasi Akademik | https://www.polinema.ac.id/sistem-informasi/sistem-informasi-akademik/ | Sistem Informasi | active | api-12-29 | - | - |
| 5596 | Sistem Informasi Penelitian dan Pengabdian Masyarakat | https://www.polinema.ac.id/sistem-informasi/simp2m/ | Sistem Informasi | active | api-12-29 | - | - |
| 5598 | Sistem Informasi Kepegawaian | https://www.polinema.ac.id/sistem-informasi/simpeg/ | Sistem Informasi | active | api-12-29 | - | - |
| 5601 | Sistem Informasi Kinerja | https://www.polinema.ac.id/sistem-informasi/sinerja/ | Sistem Informasi | active | api-12-29 | - | - |
| 5603 | Sistem Informasi Keuangan | https://www.polinema.ac.id/sistem-informasi/simkeu/ | Sistem Informasi | active | api-12-29 | - | - |
| 5605 | Sistem Informasi Penerimaan Mahasiswa Baru | https://www.polinema.ac.id/sistem-informasi/spmb/ | Sistem Informasi | active | api-12-29 | - | - |
| 5607 | Sistem Informasi Alumni | https://www.polinema.ac.id/sistem-informasi/simfoni/ | Sistem Informasi | active | api-12-29 | - | - |
| 5609 | Sistem Satuan Kredit Kegiatan Mahasiswa | https://www.polinema.ac.id/sistem-informasi/skkm/ | Sistem Informasi | active | api-12-29 | layanan-skkm | - |
| 5611 | Web Service PDDikti (WS FEEDER) | https://www.polinema.ac.id/sistem-informasi/wsfeeder/ | Sistem Informasi | active | api-12-29 | - | - |
| 5728 | Teknik Konstruksi Jalan, Jembatan, dan Bangunan | https://www.polinema.ac.id/teknik-konstruksi-jalan-jembatan-dan-bangunan/ | Jurusan (arsip) | arsip/unlinked | no | - | - |
| 5729 | Bahasa Inggris | https://www.polinema.ac.id/bahasa-inggris/ | Jurusan (arsip) | arsip/unlinked | no | - | - |
| 5736 | Teknik Kimia Industri | https://www.polinema.ac.id/teknik-kimia-industri/ | Jurusan (arsip) | arsip/unlinked | no | - | - |
| 5737 | Keuangan | https://www.polinema.ac.id/keuangan/ | Jurusan (arsip) | arsip/unlinked | no | - | - |
| 5744 | Teknik Kimia Industri | https://www.polinema.ac.id/teknik-kimia-industri-2/ | Jurusan (arsip) | arsip/unlinked | no | - | - |
| 5760 | Laporan Keuangan | https://www.polinema.ac.id/akuntabilitas/laporan-keuangan/ | Akuntabilitas | active | api-12-29 | institusi-laporan-keuangan | - |
| 8216 | Pengelola Usaha | https://www.polinema.ac.id/layanan/pengelola-usaha/ | Layanan | active | selected-11-01; api-12-29 | - | layanan-web-pengelola-usaha |
| 8576 | Pelayanan Publik | https://www.polinema.ac.id/profil/pelayanan-publik/ | Profil | active | selected-11-01; api-12-29 | - | - |
| 8579 | Reformasi Birokrasi | https://www.polinema.ac.id/profil/reformasi-birokrasi/ | Profil | active | selected-11-01; api-12-29 | institusi-reformasi-birokrasi | - |
| 8930 | Teknologi Pertambangan | https://www.polinema.ac.id/teknologi-pertambangan/ | Jurusan (arsip) | arsip/unlinked | no | - | - |
| 10214 | Program Studi Diluar Kampus Utama (PSDKU) | https://www.polinema.ac.id/jurusan/psdku/ | Jurusan | active | selected-11-01; api-12-29 | program-studi-psdku | - |
| 10543 | Program Double Degree | https://www.polinema.ac.id/akademik/calon-mahasiswa/program-double-degree/ | Akademik | active | selected-11-01; api-12-29 | pendaftaran-double-degree | - |
| 10614 | Magister Terapan | https://www.polinema.ac.id/akademik/mahasiswa/magister-terapan/ | Akademik | active | selected-11-01; api-12-29 | - | - |
| 11054 | Pedoman Akademik | https://www.polinema.ac.id/akademik/mahasiswa/pedoman-akademik/ | Akademik | active | selected-11-01 | akademik-cuti, akademik-jalur-program, akademik-ketidakhadiran, akademik-krs, akademik-pedoman, akademik-penilaian, akademik-sks, akademik-tugas-akhir | - |
| 12419 | Pedoman MBKM | https://www.polinema.ac.id/akademik/mahasiswa/pedoman-mbkm/ | Akademik | active | selected-11-01; api-12-29 | - | - |
| 14759 | Sustainaibility Report | https://www.polinema.ac.id/akuntabilitas/sustainaibility/ | Akuntabilitas | active | api-12-29 | - | - |
| 14764 | Akuntabilitas | https://www.polinema.ac.id/akuntabilitas/ | Akuntabilitas | active | selected-11-01 | - | - |
| 15152 | SATGAS PENCEGAHAN DAN PENANGANAN KEKERASAN DI LINGKUNGAN PERGURUAN TINGGI (PPKPT) POLINEMA | https://www.polinema.ac.id/layanan/ppks-polinema/ | Layanan | active | selected-11-01; api-12-29 | kehidupan-ppks, kontak-media-sosial | - |
| 16606 | Rencana Induk Pengembangan | https://www.polinema.ac.id/akuntabilitas/rencana-induk-pengembangan/ | Akuntabilitas | active | api-12-29 | - | - |
| 16610 | Pengumuman SPMB 2025 | https://www.polinema.ac.id/pengumuman-spmb/ | Umum/Lainnya | dynamic | api-12-29 | pendaftaran-pengumuman-hasil | - |
| 16825 | Rencana Strategis Bisnis | https://www.polinema.ac.id/akuntabilitas/rencana-strategis-bisnis/ | Akuntabilitas | active | api-12-29 | - | - |
| 18530 | Pedoman Perencanaan | https://www.polinema.ac.id/pedoman-perencanaan/ | Akuntabilitas | active | api-12-29 | - | - |
| 18715 | Rencana Kinerja | https://www.polinema.ac.id/rencana-kinerja/ | Akuntabilitas | active | api-12-29 | - | - |
| 18837 | Pengumuman SPMB 2026 | https://www.polinema.ac.id/pengumuman-spmb-2026/ | Umum/Lainnya | dynamic | api-12-29 | - | - |
| 19325 | PERLINDUNGAN DATA, KEAMANAN INFORMASI, BACKUP, DAN RESTORE Politeknik Negeri Malang | https://www.polinema.ac.id/perlindungan-data/ | Layanan | active | selected-11-01; api-12-29 | - | - |

## Activity and functionality inventory

Status codes: `covered` means an existing runtime knowledge item covers the subject; `partial` means knowledge covers only part of the activity or only the fact, not the steps/entry point; `candidate` means a pilot candidate exists; `gap` means an inventory action is not covered yet; `link-first` means dynamic or external information that should be linked instead of copied.

| Aktivitas atau fungsi | Entry point | Akses | Detail yang bisa diambil | Coverage |
|---|---|---|---|---|
| Baca profil, sejarah, visi misi, sambutan, organisasi, senat, sistem pendidikan | `/profil/` and subpages | Publik, tanpa login | Teks, struktur, nama, gambar, organisasi | covered/partial by profil knowledge |
| Lihat dokumen resmi dan pedoman internal | `/profil/dokumen-resmi/`, `/pedoman-perencanaan/` | Publik | Daftar dan tautan unduhan dokumen | gap/link-first; not all documents in knowledge |
| Lihat pelayanan publik dan reformasi birokrasi | `/profil/pelayanan-publik/`, `/profil/reformasi-birokrasi/` | Publik | Pedoman, tautan, dokumen | partial; reformasi covered |
| Baca berita, opini, pengumuman | `/berita/`, `/pengumuman-spmb/`, `/pengumuman-spmb-2026/` | Publik | Artikel, pengumuman, tanggal | link-first dynamic; not copied into knowledge |
| Lihat jurusan, program studi, dan PSDKU | `/jurusan/`, `/jurusan/psdku/`, department pages | Publik | Daftar prodi, deskripsi, kontak, PSDKU | covered mostly by jurusan/program-studi knowledge |
| Lihat program pendidikan dan kurikulum | `/akademik/mahasiswa/program-*`, `/akademik/mahasiswa/magister-terapan/` | Publik | Jenjang, masa studi, gelar, daftar prodi | partial; D-III/D-IV/sarjana knowledge covered, other levels still thin |
| Lihat kelas kerja sama industri | `/akademik/mahasiswa/kelas-kerjasama/` | Publik | Kelas PLN, Kelas GMF, mitra, deskripsi | covered by `akademik-kelas-kerjasama` |
| Lihat dan unduh kalender akademik | `/akademik/mahasiswa/kalender-akademik/` | Publik | Jadwal semester, PDF kalender | covered date-scoped; PDF in 2026-11-01 snapshot |
| Lihat dan unduh pedoman akademik dan MBKM | `/akademik/mahasiswa/pedoman-akademik/`, `/akademik/mahasiswa/pedoman-mbkm/` | Publik | Tautan PDF/Drive, aturan ringkas | partial; handbook details not copied |
| Lihat jadwal perkuliahan | `/akademik/mahasiswa/jadwal-perkuliahan/` | Publik | Tautan jadwal, informasi perubahan | link-first; thin snapshot |
| Akses E-learning dan LMS jurusan | `/e-learning/`, LMS subdomain links | Halaman publik; LMS butuh akun | Nama platform, tautan LMS, tujuan | candidate `layanan-web-elearning`; course content login-gated |
| Akses SIAKAD untuk layanan akademik | `siakad.polinema.ac.id` | Login | KRS, KHS, surat keterangan, Surat Model C, PDM, UKT, verifikasi ijazah, KTM digital, SKPI | partial knowledge `layanan-bak-akademik`; detail langkah di dalam login belum diambil |
| Akses Portal, Webmail, SKKM, LMS, SPMB login pendaftar | portal/webmail/SKKM/LMS/SPMB login URLs | Login | Nama layanan dan URL masuk | gap/auth inventory; chatbot hanya mengarahkan, tidak login |
| Baca informasi PMB dan jalur pendaftaran | `/akademik/calon-mahasiswa/penerimaan-mahasiswa-baru/` | Publik | SNBP, SNBT, Mandiri, tautan resmi | covered by pendaftaran knowledge; candidate `layanan-web-pmb-pendaftaran` |
| Akses portal SPMB: pendaftaran, pengumuman, hasil seleksi, pembayaran, daftar ulang | `https://spmb.polinema.ac.id/` | Publik untuk info; login pendaftar untuk aksi akun | Menu, mekanisme pembayaran Bank Himbara, tautan registrasi, login pendaftar | candidate `layanan-web-pmb-pendaftaran`; actual form requires login/not submitted |
| Daftar RPL Transfer Kredit dan alih jenjang | `/portal/informasi_2026/rpl_transfer_gel2` | Publik | Jenjang transfer, syarat, skema 100 SKS, program studi | candidate `layanan-web-rpl-transfer` |
| Baca program internasional dan pendaftaran mahasiswa asing | `/portal/informasi_2026/ki_bachelor_overseas`, `/akademik/calon-mahasiswa/penerimaan-mahasiswa-internasional/` | Publik | Skema pendanaan, syarat, jadwal, kontak KUI, tahap kedatangan | candidate `layanan-web-international-bachelor`; existing `pendaftaran-kelas-internasional` covers domestic program |
| Baca program Double Degree | `/akademik/calon-mahasiswa/program-double-degree/` | Publik | Kampus mitra, prodi, pola 3+1 | covered by `pendaftaran-double-degree` |
| Baca beasiswa dan akses portal beasiswa | `/akademik/calon-mahasiswa/beasiswa/`, `beasiswa.polinema.ac.id` | Publik untuk informasi; portal publik | Jenis beasiswa, sumber dana, kanal aplikasi | covered by `pendaftaran-beasiswa`; action login/portal perlu verifikasi |
| Lihat statistik penerimaan mahasiswa baru | `https://poline.ma/dspmb` | Publik | Statistik penerimaan | link-first dynamic; belum knowledge |
| Akses layanan BAK: legalisir, bebas tanggungan, SKLA, alumni, wisuda | `/layanan/bak/` | Publik untuk info; sebagian aksi lewat SIAKAD/luring | Layanan dan kontak | partial/covered by layanan-bak knowledge; prosedur rinci belum lengkap |
| Akses layanan BAUK, PUSKOM, P2MPP/KJM, SPI, KUI, JPC | `/layanan/...`, `/kerjasama/...` | Publik | Profil unit, layanan, kontak | covered for several units; gaps for P3AI, ETU, Pengelola Usaha, Perlindungan Data |
| Akses layanan PPID: permohonan informasi, keberatan, pengaduan, WBS, gratifikasi, kotak saran, pemeliharaan sarana | `https://ppid.polinema.ac.id/`, e-form pages | Publik; e-form publik teramati | Daftar informasi, formulir, prosedur | candidate `layanan-web-ppid-informasi-publik`; chatbot tidak mengirim formulir |
| Akses unit UPT P2M, UPT PP, UPT Bahasa, UPT MKU, UPT Perpustakaan, UPT Percetakan, UPT Kearsipan | `/layanan/unit-pelaksana-teknis/` and subpages | Publik | Profil layanan unit | partial; hanya UPT Perpustakaan yang cukup detail di knowledge |
| Akses UPA Bahasa dan OIA KUI | `upabahasa.polinema.ac.id`, `oia.polinema.ac.id` / KUI page | Publik, perlu verifikasi ulang | Kursus bahasa; kontak KUI; situs OIA | gap/partial; OIA timeout saat probe |
| Akses perpustakaan dan repositori | `library.polinema.ac.id`, UPT Perpustakaan page | Publik untuk katalog/repositori; layanan anggota saat onsite | Katalog, repositori, layanan | covered partially by `layanan-upt-perpustakaan` |
| Akses JPC/rekrutmen dan pelatihan kerja | `/kerjasama/jpc/`, `jpc.polinema.ac.id` | Publik | Profil, layanan, kontak | covered by `kehidupan-jpc` |
| Baca penelitian, pengabdian, publikasi, jurnal | `/penelitian/...` | Publik | Informasi unit, publikasi, jurnal, tautan | partial; knowledge institusi covers highlights |
| Akses akuntabilitas: Renstra, Renstrabis, RIP, perjanjian kinerja, laporan | `/akuntabilitas/...` | Publik | Dokumen dan laporan | partial; report/renstra covered, many docs link-first |
| Akses sistem internal: SIMP2M, SIMPEG, Sinerja, SIMKEU, WS FEEDER | `/sistem-informasi/...` | Internal/login; jangan diakses | Hanya nama, URL, tujuan publik | gap/internal; not candidate |
| Akses LAPOR!, SNPMB, LPSE Kemdikbud, sosial media, WhatsApp/email | tautan eksternal di situs | Publik/eksternal | Tujuan kanal dan URL | link-first |
| Unduh dokumen PDF dan brosur | kalender, pedoman, KUI, PPID, SPMB | Publik | Daftar file dan tautan | sebagian sudah di snapshot; dokumen belum ditranskripsi semua |


## External systems and authentication status

Observed 2026-12-29 with read-only GET requests. A timeout or SSL failure means the status must be rechecked later; it does not prove the system is down permanently. No login was attempted.

| Sistem | URL | Hasil pengamatan | Akses untuk pengguna |
|---|---|---|---|
| SPMB | `https://spmb.polinema.ac.id/` | Halaman publik terbuka; info jalur, pembayaran, pengumuman, hasil seleksi, daftar ulang | Informasi publik; login pendaftar untuk aksi akun |
| SPMB login pendaftar | `https://spmb.polinema.ac.id/pendaftaran/login` | HTTP 200; field password terdeteksi | Login diperlukan |
| Portal Polinema | `https://portal.polinema.ac.id/` | HTTP 200; field password terdeteksi | Login diperlukan |
| SKKM | `https://skkm.polinema.ac.id/` | Redirect ke `/login.php`, judul `SKKM - Login` | Login diperlukan |
| SIAKAD | `https://siakad.polinema.ac.id/` | Probe timeout SSL; disebut sebagai layanan akademik daring di halaman BAK | Login diperlukan untuk layanan |
| Webmail | `https://mail.polinema.ac.id/` | Probe SSL gagal; tautan webmail resmi ada di navigasi | Login diperlukan |
| LMS Teknik Listrik | `https://lmsslc.polinema.ac.id/` | HTTP 200, judul `LMS Polinema` | Halaman publik; materi/kelas memerlukan akun |
| LMS Teknik Informatika | `http://lms.jti.polinema.ac.id/` | Probe timeout | Perlu verifikasi ulang; tautan resmi ada di halaman E-learning |
| SIMFONI / Alumni | `https://alumni.polinema.ac.id/front/home` | HTTP 200, judul `SIMFONI - POLINEMA`; tidak ada field password di cuplikan awal | Landing publik; aksi akun alumni perlu verifikasi login |
| Beasiswa | `https://beasiswa.polinema.ac.id/public/home` | HTTP 200, judul `Beasiswa Polinema` | Landing publik; aksi pendaftaran/akun perlu verifikasi |
| Perpustakaan | `https://library.polinema.ac.id/` | HTTP 200, judul `Perpustakaan Politeknik Negeri Malang (POLINEMA)` | Katalog/repositori publik; layanan anggota onsite |
| PPID | `https://ppid.polinema.ac.id/` | HTTP 200; halaman permohonan informasi HTTP 200; e-form publik | Formulir publik ditemukan, tetapi chatbot tidak mengirim |
| UPA Bahasa | `https://upabahasa.polinema.ac.id/` | HTTP 200, judul `UPA Bahasa Polinema` | Halaman publik; pendaftaran kursus perlu verifikasi |
| OIA KUI | `http://oia.polinema.ac.id/` | Probe timeout; URL disebut di halaman KUI | Perlu verifikasi ulang |
| LAPOR! | `https://www.lapor.go.id` | Tautan eksternal resmi di navigasi | Publik/eksternal, bukan login Polinema |
| SNPMB | `https://snpmb.bppp.kemdikbud.go.id/` | Tautan resmi jalur SNBP/SNBT | Publik/eksternal |
| Statistik SPMB | `https://poline.ma/dspmb` | Tautan statistik penerimaan MABA | Publik/eksternal |
| SIMP2M, SIMPEG, Sinerja, SIMKEU, WS FEEDER | tautan menu Sistem Informasi | Sistem internal/pegawai | Jangan diakses tanpa izin; hanya catat tautan dan tujuan |

## Coverage conclusion and gaps

- Situs utama menyediakan informasi publik yang sangat luas, tetapi sebagian besar knowledge runtime 75 item saat ini hanya merangkum fakta utama per topik. Ini bukan inventaris lengkap aktivitas dan prosedur.
- Lima belas kandidat 2026-12-29 mencakup tujuh kandidat awal (PMB, RPL transfer, International Bachelor, PPID, E-learning, jalur pekerja, akomodasi mahasiswa internasional) dan delapan kandidat gap prioritas (P3AI, ETU, Pengelola Usaha, UPT P2M, UPT Bahasa, UPT MKU, UPT Humas, UPT Percetakan).
- Gap yang belum dijadikan kandidat: prosedur rinci BAK/BAUK/PUSKOM, P2MPP/Pusat Penjamin Mutu, UPT PP, Perlindungan Data (halaman memuat catatan template internal), dokumen unduhan akuntabilitas, UPA Bahasa/OIA, serta daftar langkah untuk sistem yang membutuhkan login. Untuk sistem login, hanya entry point publik yang boleh didokumentasikan.
- Situs pihak ketiga dan berita tidak masuk inventaris sumber resmi ini; penggunaan sumber semacam itu tetap memerlukan persetujuan peneliti.
- Inventaris ini berbasis halaman yang terindeks pada 2026-11-01 dan payload API halaman 2026-12-29. Dari 113 halaman, 103 memiliki rendered content di API 2026-12-29. Record aktif tanpa rendered content hanya Berita (dinamis) dan sebagian halaman arsip/demo; halaman arsitektur/legacy tetap ditandai agar tidak dipakai sebagai fakta.

