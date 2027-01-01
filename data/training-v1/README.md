# Training-v1

Pool data training untuk routing `taxonomy-v1`.

## Peta folder

```text
data/training-v1/
├── batch-001/            satu batch kandidat
│   ├── data.json         item data (mesin)
│   ├── README.md         status batch ini
│   └── reviews/          semua hasil review, bukan data training
│       ├── board.md       board review multi-reviewer, tempat humans memilih
│       ├── llm-sol.md     lembar review LLM (nama mengikuti reviewer)
│       └── llm-sol.json   keputusan LLM (mesin)
└── frozen/               dataset yang sudah dibekukan
```

Nama berkas review LLM mengikuti siapa yang mereview, misalnya `llm-sol.md` pada
batch-001 dan `llm-xkiro-deepseek-v4.1-flash.md` pada batch-002. Satu reviewer
satu pasang berkas, dan sebuah batch boleh punya beberapa reviewer.

## Board review

Setiap batch punya satu `reviews/board.md`. Di dalamnya ada satu tabel per
label, satu kolom per reviewer LLM, dan kolom pilihan untuk manusia.

| Kolom | Isi |
|---|---|
| `Dukungan knowledge` | Dihitung mesin: apakah label item ada pada `routingTopics` knowledge yang menjawab |
| Kolom tiap reviewer | Usulan reviewer: keputusan, usulan label, usulan teks, alasan singkat |
| `Dipilih` | Tepat satu centang per item: `Gen` untuk data apa adanya, atau salah satu reviewer |
| `Catatan` | Opsional, diisi bebas oleh peneliti |

Reviewer boleh berbeda pendapat dan boleh menyangkal reviewer lain. Yang tetap
wajib: setiap reviewer menyebut identitas modelnya, mencatat apakah dia adalah
generator, dan menyebutkan review mana yang dia baca.

```sh
npm run build:training:board -- <batch>   # bangun ulang board.md
npm run collect:training:board -- <batch>  # baca centang, tulis board-decisions.json
npm run review:board                       # board web lokal di 127.0.0.1:4310
```

Board web-nya adalah board yang sama, hanya tampilan leganya yang berbeda.
Pertanyaan dan alasan reviewer terbaca normal, checkbox benar-benar bisa diklik,
dan setiap pilihan langsung tersimpan ke `reviews/board-decisions.json`.
`reviews/board.md` lalu dibuat ulang dari file itu, jadi keduanya tidak mungkin
berbeda.

Server board hanya mendengarkan di `127.0.0.1` dan hanya menulis ke folder
`reviews/`. `data.json` tidak pernah disentuh oleh aplikasi ini.

Board web juga bisa mencari langsung ke korpus knowledge, supaya label bisa
diperiksa tanpa berpindah alat. Pencariannya membaca `knowledge/` dan bersifat
baca saja:

```sh
GET /v1/knowledge/meta                    # jumlah dokumen dan pilihan filter
GET /v1/knowledge/search?q=&routing=&topic=&ids=&pin=&limit=
GET /v1/knowledge/:id                     # dokumen penuh untuk pratinjau
```

Pencarian memakai kata kunci yang diambil dari pertanyaan item, lalu pengguna
bisa menghapus atau menambah kata kunci itu sendiri. Endpoint ini melaporkan
kata yang tidak ditemukan di korpus mana pun, jadi hasil kosong tetap jujur
dan bukan sekadar daftar kosong.

Parameter `limit=` bersama dengan `q=`. Tanpa kata kunci, `limit=` membatasi
jumlah dokumen yang dikembalikan. Default 40, maksimum 200.

Dua parameter yang perlu dipahami:

- `pin=` berisi id knowledge dari `grounding.knowledge_ids` item. Dokumen itu
  selalu dikembalikan di array `pinned`, cocok atau tidak cocok dengan kata
  kunci. Alasannya: pengguna membuka panel untuk memeriksa dokumen yang
  dipakai mesin, dan dokumen itu sering tidak memuat kata kunci pertanyaan.
- `facets` berisi seluruh nilai filter dalam cakupan, dengan angka dari hasil
  pencarian. Angka itu menjawab "berapa hasil kalau saya pilih ini", jadi
  nilainya selalu cocok dengan jumlah hasil setelah filter dipasang.

Tampilan panel knowledge:

- Semua kontrol ada di toolbar penuh lebar di atas daftar dan pratinjau, bukan
  menumpuk di kolom daftar. Daftar hasil mendapat seluruh sisa tinggi.
