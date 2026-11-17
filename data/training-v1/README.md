# Training-v1

Pool data training untuk routing `taxonomy-v1`.

## Peta folder

```text
data/training-v1/
├── batch-001/            satu batch kandidat
│   ├── data.json         item data (mesin)
│   ├── README.md         status batch ini
│   └── reviews/          semua hasil review, bukan data training
│       ├── human.md      lembar review manusia
│       ├── human.json    keputusan manusia (mesin)
│       ├── llm-sol.md    lembar review LLM Sol
│       └── llm-sol.json  keputusan LLM Sol (mesin)
└── frozen/               dataset yang sudah dibekukan
```

## Aturan baca

- **Data training ada di `data.json`.** Selain itu bukan data training.
- **Semua isi `reviews/` adalah catatan review**, bukan data latih.
- Satu batch satu folder. Batch berikutnya menjadi `batch-002`, `batch-003`.
- Dataset yang sudah dibekukan dipindahkan ke `frozen/`, tidak tetap di `batch-*`.

## Status yang dipakai

| Status | Arti |
|---|---|
| `candidate_pending_quality_review` | Belum direview, belum boleh dipakai |
| `candidate_quality_reviewed_pending_freeze` | Sudah direview, belum dibekukan |
| `frozen` | Dibekukan, siap dipakai sesuai split |

Hanya status `frozen` yang boleh dipakai training.

## Perintah

```bash
npm run validate:training:batch1     # struktur, label, distribusi, bentrok
npm run check:training:similarity    # kemiripan dalam batch dan ke pilot/eval
```

## Batas penting

- Pilot dan evaluation set tidak boleh masuk pool training.
- Laya dipakai sebagai alat bantu analisis, bukan penentu label.
- Outlier ditandai untuk review, bukan otomatis dihapus.
- Review LLM bukan keputusan final. Keputusan akhir tetap manusia.

## Isi saat ini

| Batch | Item | Status | Data |
|---|---:|---|---|
| `batch-001` | 80 | reviewed, belum dibekukan | `batch-001/data.json` |

Belum ada dataset yang dibekukan.
