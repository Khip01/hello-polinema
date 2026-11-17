# Batch 001

Batch kandidat pertama untuk pool training `taxonomy-v1`.

## Status

```text
candidate_quality_reviewed_pending_freeze
```

Artinya: sudah divalidasi dan direview, tetapi **belum dibekukan** dan belum
boleh dipakai untuk training.

## Isi

| Berkas | Peran |
|---|---|
| `data.json` | 80 item data kandidat (satu-satunya data training di folder ini) |
| `reviews/human.md` | Lembar review manusia yang bisa dibaca |
| `reviews/human.json` | Keputusan manusia dalam bentuk mesin |
| `reviews/llm-sol.md` | Lembar review LLM Sol |
| `reviews/llm-sol.json` | Keputusan LLM Sol dalam bentuk mesin |

## Komposisi data

| Pemeriksaan | Jumlah |
|---|---:|
| Total item | 80 |
| Item per label | 10 |
| `in-scope` | 56 |
| `out-of-scope` | 8 |
| `hard-negative` | 16 |
| Duplikat teks | 0 |
| Bentrok dengan pilot/evaluation set | 0 |

## Riwayat review

1. Kandidat dibuat oleh `xkiro/openai/gpt-6-luna`.
2. LLM Sol (`xkiro/openai/gpt-6.1-sol`) mereview 80 item: 71 diterima,
   8 ditulis ulang, 1 ubah group.
3. Peneliti menyetujui seluruh rekomendasi Sol.
4. Tiga item dipindah dari `hard-negative` ke `in-scope` karena tidak punya
   pengalih yang sah.
5. Tiga item `in-scope` dipromosikan ke `hard-negative` agar tetap dua per label.
6. Dua item ditulis ulang karena terlalu mirip evaluation set.

## Yang belum dilakukan

- Menambah batch berikutnya.
- Membekukan dataset dan membuat split train/validation/test.
- Training.

## Berikutnya

Batch ini belum cukup besar untuk training final. Pilihan yang tersedia:
menambah `batch-002`, atau membekukan batch ini lebih dulu untuk menguji
pipeline training skala kecil.
