# Review Kandidat Knowledge 2026-12-29

Status: `approved_promoted`. Seluruh 15 kandidat disetujui peneliti dan dipromosikan ke `knowledge/layanan-web/` pada 2026-12-30. Status ini adalah arsip keputusan, bukan knowledge runtime.

- Snapshot: `exploration/polinema-site/history/snapshots/2026-12-29/`
- Protokol: `.opencode/skills/knowledge-collection/reference/protocol.md`
- Skill: `.opencode/skills/knowledge-collection/SKILL.md`
- Validasi kandidat: `KNOWLEDGE_DIR=exploration/polinema-site/candidates/2026-12-29 node scripts/verify-knowledge.ts` (PASS, 15 file, 0 error, 0 warning)

## Daftar kandidat

| ID | Topic | Usulan routingTopics | Sumber utama | Status |
|---|---|---|---|---|
| `layanan-web-pmb-pendaftaran` | `layanan-web` | `calon-mahasiswa` | `spmb.polinema.ac.id` | approved 2026-12-30 |
| `layanan-web-rpl-transfer` | `layanan-web` | `akademik`, `calon-mahasiswa` | portal SPMB RPL transfer | approved 2026-12-30 |
| `layanan-web-international-bachelor` | `layanan-web` | `calon-mahasiswa` | portal SPMB International Bachelor | approved 2026-12-30 |
| `layanan-web-ppid-informasi-publik` | `layanan-web` | `informasi-institusi`, `layanan-kampus` | `ppid.polinema.ac.id` | approved 2026-12-30 |
| `layanan-web-elearning` | `layanan-web` | `akademik` | `polinema.ac.id/e-learning/` | approved 2026-12-30 |
| `layanan-web-jalur-kuliah-pekerja` | `layanan-web` | `calon-mahasiswa`, `akademik` | `polinema.ac.id` PMB dan Kelas Kerja Sama | approved 2026-12-30, dipakai untuk revisi 519 |
| `layanan-web-akomodasi-mahasiswa-internasional` | `layanan-web` | `kehidupan-kampus`, `calon-mahasiswa` | portal SPMB International Bachelor | approved 2026-12-30, dipakai untuk revisi 520 |

## Bukti utama per item

1. `layanan-web-pmb-pendaftaran`: halaman PMB menyebut SNBP, SNBT, dan Jalur
   Mandiri; portal SPMB menyediakan pendaftaran, pengumuman, hasil seleksi,
   mekanisme pembayaran Bank Himbara, dan registrasi/daftar ulang.
2. `layanan-web-rpl-transfer`: halaman RPL Transfer Kredit mencantumkan tiga
   jenjang transfer, rekognisi maksimal 100 SKS, syarat lulus 2024 sampai 2026,
   dan IPK minimal 3,00.
3. `layanan-web-international-bachelor`: halaman International Bachelor
   Program mencantumkan skema fully funded, partly funded, self-funded, syarat,
   kontak KUI, dan tahap kedatangan yang meliputi visa, akomodasi, imigrasi.
4. `layanan-web-ppid-informasi-publik`: PPID menyediakan permohonan informasi,
   keberatan, pengaduan masyarakat, Whistle Blowing System, pelaporan
   gratifikasi, kotak saran, dan permohonan pemeliharaan sarana.
5. `layanan-web-elearning`: halaman resmi menjelaskan e-learning dan menautkan
   LMS antara lain `lmsslc.polinema.ac.id` dan `lms.jti.polinema.ac.id`.
6. `layanan-web-jalur-kuliah-pekerja`: halaman resmi PMB hanya mencantumkan
   SNBP, SNBT, Mandiri; portal SPMB mencantumkan RPL transfer; halaman Kelas
   Kerja Sama mencatat Kelas PLN dan GMF. Tidak ditemukan halaman resmi yang
   menyebut kelas malam umum untuk pekerja.
7. `layanan-web-akomodasi-mahasiswa-internasional`: halaman International
   Bachelor Program menyebut tahap `Preparation of Arrival (Visa,
   Accommodation, Immigration)`, tetapi tidak menyebut asrama khusus mahasiswa
   internasional di area kampus. Chatbot hanya dapat mengarahkan ke KUI.

