# Batch 005

Batch kandidat kelima untuk pool training `taxonomy-v1`.

## Status

```text
candidate_quality_reviewed_pending_freeze
```

Review manusia 80 dari 80 sudah selesai dan diterapkan ke `data.json` pada
2026-12-28. Batch belum dibekukan dan belum boleh dipakai untuk training sampai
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
| `profil-institusi` | 10 | 2 |
| `program-studi` | 11 | 2 |
| `calon-mahasiswa` | 8 | 1 |
| `akademik` | 10 | 2 |
| `layanan-kampus` | 12 | 3 |
| `kehidupan-kampus` | 9 | 2 |
| `informasi-institusi` | 10 | 2 |
| `luar-topik` | 10 | 2 |

Komposisi global tetap 56 `in-scope`, 8 `out-of-scope`, dan 16 `hard-negative`.
Tiga item pindah label mengikuti keputusan peneliti: 388 ke `program-studi`,
389 ke `layanan-kampus` dengan pengalih `calon-mahasiswa`, dan 417 ke
`layanan-kampus`. Item 390 dan 438 memilih R1 tetapi tetap karena R1 berupa
`accept`.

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

1. Kandidat dibuat oleh `commandcode/moonshotai/Kimi-K3.1-Pro` pada 2026-12-27.
2. Setiap item diberi provenance model dan alasan perubahan kandidat awal.
3. Setiap item non-`luar-topik` dipetakan ke knowledge yang subject-nya dibahas dan labelnya ada pada `routingTopics` knowledge tersebut.
4. Self-check oleh `commandcode/moonshotai/Kimi-K3.1-Pro` menerima 78 item dan mengusulkan 2 perubahan label (388, 417). Karena generator dan reviewer sama, hasilnya hanya pemeriksaan konsistensi internal.
5. Review silang oleh `commandcode/deepseek/deepseek-v4.1-flash` menerima 79 item, mengusulkan 1 perubahan label (389), mencatat 4 batas tipis, dan mempertahankan 388 serta 417 dengan catatan.
6. Validator batch dan pemeriksaan similarity dijalankan sebagai persiapan board.
7. Peneliti review 80 dari 80 item lewat board pada 2026-12-28: 75 item memilih `Gen`, 3 item memilih `R1` (389, 390, 438), dan 2 item memilih `R2` (388, 417). Tiga item pindah label: 388 ke `program-studi`, 389 ke `layanan-kampus` dengan pengalih `calon-mahasiswa`, dan 417 ke `layanan-kampus`. Item 390 dan 438 tetap karena reviewer menerima.
8. Keputusan diterapkan ke `data.json`: 3 item pindah label, pengalih item 389 disesuaikan, provenance item diperbarui, dan `meta.human_review_applied` dicatat.

## Uji silang knowledge

Coverage batch ini mencatat 70 `covered`, 0 `partial`, 0 `gap`, dan 10
`by-design`. Semua item `luar-topik` berstatus `by-design`. Perpindahan label
tidak mengubah status coverage karena semua label baru tetap tercakup dalam
`routingTopics` knowledge yang dirujuk.

## Review

- Self-check generator `commandcode/moonshotai/Kimi-K3.1-Pro` menerima 78 item dan bukan review independen.
- Review silang `commandcode/deepseek/deepseek-v4.1-flash` berbeda keluarga model dari generator, meskipun keduanya diakses lewat gateway CommandCode yang sama; sifatnya rekomendasi, bukan persetujuan manusia.
- Keputusan akhir ada pada peneliti dan tercatat per item di `reviews/board-decisions.json`.
- Status batch sudah `candidate_quality_reviewed_pending_freeze`; belum dibekukan.

## Yang belum dilakukan

- Pembekuan pool dan split train/validation/test.
- Pembekuan knowledge (ditunda sampai seluruh batch selesai).
- Pengukuran Laya basis untuk batch-005.
