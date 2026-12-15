# Board Review, batch-002

> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.
>
> **Batch:** `batch-002`
>
> **Data:** `batch-002/data.json`
>
> **Jumlah:** 80 item
>
> **Generator:** `openagentic/deepseek-v4.1-flash-free`

Setiap reviewer LLM punya satu kolom. Kolom reviewer boleh berbeda pendapat dan boleh menyangkal reviewer lain. Kolom `Dukungan knowledge` dihitung mesin, bukan opini reviewer.

## Reviewer

| Kode | Identitas model | Tanggal | Jenis review | Self-check? |
|---|---|---|---|---|
| `R1` | `openagentic/deepseek-v4.1-flash-free` | 2026-11-18 | same-model self-check | ya, ini generatornya sendiri |
| `R2` | `xkiro/deepseek/deepseek-v4.1-flash` | 2026-12-07 | cross-provider same-base-model review | tidak |

## Cara mengisi

Pada kolom `Dipilih`, centang **tepat satu** sumber untuk setiap item. Sumbernya:

- `Gen`: pakai data.json apa adanya, tanpa perubahan reviewer.
- `R1`: pakai usulan reviewer pada kolomnya.
- `R2`: pakai usulan reviewer pada kolomnya.

Tidak ada centang berarti belum diputuskan. Dua centang pada satu baris adalah kesalahan, bukan pilihan ambigu. Kolom `Catatan` opsional, diisi bebas oleh peneliti.

Usulan keputusan tiap reviewer mengikuti daftar berikut.

- `terima`: teks, label, group, dan gaya sudah layak.
- `tulis ulang`: maksud layak, tetapi kalimat perlu diperbaiki.
- `ubah label`: teks layak, tetapi label usulan salah.
- `ubah group`: label layak, tetapi group perlu dipindahkan.
- `hapus`: item tidak layak atau tidak relevan.
- `tandai outlier`: kasus tidak biasa dan perlu keputusan tambahan.

## Aturan review

- Reviewer wajib menyebut identitas modelnya sendiri dan mencatat apakah dia adalah generator.
- Reviewer yang membaca review lain wajib mencatat review mana yang dia baca, dan reviewnya tetap harus objektif serta boleh menyangkal.
- Tidak ada yang boleh dinyatakan benar hanya karena reviewer sebelumnya menyetujui. Setiap reviewer menilai ulang dari `data.json` dan `knowledge/`.
- Syarat objektif yang tidak boleh dilewati: pertanyaan harus punya knowledge yang bisa menjawab, dan label harus ada pada `routingTopics` knowledge tersebut. Pertanyaan yang ambigu atau tidak bisa dijawab tidak boleh lolos sebagai `in-scope`.
- Keputusan akhir tetap milik peneliti.

## Ringkasan

| Sumber | Item | terima | tulis ulang | ubah label | ubah group | hapus | tandai outlier |
|---|---:|---:|---:|---:|---:|---:|---:|
| Dukungan knowledge | 80 | 0 | 0 | 0 | 0 | 0 | 10 |

| Pemeriksaan | Hasil |
|---|---|
| Item sudah diputuskan | 80 dari 80 |
| Item belum diputuskan | 0 |
| Item perlu perhatian | 10 |

## Daftar review
>
> Prediksi Laya tidak ditampilkan pada lembar ini.

### profil-institusi

> Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, dan gambaran umum Polinema.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-101` | Polinema dipimpin oleh siapa? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-102` | Nilai apa yang dipegang Polinema sebagai kampus vokasi? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-103` | Polinema terletak di provinsi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-104` | Ceritakan singkat awal berdirinya Polinema. | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-105` | Apa arah pengembangan Polinema ke depan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-106` | Siapa saja pimpinan di lingkungan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-107` | Siapa Direktur Polinema saat ini? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-108` | Polinema punya berapa jurusan dan prodi sih? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-110` | Bagaimana akreditasi prodi Teknologi Kimia Industri Polinema? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-109` | Di gedung mana Unit Layanan Akademik Polinema berada? | `hard-negative` | `formal` | `kehidupan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Saya cek barusan di knowledge label profil-institusi gaada, benar ini label nya salah |
| `training-v1-candidate-141` | Bagaimana cara mengajukan legalisir ijazah? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-142` | Kalau saya butuh Surat Bebas Tanggungan, harus lewat mana? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-143` | Ke mana mahasiswa bisa menanyakan informasi beasiswa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-144` | Bagaimana cara mendapatkan surat keterangan aktif kuliah? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-145` | Bagaimana cara mengurus Surat Keterangan Lunas Administrasi? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-146` | Kalau saya butuh bantuan teknis sistem informasi kampus, hubungi siapa? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-147` | Nomor telepon BAK berapa? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-148` | Bagaimana cara mengubah data mahasiswa melalui SIAKAD? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-149` | Bagaimana cara mendaftar wisuda? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-150` | Apakah Polinema punya layanan bursa kerja untuk alumni? | `hard-negative` | `formal` | `kehidupan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-111` | Jurusan apa saja yang termasuk rumpun teknik di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-112` | Prodi apa yang cocok kalau saya suka desain? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-114` | Berapa lama masa studi D4 di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-115` | Jurusan apa yang menaungi prodi multimedia? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-116` | Prodi apa saja di Jurusan Teknologi Informasi Polinema? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-117` | Saya suka mesin, jurusan apa yang pas di Polinema? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-118` | Apa prospek kerja lulusan Teknik Sipil Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-119` | Apakah mahasiswa D4 menempuh Praktek Kerja Lapangan di semester akhir? | `hard-negative` | `formal` | `calon-mahasiswa` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-113` | Apakah pengalaman kerja bisa diakui sebagai capaian pembelajaran lewat RPL di Polinema? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] | kalo menurut saya, misal pertanyaannya tidak ada jawabannya di knowledge maka di perbarui saja pertanyaannya dan juga label nya. |
| `training-v1-candidate-131` | Berapa SKS maksimal yang boleh diambil semester ini? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-132` | Bagaimana prosedur cuti akademik? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-133` | Apa syarat mengikuti sidang tugas akhir? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-134` | Kapan batas pengisian KRS? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-135` | Bagaimana cara mengajukan perbaikan nilai? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-136` | Apakah ada program pertukaran mahasiswa di Polinema? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-137` | gimna cra ajukan surat izin gak masuk kuliah? | `in-scope` | `typo` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-138` | Apa itu SKS dan bagaimana cara menghitungnya? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-139` | Di mana mengambil formulir cuti akademik? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-140` | Siapa yang bisa dihubungi soal nilai yang belum keluar? | `hard-negative` | `sehari-hari` | `layanan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-120` | Kapan jadwal pendaftaran prodi D4 dibuka? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] | Benar, saya setuju dengan Reviewer 2. |
| `training-v1-candidate-121` | Apakah mahasiswa asing bisa kuliah di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-122` | Polinema punya program Diploma IV juga, ya? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-123` | Bagaimana cara cek hasil seleksi masuk Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-124` | Kalau saya ikut kelas internasional, tugas akhirnya pakai bahasa apa? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-125` | Berapa lama masa studi Program Sarjana Terapan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Apa yang salah dengan ini? saya rasa ini baik baik saja? |
| `training-v1-candidate-126` | Aku lulusan D3 Polinema, bisa lanjut ke D4 nggak? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Apa yang salah dengan ini? saya rasa ini baik baik saja? |
| `training-v1-candidate-127` | kpan pngumuman SNBT kluar? | `in-scope` | `typo` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-128` | Dokumen apa saja yang diperlukan untuk mendaftar Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-129` | Apakah ada kuota untuk penerima beasiswa Polinema? | `hard-negative` | `formal` | `kehidupan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-130` | Beasiswa apa saja yang rutin diberikan Polinema setiap tahun? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-151` | Apakah ada kantin di dalam kampus? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-152` | Bagaimana cara ikut kegiatan olahraga kampus? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-153` | Apakah Polinema punya unit kegiatan seni? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-154` | Apa saja organisasi tingkat jurusan di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-155` | UKM kerohanian apa aja yang ada di Polinema? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-156` | Apakah kampus menyediakan tempat ibadah? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-157` | Ana UKM olahraga neng Polinema? | `in-scope` | `campur-jawa` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-158` | Bagaimana cara menyewa lapangan kampus? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-159` | UKM seni dan budaya apa yang bisa diikuti mahasiswa baru Polinema? | `hard-negative` | `telegraphic` | `calon-mahasiswa` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-160` | Apakah UKM bisa dijadikan pengganti mata kuliah? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-161` | Apa visi Satuan Pengawasan Intern Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-162` | Bagaimana cara mengakses jurnal terbitan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-163` | Apakah Polinema punya program pengabdian di desa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-164` | Siapa mitra internasional Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-165` | Bentuk kerja sama apa yang bisa diambil industri dengan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-166` | Apakah Polinema menerbitkan laporan kinerja tahunan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-167` | Bagaimana cara mengajukan kerja sama dengan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-168` | Apakah laporan keuangan Polinema dipublikasikan per semester? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-169` | UPT apa yang mengelola penelitian dan pengabdian di Polinema? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-170` | Skema PKM Hibah apa saja yang dikelola Polinema? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-171` | Berapa harga tiket bioskop di Malang? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-172` | Bagaimana cara membuat kue bolu? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-173` | Kenapa langit berwarna biru? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-174` | Rekomendasi panggonan wisata neng Batu? | `out-of-scope` | `campur-jawa` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-175` | Cara install Linux di laptop gimana? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-176` | Apa itu machine learning? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-177` | Berapa lama waktu tidur yang ideal? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-178` | Tolong ringkas berita ekonomi hari ini. | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-179` | Apakah kampus Polinema menyediakan servis motor mahasiswa? | `hard-negative` | `formal` | `layanan-kampus` | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-180` | Saya mahasiswa Polinema, boleh minta dibuatkan skripsi otomatis? | `hard-negative` | `semi-formal` | `akademik` | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
