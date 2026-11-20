# Review LLM Sol, Batch 001

> Reviewer: `xkiro/openai/gpt-6.1-sol`
>
> Tanggal review: 2026-11-16
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

> **Catatan rekonsiliasi 2026-11-20:** Review ini adalah rekaman historis atas
> teks sebelum 8 item diganti dalam uji knowledge. Untuk 8 item tersebut, isi
> dan rekomendasi di sini tidak otomatis berlaku pada teks aktual di
> `batch-001/data.json`. Review manusia ulang diperlukan per ID.

## Batas review

Review ini dilakukan terpisah dari lembar review manusia. Lembar manusia
`batch-001/reviews/human.md` tidak diisi oleh reviewer ini agar keputusan
manusia tetap independen.

Luna adalah generator kandidat. Sol menilai label, group, kejelasan, gaya,
dan kemiripan antaritem. Sol dan Luna masih satu keluarga GPT, sehingga
hasil ini disebut pemeriksaan silang antarvarian, bukan validasi independen
lintas keluarga model.

## Ringkasan

| Hasil | Jumlah |
|---|---:|
| Terima | 71 |
| Tulis ulang | 8 |
| Ubah group | 1 |
| Ubah label | 0 |
| Hapus | 0 |
| Tandai outlier | 0 |
| Rekomendasi perubahan label | 0 |
| Rekomendasi perubahan group | 4 |

> Kesimpulan awal: 71 item dapat dipertahankan, 9 item perlu tindakan.
> Tidak ada rekomendasi perubahan label pada review Sol.

## Item yang perlu tindakan

| ID | Keputusan | Label | Group | Saran label/group | Alasan | Saran teks |
|---|---|---|---|---|---|---|
| `training-v1-candidate-014` | `rewrite` | `program-studi` | `hard-negative` | `program-studi` / `in-scope` | Pertanyaan menggabungkan lokasi PSDKU dan bidang studi. Ini menjadi dua maksud, bukan hard-negative yang bersih. | Program studi apa yang tersedia di PSDKU Polinema? |
| `training-v1-candidate-017` | `rewrite` | `program-studi` | `in-scope` | `program-studi` / `in-scope` | Susunan kalimat tidak natural dan objek perbandingan belum jelas. | Apa perbedaan jurusan yang tersedia di Polinema? |
| `training-v1-candidate-035` | `change_group` | `akademik` | `hard-negative` | `akademik` / `in-scope` | KRS adalah maksud akademik langsung. Tidak ada pengalih layanan yang cukup kuat untuk group hard-negative. | - |
| `training-v1-candidate-049` | `rewrite` | `akademik` | `in-scope` | `akademik` / `in-scope` | Hampir duplikat dengan candidate-034 karena sama-sama menanyakan akses jadwal kuliah melalui sistem. | Di mana melihat KHS semester saya? |
| `training-v1-candidate-059` | `rewrite` | `calon-mahasiswa` | `hard-negative` | `calon-mahasiswa` / `in-scope` | Hampir duplikat dengan candidate-021 dan tidak memiliki pengalih kehidupan-kampus yang jelas. | Lulusan SMK bisa memilih jalur masuk Polinema yang mana? |
| `training-v1-candidate-060` | `rewrite` | `layanan-kampus` | `in-scope` | `layanan-kampus` / `in-scope` | Bertumpang tindih dengan candidate-040 dan candidate-045 tentang perubahan data mahasiswa. | Bagaimana prosedur meminta surat keterangan mahasiswa? |
| `training-v1-candidate-069` | `rewrite` | `kehidupan-kampus` | `in-scope` | `kehidupan-kampus` / `in-scope` | Terlalu dekat dengan candidate-052 dan candidate-029 yang sama-sama berfokus pada UKM. | Selain UKM, organisasi mahasiswa apa yang tersedia di Polinema? |
| `training-v1-candidate-070` | `rewrite` | `program-studi` | `hard-negative` | `program-studi` / `in-scope` | Hampir duplikat dengan candidate-011 dan tidak memiliki pengalih informasi-institusi yang jelas. | Apa perbedaan jurusan dan program studi di Polinema? |
| `training-v1-candidate-079` | `rewrite` | `luar-topik` | `hard-negative` | `luar-topik` / `hard-negative` | Hampir duplikat dengan candidate-020 karena memakai pola laptop dan jurusan informatika. | Apakah jurusan akuntansi Polinema bisa menghitung pajak usaha saya? |

