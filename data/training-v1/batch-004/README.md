# Batch 004

Batch kandidat keempat untuk pool training `taxonomy-v1`.

## Status

```text
candidate_quality_reviewed_pending_freeze
```

Review manusia 80 dari 80 sudah selesai dan diterapkan ke `data.json` pada
2026-12-27. Batch belum dibekukan dan belum boleh dipakai untuk training sampai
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
| `program-studi` | 10 | 1 |
| `calon-mahasiswa` | 7 | 1 |
| `akademik` | 10 | 1 |
| `layanan-kampus` | 13 | 5 |
| `kehidupan-kampus` | 9 | 1 |
| `informasi-institusi` | 11 | 3 |
| `luar-topik` | 10 | 2 |

Komposisi global tetap 56 `in-scope`, 8 `out-of-scope`, dan 16 `hard-negative`.
Tujuh item pindah label mengikuti keputusan peneliti: 299 ke `akademik`, 302 ke
`akademik`, 307 ke `program-studi`, 309 ke `layanan-kampus`, 319 ke
`informasi-institusi`, 320 ke `layanan-kampus`, dan 339 ke `layanan-kampus`.
Item 310 dan 340 tetap karena usulan R1 berupa `accept`; item 300 tetap
`program-studi` sesuai keputusan peneliti.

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

1. Kandidat dibuat oleh `commandcode/moonshotai/Kimi-K3.1-Pro` pada 2026-12-25.
2. Setiap item diberi provenance model dan alasan perubahan kandidat awal.
3. Setiap item non-`luar-topik` dipetakan ke knowledge yang subject-nya dibahas dan labelnya ada pada `routingTopics` knowledge tersebut.
4. Self-check oleh `commandcode/moonshotai/Kimi-K3.1-Pro` menerima 80 item. Karena generator dan reviewer sama, hasilnya hanya pemeriksaan konsistensi internal.
5. Review silang oleh `commandcode/deepseek/deepseek-v4.1-flash` menerima 73 item, mengusulkan 7 perubahan label (299, 302, 307, 309, 319, 320, 339), dan mencatat 4 batas tipis (289, 290, 310, 340).
6. Validator batch dan pemeriksaan similarity dijalankan sebagai persiapan board.
7. Peneliti review 80 dari 80 item lewat board pada 2026-12-27: 71 item memilih `Gen`, 9 item memilih `R1` (299, 302, 307, 309, 310, 319, 320, 339, 340). Tujuh item pindah label; item 310 dan 340 tetap karena R1 menerima; item 300 tetap `program-studi` sesuai keputusan peneliti.
8. Keputusan diterapkan ke `data.json`: 7 item pindah label dan pengalihnya disesuaikan, provenance item diperbarui, dan `meta.human_review_applied` dicatat.

## Uji silang knowledge

Coverage batch ini mencatat 70 `covered`, 0 `partial`, 0 `gap`, dan 10
`by-design`. Semua item `luar-topik` berstatus `by-design`. Perpindahan label
tidak mengubah status coverage karena semua label baru tetap tercakup dalam
`routingTopics` knowledge yang dirujuk.

## Review

- Self-check generator `commandcode/moonshotai/Kimi-K3.1-Pro` menerima 80 item dan bukan review independen.
- Review silang `commandcode/deepseek/deepseek-v4.1-flash` berbeda keluarga model dari generator, meskipun keduanya diakses lewat gateway CommandCode yang sama; sifatnya rekomendasi, bukan persetujuan manusia.
- Keputusan akhir ada pada peneliti dan tercatat per item di `reviews/board-decisions.json`.
- Status batch sudah `candidate_quality_reviewed_pending_freeze`; belum dibekukan.

## Yang belum dilakukan

- Pembekuan pool dan split train/validation/test.
- Pembekuan knowledge (ditunda sampai seluruh batch selesai).
- Pengukuran Laya basis untuk batch-004.
