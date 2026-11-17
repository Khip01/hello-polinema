# Batch 002

Batch kandidat kedua untuk pool training `taxonomy-v1`.

## Status

```text
candidate_pending_quality_review
```

Artinya: sudah lolos validasi mekanis, tetapi **belum direview manusia** dan
belum boleh dipakai untuk training.

## Isi

| Berkas | Peran |
|---|---|
| `data.json` | 80 item data kandidat (satu-satunya data training di folder ini) |
| `reviews/human.md` | Lembar review manusia, masih kosong |
| `reviews/human.json` | Belum ada, dibuat setelah review selesai |
| `reviews/llm-deepseek.md` | Self-check model yang sama dengan generator |
| `reviews/llm-deepseek.json` | Self-check dalam bentuk mesin |

## Komposisi data

| Pemeriksaan | Jumlah |
|---|---:|
| Total item | 80 |
| Item per label | 10 |
| `in-scope` | 56 |
| `out-of-scope` | 8 |
| `hard-negative` | 16 |
| Hard-negative per label | 2 |
| Duplikat teks dalam batch | 0 |
| Bentrok dengan batch-001 | 0 |
| Bentrok dengan pilot/evaluation set | 0 |

## Variasi bahasa

| Gaya | Item |
|---|---:|
| `formal` | 56 |
| `semi-formal` | 10 |
| `sehari-hari` | 6 |
| `telegraphic` | 4 |
| `typo` | 2 |
| `campur-jawa` | 2 |

Batch ini menambahkan gaya `typo` dan `campur-jawa` yang belum ada di
batch-001.

## Riwayat

1. Kandidat dibuat oleh `openagentic/deepseek-v4.1-flash-free`.
2. Validasi struktur dan kemiripan lulus, termasuk perbandingan dengan batch-001.
3. Self-check oleh model yang sama: 78 terima, 2 usul tulis ulang, 3 item
   bertanda batas label tipis.
4. Peneliti menyetujui dua usul tulis ulang, teks sudah diperbarui.
5. Review manusia belum dijalankan.
6. Review silang antarvarian belum dijalankan.

## Catatan kualitas

Batch ini tidak memiliki review silang. Generator dan reviewer adalah model
yang sama, sehingga self-check hanya menguji konsistensi internal. Kualitas
batch ini bergantung pada review manusia, bukan pada hasil self-check.

## Yang belum dilakukan

- Review manusia pada 80 item.
- Review silang oleh model lain.
- Pembekuan dataset dan split train/validation/test.

## Berikutnya

Isi `reviews/human.md`, lalu catat keputusan mesin di `reviews/human.json`.
