# Review LLM commandcode/moonshotai/Kimi-K3.1-Pro, Batch 004

> Reviewer: `commandcode/moonshotai/Kimi-K3.1-Pro`
>
> Tanggal review: 2026-12-25
>
> Jenis: `same-model self-check`, reviewer adalah generator batch-004
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

## Deklarasi bias

Reviewer dan generator sama-sama `commandcode/moonshotai/Kimi-K3.1-Pro`. Review ini memeriksa kandidat di `data.json` terhadap definisi taxonomy-v1, group, style, coverage knowledge, hard-negative, serta kemiripan. Review ini hanya memeriksa konsistensi internal. Kesalahan sistematis yang sama dapat lolos, sehingga hasilnya bukan validasi independen atau persetujuan manusia.

- `generator_is_reviewer`: true
- Review batch-003 dalam format JSON dan Markdown dibaca sebagai acuan format, bukan sebagai sumber keputusan.
- Keputusan akhir tetap pada peneliti manusia.

## Batas pemeriksaan

Semua 80 item dibaca dari `data.json` dan dibandingkan dengan definisi delapan area pada `src/lib/laya.ts`, `content` dan `summary` knowledge, aturan group dan `confusable_with`, gaya bahasa, serta hasil pemeriksaan kemiripan. Semua 70 item non-`luar-topik` berstatus `covered`; sepuluh item `luar-topik` berstatus `by-design`. Tidak ada perubahan yang diterapkan ke `data.json`.

## Ringkasan

| Hasil | Jumlah |
|---|---:|
| Terima | 80 |
| Usul tulis ulang | 0 |
| Usul ubah group | 0 |
| Usul ubah label | 0 |
| Usul hapus | 0 |
| Ditandai batas tipis | 0 |

Self-check menerima seluruh kandidat. Hasil ini hanya rekomendasi model yang sama dengan generator; review manusia tetap diperlukan.

## Distribusi label dan group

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
| `training-v1-candidate-281` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-282` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-283` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-284` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-285` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-286` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-287` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-288` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-289` | `profil-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-290` | `profil-institusi` | `hard-negative` | `semi-formal` | `accept` | none |
| `training-v1-candidate-291` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-292` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-293` | `program-studi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-294` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-295` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-296` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-297` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-298` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-299` | `program-studi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-300` | `program-studi` | `hard-negative` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-301` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-302` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-303` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-304` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-305` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-306` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-307` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-308` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-309` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-310` | `calon-mahasiswa` | `hard-negative` | `typo` | `accept` | none |
| `training-v1-candidate-311` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-312` | `akademik` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-313` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-314` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-315` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-316` | `akademik` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-317` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-318` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-319` | `akademik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-320` | `akademik` | `hard-negative` | `telegraphic` | `accept` | none |
| `training-v1-candidate-321` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-322` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-323` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-324` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-325` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-326` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-327` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-328` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-329` | `layanan-kampus` | `hard-negative` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-330` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-331` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-332` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-333` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-334` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-335` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-336` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-337` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-338` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-339` | `kehidupan-kampus` | `hard-negative` | `telegraphic` | `accept` | none |
| `training-v1-candidate-340` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-341` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-342` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-343` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-344` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-345` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-346` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-347` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-348` | `informasi-institusi` | `in-scope` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-349` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-350` | `informasi-institusi` | `hard-negative` | `semi-formal` | `accept` | none |
| `training-v1-candidate-351` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-352` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-353` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-354` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-355` | `luar-topik` | `out-of-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-356` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-357` | `luar-topik` | `out-of-scope` | `typo` | `accept` | none |
| `training-v1-candidate-358` | `luar-topik` | `out-of-scope` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-359` | `luar-topik` | `hard-negative` | `telegraphic` | `accept` | none |
| `training-v1-candidate-360` | `luar-topik` | `hard-negative` | `formal` | `accept` | none |

## Keterbatasan

- Reviewer sama dengan generator, sehingga korelasi kesalahan tinggi.
- Similarity resmi hanya mengukur kemiripan leksikal pada ambang Jaccard 0,7.
- Semantic near-duplicate, ketepatan hard-negative, dan keputusan kelayakan training tetap memerlukan review manusia.
