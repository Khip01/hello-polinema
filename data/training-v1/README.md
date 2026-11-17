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
│       ├── llm-sol.md    lembar review LLM (nama mengikuti reviewer)
│       └── llm-sol.json  keputusan LLM (mesin)
└── frozen/               dataset yang sudah dibekukan
```

Nama berkas review LLM mengikuti siapa yang mereview, misalnya `llm-sol.md`
pada batch-001 dan `llm-deepseek.md` pada batch-002. Hanya ada satu pasang
berkas review LLM per batch, apa pun nama reviewer-nya.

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
| `batch-002` | 80 | belum direview manusia | `batch-002/data.json` |

Belum ada dataset yang dibekukan.

## Jejak model

Setiap batch mencatat model pembuat dan model pemeriksa. Model yang dipakai
bisa berubah antar batch, jadi jejak ini bagian dari data, bukan catatan
sampingan.

| Batch | Pembuat | Pemeriksa | Jenis pemeriksaan | Pengesahan |
|---|---|---|---|---|
| `batch-001` | `xkiro/openai/gpt-6-luna` | `xkiro/openai/gpt-6.1-sol` | silang antarvarian GPT, bukan lintas keluarga | peneliti, 2026-11-18 |
| `batch-002` | `openagentic/deepseek-v4.1-flash-free` | `openagentic/deepseek-v4.1-flash-free` | self-check model yang sama, bukan silang | peneliti, 2026-11-18 |

Yang perlu dibaca dari tabel ini:

- Batch-001 punya jarak antara pembuat dan pemeriksa. Batch-002 tidak.
- Self-check pada batch-002 hanya menguji konsistensi internal. Kesalahan
  sistematis yang sama pada pembuat dan pemeriksa tidak akan terdeteksi.
- Batch-002 karenanya lebih bergantung pada review manusia dibanding batch-001.
- Pergantian model antar batch wajar. Yang wajib adalah jejaknya tercatat.

Nilai mentahnya ada di `meta.generated_by`, `meta.reviewed_by`, dan
`meta.review_independence` pada setiap `data.json`.
