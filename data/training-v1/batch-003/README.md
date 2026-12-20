# Batch 003

Batch kandidat ketiga untuk pool training `taxonomy-v1`.

## Status

```text
candidate_pending_quality_review
```

Batch ini telah disiapkan sebagai kandidat dan belum memperoleh keputusan manusia.
Self-check LLM berasal dari generator yang sama, sehingga bukan review independen.
Batch belum boleh dipakai untuk training.

## Isi

| Berkas | Peran |
|---|---|
| `data.json` | 80 item data kandidat, satu-satunya data training di folder ini |
| `reviews/knowledge-coverage.json` | Pemetaan 80 item ke knowledge dalam bentuk mesin |
| `reviews/knowledge-coverage.md` | Pemetaan coverage yang dapat dibaca |
| `reviews/llm-xkiro-openai-gpt-6.2-sol.json` | Self-check model dalam bentuk mesin |
| `reviews/llm-xkiro-openai-gpt-6.2-sol.md` | Self-check model yang dapat dibaca |
| `reviews/board.md` | Board yang dibuat dari data dan self-check, tempat keputusan manusia |

Tidak ada `board-decisions.json` karena review manusia belum dimulai.

## Komposisi data

| Pemeriksaan | Jumlah |
|---|---:|
| Total item | 80 |
| Item per label | 10 |
| `in-scope` | 56 |
| `out-of-scope` | 8 |
| `hard-negative` | 16 |
| Duplikat teks dalam batch | 0 |
| Bentrok dengan batch, pilot, atau evaluation set | 0 |

### Distribusi per label

| Label | Item | hard-negative |
|---|---:|---:|
| `profil-institusi` | 10 | 2 |
| `program-studi` | 10 | 2 |
| `calon-mahasiswa` | 10 | 2 |
| `akademik` | 10 | 2 |
| `layanan-kampus` | 10 | 2 |
| `kehidupan-kampus` | 10 | 2 |
| `informasi-institusi` | 10 | 2 |
| `luar-topik` | 10 | 2 |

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
5. Validator batch dan pemeriksaan similarity dijalankan sebagai persiapan board.
6. Board dibangun untuk review manusia. Keputusan manusia belum ada.

## Uji silang knowledge

Coverage batch ini mencatat 68 `covered`, 2 `partial`, 0 `gap`, dan 10 `by-design`.
Item `partial` memiliki subject yang dibahas knowledge, tetapi rincian yang diminta tidak seluruhnya tersedia. Semua item `luar-topik` berstatus `by-design`.

## Review pending

- Self-check ini bukan validasi independen dan bukan persetujuan manusia.
- `validated_by_human` tetap `false`.
- `human_review_status` tetap `not_started`.
- Peneliti perlu meninjau label, group, hard-negative, teks, coverage, dan semantic near-duplicate sebelum batch dapat dinaikkan statusnya.
- Batch belum dibekukan dan belum boleh masuk split training.