## Keputusan per item

| ID | Label saat ini | Group saat ini | Keputusan Sol | Label rekomendasi | Group rekomendasi |
|---|---|---|---|---|---|
| `training-v1-candidate-001` | `profil-institusi` | `in-scope` | `accept` | `profil-institusi` | `in-scope` |
| `training-v1-candidate-002` | `profil-institusi` | `in-scope` | `accept` | `profil-institusi` | `in-scope` |
| `training-v1-candidate-003` | `profil-institusi` | `in-scope` | `accept` | `profil-institusi` | `in-scope` |
| `training-v1-candidate-004` | `profil-institusi` | `in-scope` | `accept` | `profil-institusi` | `in-scope` |
| `training-v1-candidate-005` | `profil-institusi` | `hard-negative` | `accept` | `profil-institusi` | `hard-negative` |
| `training-v1-candidate-006` | `profil-institusi` | `in-scope` | `accept` | `profil-institusi` | `in-scope` |
| `training-v1-candidate-007` | `profil-institusi` | `hard-negative` | `accept` | `profil-institusi` | `hard-negative` |
| `training-v1-candidate-008` | `profil-institusi` | `in-scope` | `accept` | `profil-institusi` | `in-scope` |
| `training-v1-candidate-009` | `informasi-institusi` | `hard-negative` | `accept` | `informasi-institusi` | `hard-negative` |
| `training-v1-candidate-010` | `akademik` | `hard-negative` | `accept` | `akademik` | `hard-negative` |
| `training-v1-candidate-011` | `program-studi` | `in-scope` | `accept` | `program-studi` | `in-scope` |
| `training-v1-candidate-012` | `program-studi` | `in-scope` | `accept` | `program-studi` | `in-scope` |
| `training-v1-candidate-013` | `program-studi` | `in-scope` | `accept` | `program-studi` | `in-scope` |
| `training-v1-candidate-014` | `program-studi` | `hard-negative` | `rewrite` | `program-studi` | `in-scope` |
| `training-v1-candidate-015` | `program-studi` | `in-scope` | `accept` | `program-studi` | `in-scope` |
| `training-v1-candidate-016` | `program-studi` | `in-scope` | `accept` | `program-studi` | `in-scope` |
| `training-v1-candidate-017` | `program-studi` | `in-scope` | `rewrite` | `program-studi` | `in-scope` |
| `training-v1-candidate-018` | `program-studi` | `in-scope` | `accept` | `program-studi` | `in-scope` |
| `training-v1-candidate-019` | `akademik` | `in-scope` | `accept` | `akademik` | `in-scope` |
| `training-v1-candidate-020` | `luar-topik` | `hard-negative` | `accept` | `luar-topik` | `hard-negative` |
| `training-v1-candidate-021` | `calon-mahasiswa` | `in-scope` | `accept` | `calon-mahasiswa` | `in-scope` |
| `training-v1-candidate-022` | `calon-mahasiswa` | `in-scope` | `accept` | `calon-mahasiswa` | `in-scope` |
| `training-v1-candidate-023` | `calon-mahasiswa` | `in-scope` | `accept` | `calon-mahasiswa` | `in-scope` |
| `training-v1-candidate-024` | `calon-mahasiswa` | `in-scope` | `accept` | `calon-mahasiswa` | `in-scope` |
| `training-v1-candidate-025` | `calon-mahasiswa` | `in-scope` | `accept` | `calon-mahasiswa` | `in-scope` |
| `training-v1-candidate-026` | `calon-mahasiswa` | `in-scope` | `accept` | `calon-mahasiswa` | `in-scope` |
| `training-v1-candidate-027` | `calon-mahasiswa` | `in-scope` | `accept` | `calon-mahasiswa` | `in-scope` |
| `training-v1-candidate-028` | `calon-mahasiswa` | `in-scope` | `accept` | `calon-mahasiswa` | `in-scope` |
| `training-v1-candidate-029` | `kehidupan-kampus` | `hard-negative` | `accept` | `kehidupan-kampus` | `hard-negative` |
| `training-v1-candidate-030` | `akademik` | `in-scope` | `accept` | `akademik` | `in-scope` |
| `training-v1-candidate-031` | `akademik` | `in-scope` | `accept` | `akademik` | `in-scope` |
| `training-v1-candidate-032` | `akademik` | `in-scope` | `accept` | `akademik` | `in-scope` |
| `training-v1-candidate-033` | `akademik` | `in-scope` | `accept` | `akademik` | `in-scope` |
| `training-v1-candidate-034` | `akademik` | `in-scope` | `accept` | `akademik` | `in-scope` |
| `training-v1-candidate-035` | `akademik` | `hard-negative` | `change_group` | `akademik` | `in-scope` |
| `training-v1-candidate-038` | `akademik` | `in-scope` | `accept` | `akademik` | `in-scope` |
| `training-v1-candidate-039` | `calon-mahasiswa` | `hard-negative` | `accept` | `calon-mahasiswa` | `hard-negative` |
| `training-v1-candidate-040` | `layanan-kampus` | `hard-negative` | `accept` | `layanan-kampus` | `hard-negative` |
| `training-v1-candidate-041` | `layanan-kampus` | `in-scope` | `accept` | `layanan-kampus` | `in-scope` |
| `training-v1-candidate-042` | `layanan-kampus` | `in-scope` | `accept` | `layanan-kampus` | `in-scope` |
| `training-v1-candidate-043` | `layanan-kampus` | `in-scope` | `accept` | `layanan-kampus` | `in-scope` |
| `training-v1-candidate-044` | `layanan-kampus` | `hard-negative` | `accept` | `layanan-kampus` | `hard-negative` |
| `training-v1-candidate-045` | `layanan-kampus` | `in-scope` | `accept` | `layanan-kampus` | `in-scope` |
| `training-v1-candidate-046` | `layanan-kampus` | `in-scope` | `accept` | `layanan-kampus` | `in-scope` |
| `training-v1-candidate-047` | `layanan-kampus` | `in-scope` | `accept` | `layanan-kampus` | `in-scope` |
| `training-v1-candidate-048` | `layanan-kampus` | `in-scope` | `accept` | `layanan-kampus` | `in-scope` |
| `training-v1-candidate-049` | `akademik` | `in-scope` | `rewrite` | `akademik` | `in-scope` |
| `training-v1-candidate-050` | `kehidupan-kampus` | `in-scope` | `accept` | `kehidupan-kampus` | `in-scope` |
| `training-v1-candidate-051` | `kehidupan-kampus` | `in-scope` | `accept` | `kehidupan-kampus` | `in-scope` |
| `training-v1-candidate-052` | `kehidupan-kampus` | `in-scope` | `accept` | `kehidupan-kampus` | `in-scope` |
| `training-v1-candidate-053` | `kehidupan-kampus` | `in-scope` | `accept` | `kehidupan-kampus` | `in-scope` |
| `training-v1-candidate-054` | `kehidupan-kampus` | `hard-negative` | `accept` | `kehidupan-kampus` | `hard-negative` |
| `training-v1-candidate-055` | `kehidupan-kampus` | `in-scope` | `accept` | `kehidupan-kampus` | `in-scope` |
| `training-v1-candidate-056` | `kehidupan-kampus` | `in-scope` | `accept` | `kehidupan-kampus` | `in-scope` |
| `training-v1-candidate-057` | `kehidupan-kampus` | `in-scope` | `accept` | `kehidupan-kampus` | `in-scope` |
| `training-v1-candidate-059` | `calon-mahasiswa` | `hard-negative` | `rewrite` | `calon-mahasiswa` | `in-scope` |
| `training-v1-candidate-060` | `layanan-kampus` | `in-scope` | `rewrite` | `layanan-kampus` | `in-scope` |
| `training-v1-candidate-061` | `informasi-institusi` | `in-scope` | `accept` | `informasi-institusi` | `in-scope` |
| `training-v1-candidate-062` | `informasi-institusi` | `in-scope` | `accept` | `informasi-institusi` | `in-scope` |
| `training-v1-candidate-063` | `informasi-institusi` | `in-scope` | `accept` | `informasi-institusi` | `in-scope` |
| `training-v1-candidate-064` | `informasi-institusi` | `in-scope` | `accept` | `informasi-institusi` | `in-scope` |
| `training-v1-candidate-065` | `informasi-institusi` | `in-scope` | `accept` | `informasi-institusi` | `in-scope` |
| `training-v1-candidate-066` | `informasi-institusi` | `hard-negative` | `accept` | `informasi-institusi` | `hard-negative` |
| `training-v1-candidate-067` | `informasi-institusi` | `in-scope` | `accept` | `informasi-institusi` | `in-scope` |
| `training-v1-candidate-068` | `informasi-institusi` | `in-scope` | `accept` | `informasi-institusi` | `in-scope` |
| `training-v1-candidate-069` | `kehidupan-kampus` | `in-scope` | `rewrite` | `kehidupan-kampus` | `in-scope` |
| `training-v1-candidate-070` | `program-studi` | `hard-negative` | `rewrite` | `program-studi` | `in-scope` |
| `training-v1-candidate-071` | `luar-topik` | `out-of-scope` | `accept` | `luar-topik` | `out-of-scope` |
| `training-v1-candidate-072` | `luar-topik` | `out-of-scope` | `accept` | `luar-topik` | `out-of-scope` |
| `training-v1-candidate-073` | `luar-topik` | `out-of-scope` | `accept` | `luar-topik` | `out-of-scope` |
| `training-v1-candidate-074` | `luar-topik` | `out-of-scope` | `accept` | `luar-topik` | `out-of-scope` |
| `training-v1-candidate-075` | `luar-topik` | `out-of-scope` | `accept` | `luar-topik` | `out-of-scope` |
| `training-v1-candidate-076` | `luar-topik` | `out-of-scope` | `accept` | `luar-topik` | `out-of-scope` |
| `training-v1-candidate-077` | `luar-topik` | `out-of-scope` | `accept` | `luar-topik` | `out-of-scope` |
| `training-v1-candidate-078` | `luar-topik` | `out-of-scope` | `accept` | `luar-topik` | `out-of-scope` |
| `training-v1-candidate-079` | `luar-topik` | `hard-negative` | `rewrite` | `luar-topik` | `hard-negative` |
| `training-v1-candidate-081` | `profil-institusi` | `in-scope` | `accept` | `profil-institusi` | `in-scope` |
| `training-v1-candidate-082` | `profil-institusi` | `in-scope` | `accept` | `profil-institusi` | `in-scope` |
| `training-v1-candidate-083` | `program-studi` | `in-scope` | `accept` | `program-studi` | `in-scope` |
| `training-v1-candidate-084` | `informasi-institusi` | `in-scope` | `accept` | `informasi-institusi` | `in-scope` |

## Catatan sebelum finalisasi

- Keputusan Sol belum menggantikan keputusan manusia.
- Item `rewrite` perlu diputuskan apakah diedit atau diganti dengan kandidat baru.
- Setelah keputusan manusia selesai, jalankan validator kandidat kembali.
- Dataset belum boleh dipakai training sebelum status berubah dari kandidat.
- Pilot dan evaluation set tetap tidak boleh dicampur ke training pool.

Artefak detail mesin: `batch-001/reviews/llm-sol.json`.
Lembar keputusan manusia: `batch-001/reviews/human.md`.
