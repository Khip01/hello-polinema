# Batch 002

Batch kandidat kedua untuk pool training `taxonomy-v1`.

## Status

```text
candidate_pending_quality_review
```

Artinya: sudah lolos validasi mekanis. Keputusan manusia atas 80 item sudah
lengkap di `reviews/board-decisions.json` dan sudah diterapkan ke `data.json`
pada 15 Desember 2026. Status batch di `data.json` belum dinaikkan ke
`candidate_quality_reviewed_pending_freeze` dan provenance per item belum
dilengkapi. Batch belum boleh dipakai untuk training.

## Isi

| Berkas | Peran |
|---|---|
| `data.json` | 80 item data kandidat (satu-satunya data training di folder ini) |
| `reviews/board.md` | Board review multi-reviewer, tempat keputusan manusia dicentang |
| `reviews/board-decisions.json` | Hasil `collect:training:board`, dibuat setelah centang diisi |
| `reviews/llm-openagentic-deepseek-v4.1-flash-free.md` | Self-check generator, 2026-11-18 |
| `reviews/llm-openagentic-deepseek-v4.1-flash-free.json` | Self-check generator dalam bentuk mesin |
| `reviews/llm-xkiro-deepseek-v4.1-flash.md` | Review silang, 2026-12-07 |
| `reviews/llm-xkiro-deepseek-v4.1-flash.json` | Review silang dalam bentuk mesin |
| `reviews/knowledge-coverage.md` | Uji silang setiap item terhadap knowledge |
| `reviews/knowledge-coverage.json` | Uji silang dalam bentuk mesin |
| `reviews/laya-probe.json` | Hasil Laya basis per item, metadata saja |

## Komposisi data

| Pemeriksaan | Jumlah |
|---|---:|
| Total item | 80 |
| `in-scope` | 56 |
| `out-of-scope` | 8 |
| `hard-negative` | 16 |
| Duplikat teks dalam batch | 0 |
| Bentrok dengan batch-001 | 0 |
| Bentrok dengan pilot/evaluation set | 0 |

Distribusi per label setelah keputusan review manusia:

| Label | Item | hard-negative |
|---|---:|---:|
| `profil-institusi` | 9 | 1 |
| `program-studi` | 8 | 1 |
| `calon-mahasiswa` | 11 | 3 |
| `akademik` | 11 | 2 |
| `layanan-kampus` | 11 | 3 |
| `kehidupan-kampus` | 10 | 2 |
| `informasi-institusi` | 10 | 2 |
| `luar-topik` | 10 | 2 |

Komposisi global tetap 56 `in-scope`, 8 `out-of-scope`, dan 16 `hard-negative`.
Validasi memakai target komposisi per batch agar komposisi hasil review ini tetap
terkunci.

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
4. Peneliti menyetujui dua usul tulis ulang pada teks awal, lalu teks sudah
   diperbarui.
5. Review manusia belum dijalankan.
6. Review silang oleh model lain dijalankan 7 Desember 2026, berbeda provider
   tetapi satu keluarga model. Bukan validasi independen penuh.
7. Sembilan belas item tanpa knowledge diganti dengan pertanyaan yang subjeknya
   dibahas knowledge, label dan group tetap.
8. Sembilan item lain dinilai ulang dengan uji ketat dan diganti karena
   subjeknya hanya muncul di `tags` atau tidak dibahas sama sekali.
9. Sebanyak 26 item berubah setelah self-check knowledge. Lembar
   `llm-openagentic-deepseek-v4.1-flash-free.md` merujuk teks lama pada
   sebagian item dan bukan keputusan untuk teks aktual.
10. Pada 20 November 2026, teks di lembar review disamakan dengan
    `data.json`, tetapi keputusan manusia tetap belum diisi.
11. Pada 7 Desember 2026, review silang dilakukan oleh
    `xkiro/deepseek/deepseek-v4.1-flash`, reviewer berbeda provider dengan
    keluarga model yang sama. Review mencabut tiga penandaan batas tipis lama
    karena teksnya sudah berganti, dan menandai dua pasangan duplikat makna
    (114 dengan 125, 142 dengan 145, 144 dengan 148) serta satu label terbalik
    (120).
12. Pada 13 Desember 2026, lembar review manusia diganti dengan
    `reviews/board.md`. Setiap reviewer LLM punya satu kolom, dan kolom
    `Dukungan knowledge` dihitung mesin dari catatan coverage. Berkas review
    dipisah per reviewer, jadi self-check generator dan review silang berdiri
    berdampingan dan boleh berbeda pendapat.
13. Pada 15 Desember 2026, keputusan manusia diterapkan ke `data.json`: item
    109 pindah label ke `layanan-kampus`, item 113 ditulis ulang dan pindah ke
    `akademik`, item 120 pindah ke `calon-mahasiswa` dengan pengalih
    `program-studi`, serta item 145 dan 148 ditulis ulang. Komposisi per label
    mengikuti keputusan itu; komposisi global tetap 56 `in-scope`, 8
    `out-of-scope`, dan 16 `hard-negative`.

## Uji silang knowledge

Per 18 November 2026: 56 covered, 14 partial, 0 gap, 10 by-design dari 80 item.
Setelah keputusan review 15 Desember 2026: 57 covered, 13 partial, 0 gap, dan
10 by-design dari 80 item. Arti status ada di `../README.md`. Item `partial`
tetap dipakai karena subjeknya dibahas knowledge. Rincian per item ada di
`reviews/knowledge-coverage.md`.

## Pengukuran Laya basis

Laya basis (`laya-base`) benar pada 28 dari 80 item (35%). Hasil per item ada di
`reviews/laya-probe.json`. Angka ini metadata, tidak masuk training.

## Catatan kualitas

Batch ini punya dua review LLM yang berdiri berdampingan di `reviews/board.md`:
self-check dari generator dan review silang dari provider berbeda. Keduanya satu
keluarga model, jadi tidak ada validasi independen lintas keluarga model di
batch ini. Kualitas batch tetap bergantung pada keputusan manusia.

Status dukungan knowledge, dihitung mesin dari catatan coverage:

| Status | Jumlah |
|---|---:|
| Terdukung | 70 |
| Label di luar routing knowledge | 0 |
| Tanpa knowledge, memang luar topik | 10 |

Sebelumnya enam item berlabel di luar routing knowledge: 109, 113, 120, 122,
125, dan 126. Item 122, 125, dan 126 selesai setelah `calon-mahasiswa`
ditambahkan ke routing knowledge program studi. Item 109, 113, dan 120 selesai
setelah keputusan review manusia diterapkan ke `data.json`.

## Yang belum dilakukan

- Review silang dari model di luar keluarga `deepseek-v4.1-flash`.
- Perbaikan dua catatan coverage yang menyebut `fasilitas.json` pada item 156
  dan 158, sehingga pemetaan ke `routingTopics` gagal.
- Pengisian provenance per item.
- Kenaikan status batch di `data.json` ke
  `candidate_quality_reviewed_pending_freeze`.
- Pembekuan dataset dan split train/validation/test.

`meta.reviewed_by` sudah memuat self-check, review silang, dan peneliti.
`meta.status` dan `meta.validated_by_human` belum diubah.

## Berikutnya

Keputusan manusia sudah lengkap 80/80 dan tersimpan di
`reviews/board-decisions.json`. Langkah berikutnya: lengkapi provenance per
item, tentukan kenaikan status batch, lalu bekukan pool dan split.
