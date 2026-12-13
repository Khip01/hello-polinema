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

## Uji silang knowledge

Per 18 November 2026: 56 covered, 14 partial, 0 gap, 10 by-design dari 80 item.
Arti status ada di `../README.md`. Item `partial` tetap dipakai karena subjeknya
dibahas knowledge. Rincian per item ada di `reviews/knowledge-coverage.md`.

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
| Terdukung | 64 |
| Label di luar routing knowledge | 6 |
| Tanpa knowledge, memang luar topik | 10 |

Enam item dengan label di luar routing knowledge adalah 109, 113, 120, 122, 125,
dan 126. Item 113 dan 126 berstatus `partial` pada catatan coverage.

## Yang belum dilakukan

- Keputusan manusia pada 80 item di `reviews/board.md`. Belum ada satu pun
  centang.
- Review silang dari model di luar keluarga `deepseek-v4.1-flash`.
- Perbaikan dua catatan coverage yang menyebut `fasilitas.json` pada item 156
  dan 158, sehingga pemetaan ke `routingTopics` gagal.
- Pengisian provenance per item.
- Pembekuan dataset dan split train/validation/test.

`meta.reviewed_by` di `data.json` masih hanya menyebut self-check 2026-11-18.
Metadata itu harus diperbarui bersama pengubahan pertama pada `data.json`, bukan
sebelumnya, karena `data.json` tidak boleh diubah tanpa persetujuan peneliti.

## Berikutnya

Buka board web dengan `npm run review:board`, lalu isi kolom pilihan per item.
Pilihan langsung tersimpan ke `reviews/board-decisions.json` dan `reviews/board.md`
dibuat ulang dari file itu.

Setelah semua item punya pilihan, jalankan `npm run collect:training:board -- batch-002`,
periksa diff yang dicetak, lalu lengkapi provenance dan bekukan pool dan split.

Alternatif tanpa browser: isi kolom `Dipilih` di `reviews/board.md` dengan tepat
satu centang per item, lalu jalankan perintah collect yang sama.
