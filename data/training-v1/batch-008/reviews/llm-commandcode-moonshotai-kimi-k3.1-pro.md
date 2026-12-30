# Review LLM commandcode/moonshotai/Kimi-K3.1-Pro, Batch 008

> Reviewer: `commandcode/moonshotai/Kimi-K3.1-Pro`
>
> Tanggal review: 2026-12-30
>
> Jenis: `same-model self-check`, reviewer adalah generator batch-008
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

## Deklarasi identitas dan bias

Reviewer dan generator sama-sama `commandcode/moonshotai/Kimi-K3.1-Pro`. Review ini memeriksa kandidat di `data.json` terhadap definisi taxonomy-v1, group, style, coverage knowledge, hard-negative, serta kemiripan. Review ini hanya memeriksa konsistensi internal. Kesalahan sistematis yang sama dapat lolos, sehingga hasilnya bukan validasi independen atau persetujuan manusia.

- `generator_is_reviewer`: true
- `human_final_decision_required`: true
- Sumber: `batch-008/data.json`
- Sumber keputusan manusia: `batch-008/reviews/board.md`

Review sebelumnya yang dibaca sebagai pembanding, bukan sebagai dasar otomatis menerima item:

- `batch-007/reviews/knowledge-coverage.json`
- `batch-007/reviews/knowledge-coverage.md`
- `batch-007/reviews/llm-commandcode-moonshotai-kimi-k3.1-pro.json`
- `batch-007/reviews/llm-commandcode-moonshotai-kimi-k3.1-pro.md`
- `batch-007/reviews/llm-commandcode-deepseek-v4.1-flash.json`
- `batch-007/reviews/llm-commandcode-deepseek-v4.1-flash.md`
- `batch-007/reviews/board-decisions.json`

## Batas pemeriksaan

Semua 80 item dibaca dari `data.json` dan dibandingkan dengan definisi delapan area taxonomy-v1, `content` dan `summary` dari seluruh 90 item knowledge, aturan group dan `confusable_with`, gaya bahasa, serta hasil pemeriksaan kemiripan. Semua 70 item non-`luar-topik` berstatus `covered`; sepuluh item `luar-topik` berstatus `by-design`. Validator batch menyatakan PASS dan similarity mencatat 0 pasangan dalam batch serta 0 pasangan lintas set dari 656 item eksternal pada ambang Jaccard 0,7. Self-check tidak mengubah `data.json`.

## Ringkasan

| Hasil | Jumlah |
|---|---:|
| Terima | 80 |
| Usul tulis ulang | 0 |
| Usul ubah group | 0 |
| Usul ubah label | 0 |
| Usul hapus | 0 |
| Ditandai outlier | 0 |
| Ditandai batas tipis | 2 |

Semua item diterima dalam self-check ini. Dua item diberi severity `low` karena batas areanya perlu dinilai manusia. Tidak ada usulan perubahan yang diterapkan ke `data.json`.

## Catatan batas tipis

- `training-v1-candidate-609`: Subjek D-IV Teknologi Kimia Industri beririsan dengan `program-studi`. Label `profil-institusi` dipertahankan karena fokusnya makna akreditasi kualitas dan knowledge yang menjawab merutekan kedua area, dengan `confusable_with` `program-studi`.
- `training-v1-candidate-649`: Penerbitan buletin beririsan dengan `informasi-institusi`. Label `layanan-kampus` dipertahankan karena fokusnya layanan penerbitan dan distribusi bahan bagi tamu oleh UPT Humas, dengan `confusable_with` `informasi-institusi`.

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
| `training-v1-candidate-601` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-602` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-603` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-604` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-605` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-606` | `profil-institusi` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-607` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-608` | `profil-institusi` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-609` | `profil-institusi` | `hard-negative` | `formal` | `accept` | low |
| `training-v1-candidate-610` | `profil-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-611` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-612` | `program-studi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-613` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-614` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-615` | `program-studi` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-616` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-617` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-618` | `program-studi` | `in-scope` | `typo` | `accept` | none |
| `training-v1-candidate-619` | `program-studi` | `hard-negative` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-620` | `program-studi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-621` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-622` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-623` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-624` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-625` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-626` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-627` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-628` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-629` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-630` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-631` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-632` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-633` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-634` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-635` | `akademik` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-636` | `akademik` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-637` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-638` | `akademik` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-639` | `akademik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-640` | `akademik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-641` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-642` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-643` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-644` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-645` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-646` | `layanan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-647` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-648` | `layanan-kampus` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-649` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | low |
| `training-v1-candidate-650` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-651` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-652` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-653` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-654` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-655` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-656` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-657` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-658` | `kehidupan-kampus` | `in-scope` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-659` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-660` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-661` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-662` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-663` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-664` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-665` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-666` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-667` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-668` | `informasi-institusi` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-669` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-670` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-671` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-672` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-673` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-674` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-675` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-676` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-677` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-678` | `luar-topik` | `out-of-scope` | `typo` | `accept` | none |
| `training-v1-candidate-679` | `luar-topik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-680` | `luar-topik` | `hard-negative` | `formal` | `accept` | none |

## Keterbatasan

- Reviewer sama dengan generator, sehingga kesalahan sistematis yang sama dapat tidak terdeteksi.
- Coverage, self-check Kimi, review silang DeepSeek, dan keputusan manusia batch-007 dibaca sebagai pembanding batas label, bukan sebagai dasar otomatis menerima item batch-008.
- Review ini bukan validasi independen atau review lintas keluarga model.
- Uji similarity resmi bersifat leksikal; semantic near-duplicate tetap memerlukan review manusia.
- Catatan batas tipis item 609 dan 649 belum diputuskan manusia dan tidak mengubah data.json.
- Keputusan akhir tetap berada pada manusia peneliti.
