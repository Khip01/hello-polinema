# Review LLM xkiro/deepseek/deepseek-v4.1-flash, Batch 002

> Reviewer: `xkiro/deepseek/deepseek-v4.1-flash`
>
> Tanggal review: 2026-12-07
>
> Jenis: `cross-provider same-base-model review`, bukan validasi independen penuh
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

## Deklarasi bias

| Hal | Nilai |
|---|---|
| Generator batch | `openagentic/deepseek-v4.1-flash-free` |
| Reviewer ini | `xkiro/deepseek/deepseek-v4.1-flash` |
| `generator_is_reviewer` | false |
| Review lain yang dibaca | `openagentic/deepseek-v4.1-flash-free`, self-check 2026-11-18 |

Reviewer berbeda provider dan model ID dari generator, tetapi masih satu keluarga
model `deepseek-v4.1-flash`. Review ini karena itu bukan self-check, tetapi juga
bukan validasi independen penuh. Kesalahan sistematis yang melekat pada keluarga
model ini tidak dapat dideteksi di sini.

Self-check 2026-11-18 dibaca sebagai bahan pembanding, bukan sebagai dasar
kesimpulan. Semua 80 item dinilai ulang dari `data.json` dan `knowledge/`, dan
review ini boleh menyangkal review sebelumnya. Itu dipakai pada tiga item.

Syarat objektif yang tidak boleh dilewati oleh review ini:

- Pertanyaan harus punya knowledge yang bisa menjawabnya.
- Label harus ada pada `routingTopics` knowledge yang menjawab.
- Pertanyaan yang ambigu atau tidak bisa dijawab tidak boleh lolos sebagai
  `in-scope`.

## Penilaian atas review sebelumnya

| Item | Usulan self-check 2026-11-18 | Keputusan reviewer ini |
|---|---|---|
| `candidate-102` | Ubah menjadi "Nilai apa yang dipegang Polinema sebagai kampus vokasi?" | Terima, usulan sudah diterapkan |
| `candidate-116` | Ubah menjadi "Prodi apa saja di Jurusan Teknologi Informasi Polinema?" | Terima, usulan sudah diterapkan |
| `candidate-109` | Tandai batas tipis, "letak gedung rektorat" | Tolak sebagai temuan. Catatan lama memakai teks yang sudah tidak ada |
| `candidate-130` | Tandai pengalih lemah, KIP Kuliah dan kata "mengurus" | Tolak sebagai temuan. Catatan lama memakai teks yang sudah tidak ada |
| `candidate-142` | Tandai batas tipis, "melaporkan kehilangan barang" | Tolak sebagai temuan. Catatan lama memakai teks yang sudah tidak ada |

Tiga penandaan batas tipis dari self-check lama tidak lagi berlaku, karena teksnya
sudah diganti pada rekonsiliasi 2026-11-20. Yang tersisa sebagai masalah adalah
pasangan duplikat makna yang tidak tertangkap uji leksikal, di bawah.

## Batas pemeriksaan

Yang diperiksa: kesesuaian label dengan definisi delapan area, kelayakan group
dan pasangan `confusable_with`, keterdukungan item oleh `content` dan `summary`
knowledge (bukan `tags`), kewajaran gaya bahasa, dan duplikasi makna dalam batch.

Yang tidak diperiksa: akurasi prediksi Laya, kelayakan split, dan kualitas
jawaban model generatif. Data tidak diubah. Dokumen ini hanya usulan.

## Metode dan hasil nyata

1. `npm run validate:training:batch -- batch-002`
   Hasil: `PASS`. 80 item, ID dan teks unik, 0 bentrok lintas set, 10 item per
   label, 16 hard-negative, 56 in-scope, 8 out-of-scope.
2. `npm run check:training:similarity -- batch-002`
   Hasil: 0 pasangan near-duplicate dalam batch dan 0 lintas set pada ambang
   Jaccard 0,7.
3. Uji tambahan: setiap item dipetakan ke knowledge yang disebut pada catatan
   `knowledge-coverage.json`, lalu label item dibandingkan dengan `routingTopics`
   knowledge tersebut.
4. Uji tambahan: kemiripan leksikal dalam batch pada ambang 0,4, untuk mencari
   pasangan yang lolos ambang 0,7 tetapi bermakna sama.
5. Uji tambahan: item yang memakai knowledge sama dibaca berpasangan, untuk
   mencari dua pertanyaan berbeda kata tetapi satu maksud.

## Catatan aturan yang dipakai

`confusable_with` adalah label pengalih, yaitu area yang salah dan sengaja
dibuat menarik. Ia tidak wajib ada di `routingTopics` knowledge yang menjawab.
Bukti: pada batch-001 yang sudah lolos review manusia, 10 dari 12 item
hard-negative punya `confusable_with` yang tidak muncul di `routingTopics`
knowledge, dan tetap diterima. Karena itu berkas ini tidak menuntut pengalih
punya dasar knowledge. Yang dituntut punya dasar knowledge adalah label item
`in-scope`.

