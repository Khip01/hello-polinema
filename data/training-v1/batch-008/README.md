# Batch 008

Batch kandidat kedelapan untuk pool training `taxonomy-v1`.

## Status

```text
candidate_quality_reviewed_pending_freeze
```

Review manusia 80 dari 80 sudah selesai dan diterapkan ke `data.json` pada
2026-12-31. Batch belum dibekukan dan belum boleh dipakai untuk training sampai
pool dan split dibekukan.

## Isi

| Berkas | Peran |
|---|---|
| `data.json` | 80 item data kandidat, satu-satunya data training di folder ini |
| `reviews/board.md` | Board review multi-reviewer, tempat keputusan manusia |
| `reviews/board-decisions.json` | Keputusan manusia per item, sumber kebenaran pilihan board |
| `reviews/knowledge-coverage.json` | Pemetaan 80 item ke knowledge dalam bentuk mesin |
| `reviews/knowledge-coverage.md` | Pemetaan coverage yang dapat dibaca |
| `reviews/llm-commandcode-moonshotai-kimi-k3.1-pro.json` | Self-check generator dalam bentuk mesin |
| `reviews/llm-commandcode-moonshotai-kimi-k3.1-pro.md` | Self-check generator yang dapat dibaca |
| `reviews/llm-commandcode-deepseek-v4.1-flash.json` | Review silang lintas keluarga model dalam bentuk mesin |
| `reviews/llm-commandcode-deepseek-v4.1-flash.md` | Review silang lintas keluarga model yang dapat dibaca |

## Komposisi data

| Pemeriksaan | Jumlah |
|---|---:|
| Total item | 80 |
| `in-scope` | 56 |
| `out-of-scope` | 8 |
| `hard-negative` | 16 |
| Duplikat teks dalam batch | 0 |
| Bentrok dengan batch, pilot, atau evaluation set | 0 |

Distribusi per label setelah keputusan review manusia:

| Label | Item | hard-negative |
|---|---:|---:|
| `profil-institusi` | 9 | 1 |
| `program-studi` | 11 | 3 |
| `calon-mahasiswa` | 10 | 2 |
| `akademik` | 10 | 2 |
| `layanan-kampus` | 10 | 2 |
| `kehidupan-kampus` | 10 | 2 |
| `informasi-institusi` | 10 | 2 |
| `luar-topik` | 10 | 2 |

Komposisi global tetap 56 `in-scope`, 8 `out-of-scope`, dan 16 `hard-negative`.
Satu item pindah label mengikuti keputusan peneliti: 609 dari `profil-institusi`
ke `program-studi` dengan pengalih `profil-institusi`. Item lain diterima tanpa
perubahan teks, label, group, maupun `confusable_with`.

### Variasi bahasa

| Gaya | Item |
|---|---:|
| `formal` | 56 |
| `semi-formal` | 10 |
| `sehari-hari` | 6 |
| `telegraphic` | 4 |
| `typo` | 2 |
| `campur-jawa` | 2 |

## Riwayat

1. Kandidat dibuat oleh `commandcode/moonshotai/Kimi-K3.1-Pro` pada 2026-12-30 dengan ID `training-v1-candidate-601` sampai `training-v1-candidate-680`.
2. Setiap item diberi provenance model dan alasan perubahan kandidat awal.
3. Setiap item non-`luar-topik` dipetakan ke knowledge terbaru 90 item.
4. Self-check oleh `commandcode/moonshotai/Kimi-K3.1-Pro` menerima 80 item dan mencatat 2 batas tipis (609, 649). Karena generator dan reviewer sama, hasilnya hanya pemeriksaan konsistensi internal.
5. Review silang oleh `commandcode/deepseek/deepseek-v4.1-flash` menerima 80 item, mencatat 2 batas tipis yang sama, dan menambahkan batas tipis 679 serta 680. Tidak ada usul rewrite, perubahan label, perubahan group, penghapusan, atau outlier.
6. Validator batch dan pemeriksaan similarity dijalankan: PASS 80 item, 0 duplikat dalam batch, 0 duplikat lintas 656 item eksternal pada ambang Jaccard 0,7.
7. Board dibangun untuk review manusia.
8. Peneliti review 80 dari 80 item lewat board pada 2026-12-31: 65 item memilih `Gen`, 3 item memilih `R1` (649, 679, 680), dan 12 item memilih `R2` (610, 619, 620, 629, 630, 640, 650, 659, 660, 669, 670, 639). Item 609 dipindah ke `program-studi` dengan pengalih `profil-institusi`; item lain diterima tanpa perubahan field.
9. Keputusan diterapkan ke `data.json`: status, meta, provenance 80 item, dan `meta.human_review_applied` diperbarui.

## Uji silang knowledge

Coverage batch ini mencatat 70 `covered`, 0 `partial`, 0 `gap`, dan 10
`by-design` terhadap 90 item knowledge per 2026-12-30. Semua item
non-`luar-topik` memakai knowledge yang labelnya tercakup dalam `routingTopics`.
Sepuluh item `luar-topik` berstatus `by-design`, terdiri dari 8 item umum
`out-of-scope` dan 2 item `hard-negative` yang menyerupai area Polinema tetapi
tidak dijawab knowledge. Setelah 609 pindah ke `program-studi`, coverage
`profil-institusi` menjadi 9 item dan `program-studi` menjadi 11 item; total
coverage tidak berubah.

## Review

- Self-check generator `commandcode/moonshotai/Kimi-K3.1-Pro` bukan review independen.
- Review silang `commandcode/deepseek/deepseek-v4.1-flash` berbeda keluarga model dari generator, meskipun keduanya diakses lewat gateway CommandCode yang sama; sifatnya rekomendasi, bukan persetujuan manusia.
- Keputusan akhir ada pada peneliti dan tercatat per item di `reviews/board-decisions.json`.
- Status batch sudah `candidate_quality_reviewed_pending_freeze`; belum dibekukan.

## Yang belum dilakukan

- Pembekuan pool dan split train/validation/test.
- Pembekuan knowledge (ditunda sampai seluruh batch selesai).
- Pengukuran Laya basis untuk batch-008.
