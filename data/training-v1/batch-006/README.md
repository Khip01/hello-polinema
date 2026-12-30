# Batch 006

Batch kandidat keenam untuk pool training `taxonomy-v1`.

## Status

```text
candidate_quality_reviewed_pending_freeze
```

Review manusia 80 dari 80 sudah selesai dan diterapkan ke `data.json` pada
2026-12-30. Batch belum dibekukan dan belum boleh dipakai untuk training sampai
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
| `program-studi` | 10 | 2 |
| `calon-mahasiswa` | 10 | 2 |
| `akademik` | 11 | 3 |
| `layanan-kampus` | 10 | 2 |
| `kehidupan-kampus` | 11 | 3 |
| `informasi-institusi` | 10 | 2 |
| `luar-topik` | 8 | 0 |

Komposisi global tetap 56 `in-scope`, 8 `out-of-scope`, dan 16 `hard-negative`.
Tiga item pindah label mengikuti keputusan peneliti: 469 dari `calon-mahasiswa`
ke `akademik` dengan pengalih `calon-mahasiswa`, 519 dari `luar-topik` ke
`calon-mahasiswa` dengan pengalih `akademik`, dan 520 dari `luar-topik` ke
`kehidupan-kampus` dengan pengalih `calon-mahasiswa`.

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

1. Kandidat dibuat oleh `commandcode/moonshotai/Kimi-K3.1-Pro` pada 2026-12-28.
2. Setiap item diberi provenance model dan alasan perubahan kandidat awal.
3. Setiap item non-`luar-topik` dipetakan ke knowledge yang subject-nya dibahas dan labelnya ada pada `routingTopics` knowledge tersebut.
4. Self-check oleh `commandcode/moonshotai/Kimi-K3.1-Pro` menerima 79 item, mengusulkan 1 rewrite (453), dan mencatat 2 batas tipis (451, 509). Karena generator dan reviewer sama, hasilnya hanya pemeriksaan konsistensi internal.
5. Review silang oleh `commandcode/deepseek/deepseek-v4.1-flash` menerima 78 item, mengusulkan 1 rewrite (453) dan 1 perubahan label (469 ke `akademik` dengan pengalih `calon-mahasiswa`), serta mencatat 6 batas tipis (451, 452, 459, 490, 500, 509).
6. Validator batch dan pemeriksaan similarity dijalankan sebagai persiapan board.
7. Board dibangun untuk review manusia.
8. Peneliti review 80 dari 80 item lewat board pada 2026-12-30: 68 item memilih `Gen`, 6 item memilih `R1` (452, 459, 469, 490, 500, 509), dan 6 item memilih `R2` (453, 460, 470, 479, 480, 510). Item 453 ditulis ulang lewat `R2` menjadi pertanyaan total jam pembelajaran. Item 469 pindah label ke `akademik` dengan pengalih `calon-mahasiswa`.
9. Keputusan awal diterapkan ke `data.json`: teks 453 dan label 469 diperbarui, provenance item diperbarui, dan `meta.human_review_applied` dicatat.
10. Setelah 15 kandidat knowledge `layanan-web` disetujui dan dipromosikan pada 2026-12-30, item 519 dan 520 direvisi: 519 pindah ke `calon-mahasiswa` dengan pengalih `akademik`, 520 pindah ke `kehidupan-kampus` dengan pengalih `calon-mahasiswa`; keduanya tetap `hard-negative` dan kini `covered` oleh knowledge baru.

## Uji silang knowledge

Coverage batch ini mencatat 72 `covered`, 0 `partial`, 0 `gap`, dan 8
`by-design`. Semua item `luar-topik` berstatus `by-design`. Teks final item 453
menanyakan total jam pembelajaran yang dijawab langsung oleh knowledge
`program-studi-sarjana-terapan`, yaitu 5.776 jam. Item 469 `covered` oleh
knowledge `akademik-jalur-program`. Item 519 `covered` oleh
`layanan-web-jalur-kuliah-pekerja`, dan item 520 `covered` oleh
`layanan-web-akomodasi-mahasiswa-internasional`; keduanya tetap `hard-negative`
untuk menguji batas label dengan pengalih yang berbeda.

## Review

- Self-check generator `commandcode/moonshotai/Kimi-K3.1-Pro` bukan review independen.
- Review silang `commandcode/deepseek/deepseek-v4.1-flash` berbeda keluarga model dari generator, meskipun keduanya diakses lewat gateway CommandCode yang sama; sifatnya rekomendasi, bukan persetujuan manusia.
- Keputusan akhir ada pada peneliti dan tercatat per item di `reviews/board-decisions.json`.
- Status batch sudah `candidate_quality_reviewed_pending_freeze`; belum dibekukan.

## Yang belum dilakukan

- Pembekuan pool dan split train/validation/test.
- Pembekuan knowledge (ditunda sampai seluruh batch selesai).
- Pengukuran Laya basis untuk batch-006.