## Keputusan sumber yang diperlukan peneliti

- **519 `kelas malam`**: kandidat `layanan-web-jalur-kuliah-pekerja` disetujui
  dan dipromosikan. Sumber berita dan situs pihak ketiga tidak dipakai.
  Batch-006 item 519 direvisi ke `calon-mahasiswa` dengan pengalih `akademik`.
- **520 `asrama internasional`**: kandidat
  `layanan-web-akomodasi-mahasiswa-internasional` disetujui dan dipromosikan.
  Sumber berita eksternal tidak dipakai. Batch-006 item 520 direvisi ke
  `kehidupan-kampus` dengan pengalih `calon-mahasiswa`.
- Kedua item kini `covered` oleh knowledge baru dan tercatat sebagai
  `hard-negative` pada batch-006.


## Kandidat gap prioritas (tambahan 2026-12-29)

Delapan kandidat tambahan disusun dari halaman unit layanan dan UPT yang sudah tersedia di payload API 2026-12-29 tetapi belum tercakup knowledge runtime. Semua kandidat telah disetujui dan dipromosikan pada 2026-12-30.

| ID | routingTopics | Sumber utama | Catatan |
|---|---|---|---|
| `layanan-web-p3ai` | `akademik` | `/layanan/p3ai/` | Unit pengembangan dan penjaminan mutu pembelajaran; kegiatan dan kontak sebagian kosong di halaman |
| `layanan-web-etu` | `layanan-kampus`, `kehidupan-kampus` | `/layanan/etu/` | Entrepreneurship Training Unit; halaman berisi sejarah dan kontak, tanpa jadwal pelatihan |
| `layanan-web-pengelola-usaha` | `layanan-kampus` | `/layanan/pengelola-usaha/` | Prosedur sewa aset BMN, jam layanan, kontak, dan informasi pelatihan/sertifikasi |
| `layanan-web-upt-p2m` | `informasi-institusi` | `/layanan/unit-pelaksana-teknis/upt-p2m/` | Unit penelitian dan pengabdian; sebagian beririsan dengan knowledge penelitian yang sudah ada |
| `layanan-web-upt-bahasa` | `layanan-kampus`, `akademik` | `/layanan/unit-pelaksana-teknis/upt-bahasa/` | PECT setara TOEIC, English Competition, seminar bilingual; jadwal/biaya belum ada |
| `layanan-web-upt-mku` | `kehidupan-kampus`, `akademik` | `/layanan/unit-pelaksana-teknis/upt-mku/` | Mata kuliah umum dan Students Crisis Center; kontak konseling belum tercantum |
| `layanan-web-upt-humas` | `informasi-institusi`, `layanan-kampus` | `/layanan/unit-pelaksana-teknis/upt-humas/` | Fungsi kehumasan, berita, protokoler, tamu; kontak narahubung belum tercantum |
| `layanan-web-upt-percetakan` | `layanan-kampus` | `/layanan/unit-pelaksana-teknis/upt-percetakan/` | UPT percetakan dan penerbitan; halaman singkat, tarif/prosedur belum ada |

Catatan: `layanan-web-upt-p2m` beririsan dengan knowledge `institusi-penelitian`; peneliti perlu memutuskan apakah kandidat ini ditambah sebagai knowledge aktivitas atau digabung menjadi pembaruan item lama. Halaman `upt-pp` dan `perlindungan-data` belum dijadikan kandidat karena kontennya sangat singkat atau masih memuat catatan template internal; keduanya tetap tercatat sebagai gap di `analysis/activity-inventory.md`.

## Yang dilakukan setelah approval per item

1. Seluruh 15 item disalin ke `knowledge/layanan-web/` pada 2026-12-30.
2. `knowledge/manifest.json` diperbarui untuk 90 item dan snapshot
   `2026-12-30T15-06-00.592+0700`.
3. `npm run verify:provenance`, `npm run verify:knowledge`, dan
   `npm run audit:knowledge:freeze` dijalankan setelah promosi.
4. Batch-006 item 519 dan 520 direvisi mengikuti knowledge baru.
