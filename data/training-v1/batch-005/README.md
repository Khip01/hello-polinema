# Batch 005

Batch kandidat kelima untuk pool training `taxonomy-v1`.

## Status

```text
candidate_pending_quality_review
```

Batch ini telah disiapkan sebagai kandidat dan belum memperoleh keputusan manusia.
Self-check LLM berasal dari generator yang sama, sehingga bukan review independen.
Review silang lintas keluarga model sudah tersedia sebagai usulan. Batch belum
boleh dipakai untuk training.

## Isi

| Berkas | Peran |
|---|---|
| `data.json` | 80 item data kandidat, satu-satunya data training di folder ini |
| `reviews/knowledge-coverage.json` | Pemetaan 80 item ke knowledge dalam bentuk mesin |
| `reviews/knowledge-coverage.md` | Pemetaan coverage yang dapat dibaca |
| `reviews/llm-commandcode-moonshotai-kimi-k3.1-pro.json` | Self-check generator dalam bentuk mesin |
| `reviews/llm-commandcode-moonshotai-kimi-k3.1-pro.md` | Self-check generator yang dapat dibaca |
| `reviews/llm-commandcode-deepseek-v4.1-flash.json` | Review silang lintas keluarga model dalam bentuk mesin |
| `reviews/llm-commandcode-deepseek-v4.1-flash.md` | Review silang lintas keluarga model yang dapat dibaca |
| `reviews/board.md` | Board yang dibuat dari data dan review, tempat keputusan manusia |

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

1. Kandidat dibuat oleh `commandcode/moonshotai/Kimi-K3.1-Pro` pada 2026-12-27.
2. Setiap item diberi provenance model dan alasan perubahan kandidat awal.
3. Setiap item non-`luar-topik` dipetakan ke knowledge yang subject-nya dibahas dan labelnya ada pada `routingTopics` knowledge tersebut.
4. Self-check oleh `commandcode/moonshotai/Kimi-K3.1-Pro` menerima 78 item dan mengusulkan 2 perubahan label (388, 417). Karena generator dan reviewer sama, hasilnya hanya pemeriksaan konsistensi internal.
5. Review silang oleh `commandcode/deepseek/deepseek-v4.1-flash` menerima 79 item, mengusulkan 1 perubahan label (389), mencatat 4 batas tipis, dan mempertahankan 388 serta 417 dengan catatan.
6. Validator batch dan pemeriksaan similarity dijalankan sebagai persiapan board.
7. Board dibangun untuk review manusia. Keputusan manusia belum ada.

## Uji silang knowledge

Coverage batch ini mencatat 70 `covered`, 0 `partial`, 0 `gap`, dan 10
`by-design`. Semua item `luar-topik` berstatus `by-design`.

## Review pending

- Self-check ini bukan validasi independen dan bukan persetujuan manusia.
- Review silang lintas keluarga model adalah usulan, bukan persetujuan manusia.
- `validated_by_human` tetap `false`.
- `human_review_status` tetap `not_started`.
- Peneliti perlu meninjau label, group, hard-negative, teks, coverage, dan semantic near-duplicate sebelum batch dapat dinaikkan statusnya.
- Batch belum dibekukan dan belum boleh masuk split training.
