# Review LLM commandcode/moonshotai/Kimi-K3.1-Pro, Batch 007

> Reviewer: `commandcode/moonshotai/Kimi-K3.1-Pro`
>
> Tanggal review: 2026-12-30
>
> Jenis: `same-model self-check`, reviewer adalah generator batch-007
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

## Deklarasi identitas dan bias

Reviewer dan generator sama-sama `commandcode/moonshotai/Kimi-K3.1-Pro`. Review ini memeriksa kandidat di `data.json` terhadap definisi taxonomy-v1, group, style, coverage knowledge, hard-negative, serta kemiripan. Review ini hanya memeriksa konsistensi internal. Kesalahan sistematis yang sama dapat lolos, sehingga hasilnya bukan validasi independen atau persetujuan manusia.

- `generator_is_reviewer`: true
- `human_final_decision_required`: true
- Sumber: `batch-007/data.json`
- Sumber keputusan manusia: `batch-007/reviews/board.md`

Review sebelumnya yang dibaca sebagai pembanding, bukan sebagai dasar otomatis menerima item:

- `batch-006/reviews/knowledge-coverage.json`
- `batch-006/reviews/knowledge-coverage.md`
- `batch-006/reviews/llm-commandcode-moonshotai-kimi-k3.1-pro.json`
- `batch-006/reviews/llm-commandcode-moonshotai-kimi-k3.1-pro.md`
- `batch-006/reviews/llm-commandcode-deepseek-v4.1-flash.json`
- `batch-006/reviews/llm-commandcode-deepseek-v4.1-flash.md`

## Batas pemeriksaan

Semua 80 item dibaca dari `data.json` dan dibandingkan dengan definisi delapan area taxonomy-v1, `content` dan `summary` dari seluruh 90 item knowledge, aturan group dan `confusable_with`, gaya bahasa, serta hasil pemeriksaan kemiripan. Semua 70 item non-`luar-topik` berstatus `covered`; sepuluh item `luar-topik` berstatus `by-design`. Validator batch menyatakan PASS dan similarity mencatat 0 pasangan dalam batch serta 0 pasangan lintas set dari 576 item eksternal pada ambang Jaccard 0,7. Self-check tidak mengubah `data.json`.

## Ringkasan

| Hasil | Jumlah |
|---|---:|
| Terima | 80 |
| Usul tulis ulang | 0 |
| Usul ubah group | 0 |
| Usul ubah label | 0 |
| Usul hapus | 0 |
| Ditandai outlier | 0 |
| Ditandai batas tipis | 3 |

Semua item diterima dalam self-check ini. Tiga item diberi severity `low` karena batas areanya perlu dinilai manusia. Tidak ada usulan perubahan yang diterapkan ke `data.json`.

## Catatan batas tipis

- `training-v1-candidate-540`: Tujuan kerja lulusan Kelas GMF berada pada batas `program-studi` dan layanan karier. Label `program-studi` dipertahankan karena fokusnya luaran kelas kerja sama industri, dengan `confusable_with` `layanan-kampus`.
- `training-v1-candidate-550`: Skema partly funded menyangkut pembiayaan, tetapi tetap menjadi bagian penerimaan International Bachelor Program. Label `calon-mahasiswa` dipertahankan, dengan `confusable_with` `layanan-kampus`.
- `training-v1-candidate-590`: Penerimaan tamu beririsan dengan layanan UPT Humas. Karena pertanyaan membatasi unit kerja sama internasional dan institusi-kui menjawabnya, label `informasi-institusi` dipertahankan dengan `confusable_with` `layanan-kampus`.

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
| `training-v1-candidate-521` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-522` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-523` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-524` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-525` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-526` | `profil-institusi` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-527` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-528` | `profil-institusi` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-529` | `profil-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-530` | `profil-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-531` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-532` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-533` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-534` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-535` | `program-studi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-536` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-537` | `program-studi` | `in-scope` | `typo` | `accept` | none |
| `training-v1-candidate-538` | `program-studi` | `in-scope` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-539` | `program-studi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-540` | `program-studi` | `hard-negative` | `formal` | `accept` | low |
| `training-v1-candidate-541` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-542` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-543` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-544` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-545` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-546` | `calon-mahasiswa` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-547` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-548` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-549` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-550` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | low |
| `training-v1-candidate-551` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-552` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-553` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-554` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-555` | `akademik` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-556` | `akademik` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-557` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-558` | `akademik` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-559` | `akademik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-560` | `akademik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-561` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-562` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-563` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-564` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-565` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-566` | `layanan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-567` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-568` | `layanan-kampus` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-569` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-570` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-571` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-572` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-573` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-574` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-575` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-576` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-577` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-578` | `kehidupan-kampus` | `in-scope` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-579` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-580` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-581` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-582` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-583` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-584` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-585` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-586` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-587` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-588` | `informasi-institusi` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-589` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-590` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | low |
| `training-v1-candidate-591` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-592` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-593` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-594` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-595` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-596` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-597` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-598` | `luar-topik` | `out-of-scope` | `typo` | `accept` | none |
| `training-v1-candidate-599` | `luar-topik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-600` | `luar-topik` | `hard-negative` | `formal` | `accept` | none |

## Keterbatasan

- Reviewer sama dengan generator, sehingga kesalahan sistematis yang sama dapat tidak terdeteksi.
- Coverage, self-check Kimi, dan review silang DeepSeek batch-006 dibaca sebagai pembanding batas label, bukan sebagai dasar otomatis menerima item batch-007.
- Review ini bukan validasi independen atau review lintas keluarga model.
- Uji similarity resmi bersifat leksikal; semantic near-duplicate tetap memerlukan review manusia.
- Catatan batas tipis item 540, 550, dan 590 belum diputuskan manusia dan tidak mengubah data.json.
- Keputusan akhir tetap berada pada manusia peneliti.
