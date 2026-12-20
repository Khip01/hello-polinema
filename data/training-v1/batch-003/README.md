# Batch 003

Batch kandidat ketiga untuk pool training `taxonomy-v1`.

## Status

```text
candidate_quality_reviewed_pending_freeze
```

Review manusia 80 dari 80 sudah selesai dan diterapkan ke `data.json` pada
2026-12-20. Batch belum dibekukan dan belum boleh dipakai untuk training sampai
pool dan split dibekukan.

## Isi

| Berkas | Peran |
|---|---|
| `data.json` | 80 item data kandidat, satu-satunya data training di folder ini |
| `reviews/board.md` | Board review multi-reviewer, tempat keputusan manusia |
| `reviews/board-decisions.json` | Keputusan manusia per item, sumber kebenaran pilihan board |
| `reviews/knowledge-coverage.json` | Pemetaan 80 item ke knowledge dalam bentuk mesin |
| `reviews/knowledge-coverage.md` | Pemetaan coverage yang dapat dibaca |
| `reviews/llm-commandcode-deepseek-v4.1-flash.json` | Review silang lintas keluarga model dalam bentuk mesin |
| `reviews/llm-commandcode-deepseek-v4.1-flash.md` | Review silang lintas keluarga model yang dapat dibaca |
| `reviews/llm-xkiro-openai-gpt-6.2-sol.json` | Self-check generator dalam bentuk mesin |
| `reviews/llm-xkiro-openai-gpt-6.2-sol.md` | Self-check generator yang dapat dibaca |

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
| `program-studi` | 10 | 2 |
| `calon-mahasiswa` | 11 | 3 |
| `akademik` | 9 | 1 |
| `layanan-kampus` | 11 | 2 |
| `kehidupan-kampus` | 10 | 2 |
| `informasi-institusi` | 9 | 2 |
| `luar-topik` | 10 | 2 |

Komposisi global tetap 56 `in-scope`, 8 `out-of-scope`, dan 16 `hard-negative`.
Tiga item pindah label mengikuti keputusan peneliti: 219 ke `calon-mahasiswa`,
239 ke `program-studi`, dan 268 ke `layanan-kampus`. Item 249 tetap
`layanan-kampus` sesuai keputusan peneliti.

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

1. Kandidat dibuat oleh `xkiro/openai/gpt-6.2-sol` pada 2026-12-20.
2. Setiap item diberi provenance model dan alasan perubahan kandidat awal.
3. Setiap item non-`luar-topik` dipetakan ke knowledge yang subject-nya dibahas dan labelnya ada pada `routingTopics` knowledge tersebut.
4. Self-check oleh `xkiro/openai/gpt-6.2-sol` menerima 80 item. Karena generator dan reviewer sama, hasilnya hanya pemeriksaan konsistensi internal.
5. Review silang oleh `commandcode/deepseek/deepseek-v4.1-flash` merekomendasikan 4 perubahan label: 219, 239, 249, dan 268.
6. Validator batch dan pemeriksaan similarity dijalankan sebagai persiapan board.
7. Peneliti review 80 dari 80 item lewat board pada 2026-12-20: 77 item memilih `Gen`, 3 item memilih `R1` (219, 239, 268). Usulan untuk 249 tidak dipakai; item 249 tetap `layanan-kampus`.
8. Keputusan diterapkan ke `data.json`: 3 item pindah label dan pengalihnya disesuaikan, provenance item diperbarui, dan `meta.human_review_applied` dicatat.

## Uji silang knowledge

Coverage batch ini mencatat 68 `covered`, 2 `partial`, 0 `gap`, dan 10
`by-design`. Item `partial` ada di label `profil-institusi` dan
`calon-mahasiswa` setelah perpindahan item 219. Semua item `luar-topik`
berstatus `by-design`.

## Review

- Self-check generator `xkiro/openai/gpt-6.2-sol` menerima 80 item dan bukan review independen.
- Review silang `commandcode/deepseek/deepseek-v4.1-flash` berasal dari provider dan keluarga model berbeda; sifatnya rekomendasi, bukan persetujuan manusia.
- Keputusan akhir ada pada peneliti dan tercatat per item di `reviews/board-decisions.json`.
- Status batch sudah `candidate_quality_reviewed_pending_freeze`; belum dibekukan.

## Yang belum dilakukan

- Pembekuan pool dan split train/validation/test.
- Pembekuan knowledge (ditunda sampai seluruh batch selesai).
- Pengukuran Laya basis untuk batch-003.
