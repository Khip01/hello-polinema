# Review LLM xkiro/openai/gpt-6.2-sol, Batch 003

> Reviewer: `xkiro/openai/gpt-6.2-sol`
>
> Tanggal review: 2026-12-20
>
> Jenis: `same-model self-check`, reviewer adalah generator batch-003
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

## Deklarasi bias

Reviewer dan generator sama-sama `xkiro/openai/gpt-6.2-sol`. Review ini memeriksa teks final di `data.json` terhadap definisi taxonomy-v1, group, style, dan catatan knowledge coverage. Review ini hanya memeriksa konsistensi internal. Kesalahan sistematis yang sama dapat lolos, sehingga hasilnya bukan validasi independen atau persetujuan manusia.

- `generator_is_reviewer`: true
- Tidak ada review lain yang dibaca.
- Keputusan akhir tetap pada peneliti manusia.

## Batas pemeriksaan

Semua 80 item final dibaca dari `data.json` dan dibandingkan dengan definisi delapan area, coverage knowledge, aturan hard-negative, serta item pool dan evaluation set yang telah dibaca. Item `partial` tetap diterima sebagai kandidat karena subject-nya ada di knowledge. Item `luar-topik` diterima sebagai `by-design`. Semantic overlaps yang ditemukan dalam pemeriksaan manual telah ditulis ulang sebelum review final ini dicatat.

## Ringkasan

| Hasil | Jumlah |
|---|---:|
| Terima | 80 |
| Usul tulis ulang | 0 |
| Usul ubah group | 0 |
| Usul ubah label | 0 |
| Usul hapus | 0 |
| Ditandai batas tipis | 0 |

Self-check menerima teks final. Hasil ini hanya rekomendasi model yang sama dengan generator; review manusia tetap diperlukan.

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
| `training-v1-candidate-201` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-202` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-203` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-204` | `profil-institusi` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-205` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-206` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-207` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-208` | `profil-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-209` | `profil-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-210` | `profil-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-211` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-212` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-213` | `program-studi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-214` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-215` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-216` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-217` | `program-studi` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-218` | `program-studi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-219` | `program-studi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-220` | `program-studi` | `hard-negative` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-221` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-222` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-223` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-224` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-225` | `calon-mahasiswa` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-226` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-227` | `calon-mahasiswa` | `in-scope` | `typo` | `accept` | none |
| `training-v1-candidate-228` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-229` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-230` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-231` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-232` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-233` | `akademik` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-234` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-235` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-236` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-237` | `akademik` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-238` | `akademik` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-239` | `akademik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-240` | `akademik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-241` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-242` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-243` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-244` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-245` | `layanan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-246` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-247` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-248` | `layanan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-249` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-250` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-251` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-252` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-253` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-254` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-255` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-256` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-257` | `kehidupan-kampus` | `in-scope` | `typo` | `accept` | none |
| `training-v1-candidate-258` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-259` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-260` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-261` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-262` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-263` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-264` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-265` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-266` | `informasi-institusi` | `in-scope` | `formal` | `accept` | none |
| `training-v1-candidate-267` | `informasi-institusi` | `in-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-268` | `informasi-institusi` | `in-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-269` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-270` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-271` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-272` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-273` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-274` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | none |
| `training-v1-candidate-275` | `luar-topik` | `out-of-scope` | `formal` | `accept` | none |
| `training-v1-candidate-276` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | none |
| `training-v1-candidate-277` | `luar-topik` | `out-of-scope` | `campur-jawa` | `accept` | none |
| `training-v1-candidate-278` | `luar-topik` | `out-of-scope` | `telegraphic` | `accept` | none |
| `training-v1-candidate-279` | `luar-topik` | `hard-negative` | `formal` | `accept` | none |
| `training-v1-candidate-280` | `luar-topik` | `hard-negative` | `semi-formal` | `accept` | none |

## Keterbatasan

- Reviewer sama dengan generator, sehingga korelasi kesalahan tinggi.
- Similarity resmi hanya mengukur kemiripan leksikal pada ambang Jaccard 0,7.
- Semantic near-duplicate, ketepatan hard-negative, dan keputusan kelayakan training tetap memerlukan review manusia.
