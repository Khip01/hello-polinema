# Review LLM commandcode/moonshotai/Kimi-K3.1-Pro, Batch 005

> Reviewer: `commandcode/moonshotai/Kimi-K3.1-Pro`
>
> Tanggal review: 2026-12-27
>
> Jenis: `same-model self-check`, reviewer adalah generator batch-005
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

## Deklarasi bias

Reviewer dan generator sama-sama `commandcode/moonshotai/Kimi-K3.1-Pro`. Review ini memeriksa kandidat di `data.json` terhadap definisi taxonomy-v1, group, style, coverage knowledge, hard-negative, serta kemiripan. Review ini hanya memeriksa konsistensi internal. Kesalahan sistematis yang sama dapat lolos, sehingga hasilnya bukan validasi independen atau persetujuan manusia.

- `generator_is_reviewer`: true
- Self-check batch-004, review silang DeepSeek batch-004, dan keputusan manusia batch-004 dibaca sebagai pembanding batas label, bukan sebagai dasar otomatis untuk menerima atau mengubah item.
- Keputusan akhir tetap pada peneliti manusia.

## Batas pemeriksaan

Semua 80 item dibaca dari `data.json` dan dibandingkan dengan definisi delapan area pada `src/lib/laya.ts`, `content` dan `summary` knowledge, aturan group dan `confusable_with`, gaya bahasa, serta hasil pemeriksaan kemiripan. Semua 70 item non-`luar-topik` berstatus `covered`; sepuluh item `luar-topik` berstatus `by-design`. Validator batch menyatakan PASS dan similarity mencatat 0 pasangan dalam batch serta 0 pasangan lintas set pada ambang Jaccard 0,7. Tidak ada perubahan yang diterapkan ke `data.json`.

## Ringkasan

| Hasil | Jumlah |
|---|---:|
| Terima | 78 |
| Usul tulis ulang | 0 |
| Usul ubah group | 0 |
| Usul ubah label | 2 |
| Usul hapus | 0 |
| Ditandai batas tipis | 0 |

Self-check mengusulkan dua perubahan label. Usulan ini hanya rekomendasi model yang sama dengan generator dan belum diterapkan ke `data.json`.

## Temuan utama

### training-v1-candidate-388: calon-mahasiswa ke program-studi

Teks: "Alih jenjang dari D3 ke D4 total jam belajarnya berapa sih?"

Fokus pertanyaan adalah beban jam belajar alih jenjang D3 ke D4, yaitu struktur jenjang program pendidikan, bukan pendaftaran atau cara mendaftar. Knowledge program-studi-diploma-tiga menyebut 2.166 jam atau 30 SKS selama 3 semester dan memiliki routingTopics `program-studi` serta `calon-mahasiswa`. Usul: `change_label` ke `program-studi`.

### training-v1-candidate-417: kehidupan-kampus ke layanan-kampus

Teks: "Selain informasi lowongan kerja, JPC menyediakan basis data tentang apa?"

Fokus pertanyaan adalah basis data calon tenaga kerja sebagai layanan operasional JPC. Knowledge kehidupan-jpc menjawab subjek tersebut dan routingTopics mencakup `kehidupan-kampus` serta `layanan-kampus`. Konteks layanan unit lebih dominan daripada kehidupan kampus. Usul: `change_label` ke `layanan-kampus`.

## Distribusi label dan group saat ini

| Label | Item | Hard-negative |
|---|---:|---:|
| `profil-institusi` | 10 | 2 |
| `program-studi` | 10 | 2 |
| `calon-mahasiswa` | 10 | 2 |
| `akademik` | 10 | 2 |
| `layanan-kampus` | 10 | 2 |
| `kehidupan-kampus` | 10 | 2 |
| `informasi-institusi` | 10 | 2 |
| `luar-topik` | 10 | 2 |

| Group | Item |
|---|---:|
| `in-scope` | 56 |
| `hard-negative` | 16 |
| `out-of-scope` | 8 |

## Distribusi style

| Style | Item |
|---|---:|
| `formal` | 56 |
| `semi-formal` | 10 |
| `sehari-hari` | 6 |
| `telegraphic` | 4 |
| `typo` | 2 |
| `campur-jawa` | 2 |

## Keputusan per item

| Item | Label | Group | Style | Decision | Severity |
|---|---|---|---|---|---|
| `training-v1-candidate-361` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-362` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-363` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-364` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-365` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-366` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-367` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-368` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-369` | `profil-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-370` | `profil-institusi` | `hard-negative` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-371` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-372` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-373` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-374` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-375` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-376` | `program-studi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-377` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-378` | `program-studi` | `in-scope` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-379` | `program-studi` | `hard-negative` | `typo` | `accept` | none |
| `training-v1-candidate-380` | `program-studi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-381` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-382` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-383` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-384` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-385` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-386` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-387` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-388` | `calon-mahasiswa` | `in-scope` | `sehari-hari` | `change_label` ke `program-studi` | medium |
| `training-v1-candidate-389` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-390` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-391` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-392` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-393` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-394` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-395` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-396` | `akademik` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-397` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-398` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-399` | `akademik` | `hard-negative` | `semi-formal` | `accept` | none |
| `training-v1-candidate-400` | `akademik` | `hard-negative` | `telegraphic` | `accept` | none |
| `training-v1-candidate-401` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-402` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-403` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-404` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-405` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-406` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-407` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-408` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-409` | `layanan-kampus` | `hard-negative` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-410` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-411` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-412` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-413` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-414` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-415` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-416` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-417` | `kehidupan-kampus` | `in-scope` | `formal` | `change_label` ke `layanan-kampus` | medium |
| `training-v1-candidate-418` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-419` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-420` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-421` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-422` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-423` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-424` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-425` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-426` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-427` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-428` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-429` | `informasi-institusi` | `hard-negative` | `telegraphic` | `accept` | none |
| `training-v1-candidate-430` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-431` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-432` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-433` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-434` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-435` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-436` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-437` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-438` | `luar-topik` | `out-of-scope` | `typo` | `accept` | none |
| `training-v1-candidate-439` | `luar-topik` | `hard-negative` | `telegraphic` | `accept` | none |
| `training-v1-candidate-440` | `luar-topik` | `hard-negative` | `campur-jawa` | `accept` | none |

## Keterbatasan

- Reviewer sama dengan generator, sehingga korelasi kesalahan tinggi.
- Similarity resmi hanya mengukur kemiripan leksikal pada ambang Jaccard 0,7.
- Semantic near-duplicate, ketepatan hard-negative, dan keputusan kelayakan training tetap memerlukan review manusia.
- Usulan perubahan label untuk item 388 dan 417 belum diterapkan ke `data.json`.