## Ringkasan

| Hasil | Jumlah |
|---|---:|
| Terima | 74 |
| Usul tulis ulang | 3 |
| Usul ubah label | 1 |
| Usul ubah group | 0 |
| Usul hapus | 0 |
| Ditandai perlu keputusan | 2 |
| **Total** | **80** |

| Tingkat | Jumlah | Sifat |
|---|---:|---|
| Tinggi | 2 | label bertabrakan atau duplikat makna dengan label berbeda |
| Sedang | 3 | duplikat makna dalam label sama, dan label lawan knowledge |
| Rendah | 2 | label lawan knowledge pada item `partial` |

## Temuan

### T1. Item 120 memakai label terbalik dengan pengalihnya

`candidate-120` berbunyi "Kapan jadwal pendaftaran prodi D4 dibuka?". Item ini
berlabel `program-studi` dengan `confusable_with` `calon-mahasiswa`.

Pertanyaannya tentang jadwal pendaftaran. Knowledge yang menjawab adalah
`pendaftaran-jadwal` dan `pendaftaran-tautan-resmi`, keduanya ber-routing
`calon-mahasiswa` saja. Tidak ada knowledge ber-routing `program-studi` yang
menjawab jadwal pendaftaran.

Jadi label dan pengalihnya tertukar. Maksud utama ada di `calon-mahasiswa`,
sedangkan `program-studi` adalah area pengalih yang wajar, karena kalimatnya
menyebut "prodi D4". Usul: label menjadi `calon-mahasiswa`, `confusable_with`
menjadi `program-studi`.

### T2. Item 114 dan 125 menanyakan hal yang sama dengan label berbeda

- `candidate-114`: "Berapa lama masa studi D4 di Polinema?" label `program-studi`
- `candidate-125`: "Berapa lama masa studi Program Sarjana Terapan Polinema?" label `calon-mahasiswa`

D4 dan Sarjana Terapan adalah jenjang yang sama pada knowledge
`program-studi-sarjana-terapan`. Keduanya dijawab oleh knowledge yang sama,
yaitu masa studi 4 tahun atau 8 semester. Jaccard leksikal 0,50, di bawah ambang
0,7, sehingga lolos uji kemiripan.

Ini bukan hanya duplikat. Dua pertanyaan yang sama diberi label berbeda, sehingga
memberi sinyal latih yang bertentangan. Knowledge yang menjawab ber-routing
`program-studi` dan `akademik`, tidak memuat `calon-mahasiswa`. Usul: pertahankan
114 sebagai `program-studi`, dan tulis ulang 125 menjadi pertanyaan
`calon-mahasiswa` yang benar-benar berbeda, misalnya cara mendaftar Jalur
Mandiri, yang dijawab `pendaftaran-jalur`.

### T3. Item 142 dan 145 adalah pertanyaan yang sama

- `candidate-142`: "Kalau saya butuh Surat Bebas Tanggungan, harus lewat mana?"
- `candidate-145`: "Di mana mengurus bebas tanggungan?"

Keduanya berlabel `layanan-kampus` dan dijawab `layanan-bak-bantuan`, yaitu
melalui helpakademik.polinema.ac.id. Jaccard leksikal 0,27, lolos uji kemiripan,
tetapi maksudnya satu. Usul: tulis ulang 145 menjadi layanan lain di knowledge
yang sama, misalnya cara mengurus Surat Keterangan Lunas Administrasi.

### T4. Item 144 dan 148 adalah pertanyaan yang sama

- `candidate-144`: "Bagaimana cara mendapatkan surat keterangan aktif kuliah?"
- `candidate-148`: "Di mana saya bisa meminta Surat Keterangan Kuliah?"

Keduanya berlabel `layanan-kampus` dan dijawab `layanan-bak-akademik` melalui
siakad.polinema.ac.id. Jaccard leksikal 0,25, lolos uji kemiripan. Usul: tulis
ulang 148 menjadi layanan lain di knowledge yang sama, misalnya cara mengubah
data mahasiswa.

### T5. Item 126 berlabel `calon-mahasiswa`, knowledge yang menjawab ber-routing lain

`candidate-126` berbunyi "Aku lulusan D3 Polinema, bisa lanjut ke D4 nggak?".
Knowledge yang menjawab adalah `program-studi-diploma-tiga`, yang ber-routing
`program-studi` dan `akademik`. Tidak ada knowledge `calon-mahasiswa` yang
membahas alih jenjang D-III ke D-IV.

Pilihannya dua: ubah label menjadi `program-studi`, atau tambahkan
`calon-mahasiswa` ke `routingTopics` knowledge tersebut. Karena kalimatnya
bertanya soal melanjutkan studi, penanya adalah calon mahasiswa, tetapi kaidah
proyek menuntut label mengikuti knowledge yang menjawab. Ini perlu keputusan
peneliti, bukan reviewer.