- Filter label dan topik adalah popover. Membukanya tidak menambah tinggi
  area hasil dan tidak menutupi daftar.
- Pemisah antara daftar dan pratinjau bisa digeser, dengan lebar 300 sampai
  560px yang disimpan di browser. Tombol "Fokus daftar" menyembunyikan
  pratinjau supaya daftar mendapat seluruh lebar.
- Jumlah hasil yang ditampilkan dan jumlah yang tidak ditampilkan disebut
  terpisah, jadi angka di layar selalu sama dengan isi daftar.
- Tanda menyala berarti dokumen itu yang sedang dipratinjau. Kalau dokumen
  yang sama muncul di bagian "Dipakai untuk label ini" dan di daftar hasil,
  kedua kartu menyala, karena keduanya menunjuk isi yang sama. Fokus
  keyboard ditandai terpisah dengan garis bawah pada judul.
- Placeholder kolom kata kunci sengaja pendek ("Kata kunci"). Instruksi
  cara pakai ada di atribut title, bukan di dalam kolom.
- Batch yang sudah divalidasi manusia terkunci secara bawaan. Tombol
  "Buka kunci" di header membukanya untuk sementara, dengan konfirmasi.
  Pilihan itu disimpan di `reviews/board-access.json`, bukan di `data.json`.
  Selama terkunci, server menolak perubahan dengan status 409 dan tidak
  menulis file apa pun.
- Batch yang punya keputusan format lama (`human.md` dan `human.json`) tetap
  memakai keputusan itu. Kalau batch seperti itu mulai diubah dari board,
  kedua format digabung: keputusan baru menang per item, keputusan lama
  mengisi sisanya. Keputusan lama tidak pernah hilang.

Tampilan mode data:

- Mode data menampilkan isi final `data.json` per batch dan tidak bisa
  mengubah apa pun.
- Kata dari pertanyaan disorot di dalam knowledge. Setiap kata punya
  warnanya sendiri, dan badge kata memakai warna yang sama, jadi keduanya
  mudah dicocokkan.
- Setiap kata di pertanyaan bisa diklik untuk menyalakan atau mematikan
  sorotannya. Sorotan yang dimatikan hilang dari knowledge tapi tetap
  kelihatan di pertanyaan.
- Knowledge yang sedang dibaca ditandai di daftar, dan tombol bukanya
  diganti menjadi label "Sedang dibuka".
- Tiga nama yang mirip diberi label eksplisit: routing label item, id
  knowledge, dan topic knowledge.
- Kotak "Cari di dalam knowledge ini" menyorot realtime tanpa kehilangan
  fokus. Enter menyimpan frasa yang diketik, termasuk yang mengandung spasi,
  sebagai sorotan tersendiri. Sorotan tersimpan ada di localStorage per batch
  dan per item, bisa dimatikan dan dihapus, dan warnanya berbeda dari sorotan
  kata pertanyaan.

