# Batch 001

Batch kandidat pertama untuk pool training `taxonomy-v1`.

## Status

```text
candidate_quality_reviewed_pending_freeze
```

Artinya: sudah divalidasi dan direview, tetapi **belum dibekukan** dan belum
boleh dipakai untuk training.

Catatan rekonsiliasi 20 November 2026: review manusia historis tersimpan di
`reviews/human.json`, tetapi 8 item kemudian diganti setelah uji knowledge dan
1 baris lembar review berbeda dari data kandidat. Sebanyak 9 baris pada
`reviews/human.md` kini ditandai perlu review ulang. Status review saat ini
tidak boleh dianggap final untuk teks yang berubah.

## Isi

| Berkas | Peran |
|---|---|
| `data.json` | 80 item data kandidat (satu-satunya data training di folder ini) |
| `reviews/human.md` | Lembar review manusia yang bisa dibaca |
| `reviews/human.json` | Keputusan manusia dalam bentuk mesin |
| `reviews/llm-sol.md` | Lembar review LLM Sol |
| `reviews/llm-sol.json` | Keputusan LLM Sol dalam bentuk mesin |
| `reviews/knowledge-coverage.md` | Uji silang setiap item terhadap knowledge |
| `reviews/knowledge-coverage.json` | Uji silang dalam bentuk mesin |
| `reviews/laya-probe.json` | Hasil Laya basis per item, metadata saja |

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
7. Enam item tanpa knowledge diganti dengan pertanyaan yang subjeknya dibahas
   knowledge: `009`, `029`, `063`, `065`, `066`, `067`.
8. Dua item dinilai ulang dengan uji ketat dan diganti karena subjeknya tidak
   dibahas di knowledge mana pun: `034`, `059`.
9. Tujuh item jurusan diarahkan ulang ke halaman jurusan masing-masing pada
   18 November 2026, dan isinya diperkaya daftar program studi.
10. Delapan item diganti setelah uji knowledge. Rekonsiliasi terhadap review
    manusia historis belum selesai untuk teks yang sekarang.

## Uji silang knowledge

Per 18 November 2026: 58 covered, 12 partial, 0 gap, 10 by-design dari 80 item.
Arti status ada di `../README.md`. Item `partial` tetap dipakai karena subjeknya
dibahas knowledge. Rincian per item ada di `reviews/knowledge-coverage.md`.

## Pengukuran Laya basis

Laya basis (`laya-base`) benar pada 43 dari 80 item (53,75%). Hasil per item ada
di `reviews/laya-probe.json`, termasuk prediksi, confidence, dan probabilitas
semua label. Angka ini metadata, tidak masuk training.

## Yang belum dilakukan

- Menambah batch berikutnya.
- Membekukan dataset dan membuat split train/validation/test.
- Training.

## Berikutnya

Selesaikan review ulang 9 baris yang berubah, lengkapi provenance per item,
lalu bekukan knowledge, pool, dan split train/validation/test sebelum training.