### T6. Item 113 berlabel `program-studi`, knowledge yang menjawab ber-routing lain

`candidate-113` berbunyi "Apakah ada program studi yang bisa diikuti sambil
bekerja?". Knowledge yang menjawab adalah `akademik-jalur-program`, yaitu jalur
RPL untuk pengalaman kerja, ber-routing `akademik` dan `calon-mahasiswa`.
Knowledge `akademik-kelas-kerjasama` ber-routing `program-studi`, tetapi isinya
kelas kerja sama industri dengan ikatan dinas, bukan kuliah sambil bekerja.

Statusnya `partial`, sehingga masih boleh dipakai setelah review. Tetapi label
`program-studi` tidak didukung knowledge yang benar-benar menjawab. Perlu
keputusan peneliti: ubah label ke `akademik`, atau tambahkan `program-studi` ke
`routingTopics` knowledge tersebut.

### T7. Catatan coverage dua item memakai nama berkas, bukan ID knowledge

Catatan untuk `candidate-156` dan `candidate-158` menulis `fasilitas.json`,
bukan `kehidupan-fasilitas`. Akibatnya pemetaan otomatis ke `routingTopics`
gagal, padahal isinya ada. Ini cacat metadata di `knowledge-coverage.json`,
bukan cacat item. Perbaiki catatannya, jangan ubah item.

## Usulan keputusan per item

| ID | Usulan | Tingkat | Alasan |
|---|---|---|---|
| 120 | ubah label ke `calon-mahasiswa`, pengalih ke `program-studi` | tinggi | Jadwal pendaftaran dijawab knowledge `calon-mahasiswa`; label sekarang terbalik |
| 125 | tulis ulang menjadi pertanyaan `calon-mahasiswa` yang berbeda | tinggi | Sama dengan 114, tetapi beda label; knowledge tidak memuat `calon-mahasiswa` |
| 142 | terima | sedang | Label dan knowledge cocok; catatan lama sudah tidak berlaku |
| 145 | tulis ulang ke layanan lain di `layanan-bak-bantuan` | sedang | Duplikat makna dengan 142 |
| 144 | terima | sedang | Label dan knowledge cocok |
| 148 | tulis ulang ke layanan lain di `layanan-bak-akademik` | sedang | Duplikat makna dengan 144 |
| 126 | ubah label ke `program-studi`, atau perluas routing knowledge | sedang | Label tidak ada di `routingTopics` knowledge yang menjawab |
| 113 | ubah label ke `akademik`, atau perluas routing knowledge | rendah | Sama, pada item `partial` |
| 109 | terima | rendah | `kontak-alamat` ber-routing `profil-institusi` dan menyebut Gedung AW |
| 130 | terima | rendah | `pendaftaran-beasiswa` ber-routing `calon-mahasiswa` dan `layanan-kampus` |
| 102, 116 | terima | rendah | Usul tulis ulang lama sudah diterapkan |
| 156, 158 | terima | rendah | Perbaiki catatan coverage, bukan item |

Sisanya, 69 item, diusulkan terima tanpa catatan. Rincian mesin ada di
`llm-xkiro-deepseek-v4.1-flash.json`.

## Kendala distribusi

Validator menuntut tepat 10 item per label dan tepat 2 hard-negative per label.
Karena itu usul ubah label untuk 120 tidak bisa diterapkan sendirian. Mengubah
120 dari `program-studi` ke `calon-mahasiswa` membuat `program-studi` menjadi 9
dan `calon-mahasiswa` menjadi 11, sekaligus merusak hitungan hard-negative.
Perbaikan harus berpasangan, dan itu keputusan peneliti.

## Kesimpulan

Validasi mekanis batch 002 lulus: struktur, keunikan, dan distribusi bersih.
Masalah yang tersisa bukan pada struktur, tetapi pada dua hal. Pertama, dua item
menanyakan hal yang sama dengan label berbeda (114 dan 125), yang memberi sinyal
bertentangan. Kedua, satu item hard-negative memakai label terbalik dengan
pengalihnya (120). Selain itu ada dua pasangan duplikat makna dalam label yang
sama (142 dan 145, 144 dan 148).

Self-check lama tidak menangkap ini karena memakai teks yang kemudian diganti.
Tiga penandaan batas tipisnya juga sudah tidak berlaku.

## Keterbatasan

- Reviewer berbeda provider, tetapi satu keluarga model dengan generator.
- Uji kemiripan resmi memakai ambang 0,7 dan tidak menangkap duplikat makna
  seperti 114 dan 125.
- Penilaian duplikat makna 142/145 dan 144/148 adalah pertimbangan reviewer,
  bukan hasil skrip. Peneliti perlu memastikannya.
- Keputusan akhir tetap pada manusia.

## Berkas terkait

- Review board dan keputusan manusia: `batch-002/reviews/board.md`.
- Bentuk mesin: `batch-002/reviews/llm-xkiro-deepseek-v4.1-flash.json`.
