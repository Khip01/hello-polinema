# Review LLM commandcode/moonshotai/Kimi-K3.1-Pro, Batch 006

> Reviewer: `commandcode/moonshotai/Kimi-K3.1-Pro`
>
> Tanggal review: 2026-12-28
>
> Jenis: `same-model self-check`, reviewer adalah generator batch-006
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

## Deklarasi bias

Reviewer dan generator sama-sama `commandcode/moonshotai/Kimi-K3.1-Pro`. Review ini memeriksa kandidat di `data.json` terhadap definisi taxonomy-v1, group, style, coverage knowledge, hard-negative, serta kemiripan. Review ini hanya memeriksa konsistensi internal. Kesalahan sistematis yang sama dapat lolos, sehingga hasilnya bukan validasi independen atau persetujuan manusia.

- `generator_is_reviewer`: true
- Coverage, self-check Kimi, dan review silang DeepSeek batch-005 dibaca sebagai pembanding batas label, bukan sebagai dasar otomatis untuk menerima atau mengubah item.
- Keputusan akhir tetap pada peneliti manusia.

## Batas pemeriksaan

Semua 80 item dibaca dari `data.json` dan dibandingkan dengan definisi delapan area pada `src/lib/laya.ts`, `content` dan `summary` dari seluruh 75 item knowledge, aturan group dan `confusable_with`, gaya bahasa, serta hasil pemeriksaan kemiripan. Semua 70 item non-`luar-topik` berstatus `covered`; sepuluh item `luar-topik` berstatus `by-design`. Validator batch menyatakan PASS dan similarity mencatat 0 pasangan dalam batch serta 0 pasangan lintas set dari 496 item eksternal pada ambang Jaccard 0,7. Tidak ada perubahan yang diterapkan ke `data.json`.

## Ringkasan

| Hasil | Jumlah |
|---|---:|
| Terima | 79 |
| Usul tulis ulang | 1 |
| Usul ubah group | 0 |
| Usul ubah label | 0 |
| Usul hapus | 0 |
| Ditandai outlier | 0 |
| Ditandai batas tipis | 2 |

Self-check mengusulkan satu penulisan ulang untuk memperjelas sumber jawaban. Dua item lain diterima dengan catatan batas tipis. Usulan ini hanya rekomendasi model yang sama dengan generator dan belum diterapkan ke `data.json`.

## Temuan utama

### training-v1-candidate-453: penggantian pertanyaan beban SKS

Teks saat ini: "Beban maksimal Program Sarjana Terapan Polinema setara berapa SKS?"

Knowledge program-studi-sarjana-terapan menyebut maksimal 160 SKS, sedangkan akademik-sks menyebut 144 sampai 150 SKS. Usulan sebelumnya yang menyebut halaman kurang natural untuk konteks chat. Sebagai pengganti, pertanyaan dialihkan ke total jam pembelajaran yang dijawab langsung oleh program-studi-sarjana-terapan, yaitu 5.776 jam, sehingga tidak lagi bergantung pada perbedaan angka SKS. Usul teks baru: "Berapa total jam pembelajaran yang harus diselesaikan mahasiswa Program Sarjana Terapan Polinema?" Usul tetap `rewrite`, dengan label `program-studi`, group `in-scope`, dan style `formal` tetap.

## Catatan batas tipis

- `training-v1-candidate-451`: Laporan Akhir semester 6 berada pada batas `program-studi` dan `akademik`. Label `program-studi` dipertahankan karena fokusnya struktur Program Diploma III dan program-studi-diploma-tiga ber-routing kedua area tersebut.
- `training-v1-candidate-509`: Lokasi Kantor Jaminan Mutu berada pada batas `informasi-institusi` dan `layanan-kampus`. Label `informasi-institusi` dipertahankan karena subjeknya unit jaminan mutu dan knowledge yang menjawab hanya ber-routing `informasi-institusi`; `confusable_with` `layanan-kampus` sudah tepat.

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
| `training-v1-candidate-441` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-442` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-443` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-444` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-445` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-446` | `profil-institusi` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-447` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-448` | `profil-institusi` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-449` | `profil-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-450` | `profil-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-451` | `program-studi` | `in-scope` | `formal` | `accept` | low |
| `training-v1-candidate-452` | `program-studi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-453` | `program-studi` | `in-scope` | `formal` | `rewrite` dengan teks usulan pada Temuan utama | medium |
| `training-v1-candidate-454` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-455` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-456` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-457` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-458` | `program-studi` | `in-scope` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-459` | `program-studi` | `hard-negative` | `typo` | `accept` | none |
| `training-v1-candidate-460` | `program-studi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-461` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-462` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-463` | `calon-mahasiswa` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-464` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-465` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-466` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-467` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-468` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-469` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-470` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-471` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-472` | `akademik` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-473` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-474` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-475` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-476` | `akademik` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-477` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-478` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-479` | `akademik` | `hard-negative` | `telegraphic` | `accept` | none |
| `training-v1-candidate-480` | `akademik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-481` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-482` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-483` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-484` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-485` | `layanan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-486` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-487` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-488` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-489` | `layanan-kampus` | `hard-negative` | `telegraphic` | `accept` | none |
| `training-v1-candidate-490` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-491` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-492` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-493` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-494` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-495` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-496` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-497` | `kehidupan-kampus` | `in-scope` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-498` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-499` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-500` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-501` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-502` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-503` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-504` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-505` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-506` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-507` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-508` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-509` | `informasi-institusi` | `hard-negative` | `telegraphic` | `accept` | low |
| `training-v1-candidate-510` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-511` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-512` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-513` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-514` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-515` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-516` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-517` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-518` | `luar-topik` | `out-of-scope` | `typo` | `accept` | none |
| `training-v1-candidate-519` | `luar-topik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-520` | `luar-topik` | `hard-negative` | `formal` | `accept` | none |

## Keterbatasan

- Reviewer sama dengan generator, sehingga korelasi kesalahan tinggi.
- Similarity resmi hanya mengukur kemiripan leksikal pada ambang Jaccard 0,7.
- Semantic near-duplicate, ketepatan hard-negative, dan keputusan kelayakan training tetap memerlukan review manusia.
- Perbedaan angka SKS pada dua knowledge perlu diperhatikan peneliti; review tidak mengubah knowledge.
- Usulan rewrite item 453 dan catatan batas tipis item 451 serta 509 belum diterapkan ke `data.json`.