`collect` hanya mencetak apa yang akan berubah. `data.json` tidak diubah
skrip mana pun tanpa persetujuan peneliti per item.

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
npm run build:training:board -- <batch>   # bangun board.md dari data + review
npm run collect:training:board -- <batch>  # baca centang, tulis board-decisions.json
```

## Batas penting

- Pilot dan evaluation set tidak boleh masuk pool training.
- Laya dipakai sebagai alat bantu analisis, bukan penentu label.
- Outlier ditandai untuk review, bukan otomatis dihapus.
- Review LLM bukan keputusan final. Keputusan akhir tetap manusia.
- `data.json` dilindungi oleh provenance per item. Setiap item yang dibuat atau
  diedit wajib mencatat pembuat, editor terakhir, reviewer terakhir, waktu,
  alasan, dan `change_log`.
- Model berbeda dari pembuat atau reviewer tidak boleh mengedit item langsung.
  Model tersebut hanya boleh membuat usulan ber-ID setelah melaporkan bukti dan
  meminta persetujuan manusia per item.
- Persetujuan terhadap self-check tidak boleh disimpulkan untuk seluruh batch.
  `board.md` dan `board-decisions.json` harus mencatat keputusan final per item
  sebelum status batch naik menjadi reviewed.

## Pengukuran Laya basis

`reviews/laya-probe.json` per batch menyimpan hasil Laya basis per item. Hasil
ini metadata, tidak masuk training. Batch-001 43/80 benar, batch-002 28/80 setelah penggantian item.
Jalankan ulang dengan `scripts/probe-training-v1-laya.ts <batch>` setelah
runlaya aktif dan `RUNLAYA_URL`, `RUNLAYA_TOKEN`, `RUNLAYA_MODEL` diatur.

## Kriteria beku knowledge

Knowledge dianggap beku hanya jika lulus kriteria wajib. Diperiksa dengan
`npm run audit:knowledge:freeze`.

Kriteria wajib:

| Kode | Kriteria | Alasan |
|---|---|---|
| K1 | Field wajib lengkap dan id unik | Tanpa metadata, item tidak bisa ditelusuri |
| K2 | `source` menunjuk halaman yang tersimpan di snapshot bertanggal | Klaim harus bisa diaudit ulang, bukan dari ingatan |
| K3 | Item `date-scoped` atau `dynamic` punya `currentInfoWarning` | Info berubah harus diberi peringatan |
| K4 | Tidak ada item yang subjeknya hanya muncul di `tags` | `tags` ditulis sendiri, bukan kutipan sumber |

Kriteria saran (ditinjau manusia, tidak menggagalkan otomatis):

| Kode | Kriteria | Alasan |
|---|---|---|
| S1 | `content` minimal 300 karakter | Item pendek biasanya menyebut kategori, bukan subjek |
| S2 | `summary` menyatakan batas cakupan dengan "Tidak memuat" | Mengurangi halusinasi lanjutan |

Kriteria cakupan yang dinilai manusia:

- Setiap label in-scope punya minimal satu item untuk tiap sub-topik di
  `CHOICE_QUESTION.criteria`.
- Tidak ada sub-topik yang hanya dijawab item `partial`.

## Peringatan: label harus punya knowledge

Dicatat 18 November 2026. Urutan kerja dibalik: knowledge dulu, label menyusul.

Knowledge runtime sudah dinaikkan dari 19 menjadi 75 item pada 18 November 2026,
sehingga ketujuh label in-scope kini punya knowledge:

| Label | Knowledge | Status label |
|---|---:|---|
| `layanan-kampus` | 21 | punya dasar |
| `akademik` | 15 | punya dasar |
| `program-studi` | 15 | punya dasar |
| `informasi-institusi` | 12 | punya dasar |
| `profil-institusi` | 12 | punya dasar |
| `kehidupan-kampus` | 10 | punya dasar |
| `calon-mahasiswa` | 11 | punya dasar |
| `luar-topik` | 0 | tanpa knowledge by design |

Jumlah knowledge bukan ukuran kelengkapan. Uji silang per 18 November 2026:

| Batch | covered | partial | gap | by-design |
|---|---:|---:|---:|---:|
| `batch-001` | 58 | 12 | 0 | 10 |
| `batch-002` | 56 | 14 | 0 | 10 |

Rinciannya di `batch-001/reviews/knowledge-coverage.md` dan
`batch-002/reviews/knowledge-coverage.md`.

Batch-001 jauh lebih tertutup karena itemnya bertanya hal umum yang sudah ada di
knowledge lama. Batch-002 bertanya hal operasional yang lebih spesifik, sehingga
banyak yang belum terjawab. Itu bukan cacat batch-002; justru pertanyaan spesifik
yang lebih berguna untuk training, asalkan knowledge-nya dilengkapi.

Gap item sudah nol di kedua batch. Sebanyak 34 item diganti dengan pertanyaan
yang subjeknya dibahas knowledge, 8 pada `batch-001` dan 26 pada `batch-002`.
Label, group, `confusable_with`, dan style tidak berubah. Sisa 26 item
berstatus partial, artinya subjeknya dibahas tetapi jawaban rincinya belum ada.
Berita tetap dikecualikan dari knowledge timeless.

Aturan `partial` dan `gap`:

- `partial` artinya subjeknya dibahas di knowledge tetapi jawaban rincinya belum
  ada. Item seperti ini tetap dipakai. Laya mengarahkan ke area yang benar, dan
  Gemini menjawab sebagian atau menawarkan opsi yang tersedia.
- `gap` artinya subjeknya tidak dibahas di knowledge mana pun. Item seperti ini
  tidak dilatih, karena tidak ada dasar untuk menentukan labelnya.
- Uji batasnya: apakah ada knowledge item yang membahas subjek yang ditanyakan,
  bukan hanya kategori induknya.
- `tags` bukan bukti. Uji hanya memakai `content` dan `summary`, karena `tags`
  ditulis saat membuat knowledge, bukan kutipan sumber.

Aturan:

- Label item training harus mengikuti area knowledge yang benar-benar menjawab
  pertanyaan itu, bukan definisi label semata.
- Pertanyaan yang jawabannya tidak ada di knowledge mana pun bukan `in-scope`.
  Statusnya ditinjau ulang, tidak dipaksa masuk label.
- Review manusia tanpa akses isi knowledge tidak memadai untuk memutuskan label.
- Label yang punya knowledge tetapi topiknya belum tercakup tetap berstatus
  sementara, sama seperti label tanpa knowledge.
- Menambah knowledge lebih murah daripada mengubah label item.

Bahan mentah situs ada di `exploration/polinema-site/` (73 snapshot, halaman
terkelompok per label). PDF `academic-regulation-2026.pdf` sudah dibaca ulang
lewat OCR dan menjadi sumber knowledge akademik.



## Isi saat ini

| Batch | Item | Status | Data |
|---|---:|---|---|
| `batch-001` | 80 | review historis selesai 2026-11-18; 9 baris teks direview ulang lewat board 2026-12-15 | `batch-001/data.json` |
| `batch-002` | 80 | review manusia selesai 2026-12-15 | `batch-002/data.json` |
| `batch-003` | 80 | review manusia selesai 2026-12-20 | `batch-003/data.json` |
| `batch-004` | 80 | review manusia selesai 2026-12-27 | `batch-004/data.json` |
| `batch-005` | 80 | review manusia selesai 2026-12-28 | `batch-005/data.json` |
| `batch-006` | 80 | review manusia selesai 2026-12-30 | `batch-006/data.json` |
| `batch-007` | 80 | review manusia selesai 2026-12-30 | `batch-007/data.json` |
| `batch-008` | 80 | review manusia selesai 2026-12-31 | `batch-008/data.json` |
| `batch-009` | 80 | review manusia selesai 2027-01-01 | `batch-009/data.json` |

Semua batch sudah berstatus `candidate_quality_reviewed_pending_freeze` dengan
`validated_by_human: true`. Belum ada dataset yang dibekukan.

## Jejak model

Setiap batch mencatat model pembuat dan model pemeriksa. Model yang dipakai
bisa berubah antar batch, jadi jejak ini bagian dari data, bukan catatan
sampingan.

Audit 20 November 2026 menemukan bahwa kedua batch baru memiliki provenance
tingkat batch. Tidak satu pun dari 160 item memiliki field provenance per item
yang diwajibkan, sehingga belum ada batch yang dapat dinyatakan selesai secara
final berdasarkan aturan baru.

| Batch | Pembuat | Pemeriksa | Jenis pemeriksaan | Pengesahan |
|---|---|---|---|---|
| `batch-001` | `xkiro/openai/gpt-6-luna` | `xkiro/openai/gpt-6.1-sol` | silang antarvarian GPT, bukan lintas keluarga | review historis 2026-11-18; 9 baris teks direview ulang lewat board, jadi 80 dari 80 sudah diputuskan |
| `batch-002` | `openagentic/deepseek-v4.1-flash-free` | `openagentic/deepseek-v4.1-flash-free` | self-check model yang sama, bukan silang | review final 80 item selesai 2026-12-15 dan sudah diterapkan ke `data.json` |

Yang perlu dibaca dari tabel ini:

- Batch-001 punya jarak antara pembuat dan pemeriksa. Batch-002 tidak.
- Self-check pada batch-002 hanya menguji konsistensi internal. Kesalahan
  sistematis yang sama pada pembuat dan pemeriksa tidak akan terdeteksi.
- Batch-002 karenanya lebih bergantung pada review manusia dibanding batch-001.
- Pergantian model antar batch wajar. Yang wajib adalah jejaknya tercatat.
- Review batch-001 merujuk sebagian teks sebelum penggantian knowledge. Sembilan
  baris itu sudah direview ulang lewat board pada 2026-12-15.
- Batch-002 punya `meta.human_review_applied` yang mencatat tanggal, siapa yang
  menyetujui, dan perubahan per item. Batch-001 belum punya catatan itu.

Nilai mentahnya ada di `meta.generated_by`, `meta.reviewed_by`, dan
`meta.review_independence` pada setiap `data.json`.
