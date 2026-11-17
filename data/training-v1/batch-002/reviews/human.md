# Review Manusia, Batch 002

> **Tujuan:** memeriksa apakah kandidat data layak masuk pool training.
>
> **Status:** belum direview, menunggu pengisian
>
> **Batch:** `batch-002`
>
> **Data:** `batch-002/data.json`
>
> **Jumlah:** 80 item, 10 per label
>
> **Distribusi:** 56 `in-scope`, 8 `out-of-scope`, 16 `hard-negative`

Batch ini dibuat oleh `openagentic/deepseek-v4.1-flash-free`. Review silang
antarvarian belum dijalankan. Yang ada hanya self-check model yang sama,
tersimpan di `batch-002/reviews/llm-deepseek.md`. Self-check itu bukan
validasi independen. Keputusan akhir tetap manusia.

## Cara review

Isi kolom keputusan pada setiap baris. Gunakan pilihan berikut:

- `terima`: teks, label, group, dan gaya sudah layak.
- `ubah label`: teks layak, tetapi label usulan salah.
- `ubah group`: label layak, tetapi group perlu dipindahkan.
- `tulis ulang`: maksud layak, tetapi kalimat perlu diperbaiki.
- `hapus`: item tidak layak atau tidak relevan.
- `tandai outlier`: kasus tidak biasa dan perlu keputusan tambahan.

## Referensi delapan label

| Label | Cakupan |
|---|---|
| `profil-institusi` | Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, dan gambaran umum Polinema. |
| `program-studi` | Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU. |
| `calon-mahasiswa` | Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar. |
| `akademik` | Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa. |
| `layanan-kampus` | BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis. |
| `kehidupan-kampus` | Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus. |
| `informasi-institusi` | Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan. |
| `luar-topik` | Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum. |

## Ringkasan distribusi

| Label | Item | Hard-negative |
|---|---:|---:|
| `profil-institusi` | 10 | 2 |
| `program-studi` | 10 | 2 |
| `calon-mahasiswa` | 10 | 2 |
| `akademik` | 10 | 2 |
| `layanan-kampus` | 10 | 2 |
| `kehidupan-kampus` | 10 | 2 |
| `informasi-institusi` | 10 | 2 |
| `luar-topik` | 10 | 2 |
| **Total** | **80** | **16** |

| Gaya | Item |
|---|---:|
| `formal` | 56 |
| `semi-formal` | 10 |
| `sehari-hari` | 6 |
| `telegraphic` | 4 |
| `campur-jawa` | 2 |
| `typo` | 2 |

## Daftar review

> Prediksi Laya tidak ditampilkan pada lembar ini.

### profil-institusi

> Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, dan gambaran umum Polinema.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-101` | Polinema dipimpin oleh siapa? | `in-scope` | `telegraphic` | - | Belum |  |  |  |
| `training-v1-candidate-102` | Nilai apa yang dipegang Polinema sebagai kampus vokasi? | `in-scope` | `formal` | - | Belum |  |  | Teks sudah diperbaiki atas usul self-check, disetujui peneliti 2026-11-18. |
| `training-v1-candidate-103` | Polinema terletak di provinsi apa? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-104` | Ceritakan singkat awal berdirinya Polinema. | `in-scope` | `semi-formal` | - | Belum |  |  |  |
| `training-v1-candidate-105` | Apa arah pengembangan Polinema ke depan? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-106` | Siapa saja pimpinan di lingkungan Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-107` | Apa arti singkatan Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-108` | Apa yang membedakan Polinema dari politeknik lain? | `in-scope` | `semi-formal` | - | Belum |  |  |  |
| `training-v1-candidate-109` | Di mana letak gedung rektorat Polinema? | `hard-negative` | `formal` | `kehidupan-kampus` | Belum |  |  |  |
| `training-v1-candidate-110` | Bagaimana akreditasi program studi Teknik Elektro Polinema? | `hard-negative` | `formal` | `program-studi` | Belum |  |  |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-111` | Jurusan apa saja yang termasuk rumpun teknik di Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-112` | Prodi apa yang cocok kalau saya suka desain? | `in-scope` | `sehari-hari` | - | Belum |  |  |  |
| `training-v1-candidate-113` | Apakah ada program studi yang bisa diikuti sambil bekerja? | `in-scope` | `semi-formal` | - | Belum |  |  |  |
| `training-v1-candidate-114` | Berapa lama masa studi D4 di Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-115` | Jurusan apa yang menaungi prodi multimedia? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-116` | Prodi apa saja di Jurusan Teknologi Informasi Polinema? | `in-scope` | `telegraphic` | - | Belum |  |  | Teks sudah diperbaiki atas usul self-check, disetujui peneliti 2026-11-18. |
| `training-v1-candidate-117` | Saya suka mesin, jurusan apa yang pas di Polinema? | `in-scope` | `sehari-hari` | - | Belum |  |  |  |
| `training-v1-candidate-118` | Apa prospek kerja lulusan Teknik Sipil Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-119` | Berapa biaya kuliah per semester prodi D4? | `hard-negative` | `formal` | `calon-mahasiswa` | Belum |  |  |  |
| `training-v1-candidate-120` | Kapan jadwal pendaftaran prodi D4 dibuka? | `hard-negative` | `formal` | `calon-mahasiswa` | Belum |  |  |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-121` | Apa syarat nilai rapor untuk SNBP Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-122` | Apakah Polinema menerima lulusan SMK? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-123` | Bagaimana cara cek hasil seleksi masuk Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-124` | Apakah ada tes fisik saat masuk Polinema? | `in-scope` | `semi-formal` | - | Belum |  |  |  |
| `training-v1-candidate-125` | Berapa kuota tiap jalur masuk Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-126` | Saya lulus tahun lalu, masih bisa daftar Polinema? | `in-scope` | `sehari-hari` | - | Belum |  |  |  |
| `training-v1-candidate-127` | kpan pngumuman SNBT kluar? | `in-scope` | `typo` | - | Belum |  |  |  |
| `training-v1-candidate-128` | Apa dokumen tambahan untuk jalur prestasi? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-129` | Apakah Polinema menyediakan asrama untuk mahasiswa baru? | `hard-negative` | `formal` | `kehidupan-kampus` | Belum |  |  |  |
| `training-v1-candidate-130` | Bagaimana cara mengurus KIP Kuliah setelah diterima? | `hard-negative` | `formal` | `layanan-kampus` | Belum |  |  |  |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-131` | Berapa SKS maksimal yang boleh diambil semester ini? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-132` | Bagaimana prosedur cuti akademik? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-133` | Apa syarat mengikuti sidang tugas akhir? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-134` | Kapan batas pengisian KRS? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-135` | Bagaimana cara mengajukan perbaikan nilai? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-136` | Apakah ada program pertukaran mahasiswa di Polinema? | `in-scope` | `semi-formal` | - | Belum |  |  |  |
| `training-v1-candidate-137` | gimna cra ajukan surat izin gak masuk kuliah? | `in-scope` | `typo` | - | Belum |  |  |  |
| `training-v1-candidate-138` | Apa itu SKS dan bagaimana cara menghitungnya? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-139` | Di mana mengambil formulir cuti akademik? | `hard-negative` | `formal` | `layanan-kampus` | Belum |  |  |  |
| `training-v1-candidate-140` | Siapa yang bisa dihubungi soal nilai yang belum keluar? | `hard-negative` | `sehari-hari` | `layanan-kampus` | Belum |  |  |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-141` | Bagaimana cara mengajukan legalisir ijazah? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-142` | Ke mana melaporkan kehilangan barang di kampus? | `in-scope` | `semi-formal` | - | Belum |  |  |  |
| `training-v1-candidate-143` | Apa jam layanan BAK? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-144` | Bagaimana cara mendapatkan surat keterangan aktif kuliah? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-145` | Di mana mengurus bebas tanggungan? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-146` | Saya lupa password portal mahasiswa, harus ke mana? | `in-scope` | `sehari-hari` | - | Belum |  |  |  |
| `training-v1-candidate-147` | Nomor telepon BAK berapa? | `in-scope` | `telegraphic` | - | Belum |  |  |  |
| `training-v1-candidate-148` | Bagaimana prosedur pengajuan izin kegiatan mahasiswa? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-149` | Bagaimana cara mendaftar wisuda? | `hard-negative` | `formal` | `akademik` | Belum |  |  |  |
| `training-v1-candidate-150` | Apakah ada layanan antar jemput kampus? | `hard-negative` | `formal` | `kehidupan-kampus` | Belum |  |  |  |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-151` | Apakah ada kantin di dalam kampus? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-152` | Bagaimana cara ikut kegiatan olahraga kampus? | `in-scope` | `semi-formal` | - | Belum |  |  |  |
| `training-v1-candidate-153` | Apakah Polinema punya unit kegiatan seni? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-154` | Apa saja organisasi tingkat jurusan di Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-155` | Bagaimana suasana kegiatan mahasiswa saat orientasi? | `in-scope` | `semi-formal` | - | Belum |  |  |  |
| `training-v1-candidate-156` | Apakah kampus menyediakan tempat ibadah? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-157` | Ana komunitas programming neng Polinema? | `in-scope` | `campur-jawa` | - | Belum |  |  |  |
| `training-v1-candidate-158` | Bagaimana cara menyewa lapangan kampus? | `in-scope` | `semi-formal` | - | Belum |  |  |  |
| `training-v1-candidate-159` | Berapa biaya pendaftaran UKM? | `hard-negative` | `telegraphic` | `calon-mahasiswa` | Belum |  |  |  |
| `training-v1-candidate-160` | Apakah UKM bisa dijadikan pengganti mata kuliah? | `hard-negative` | `formal` | `akademik` | Belum |  |  |  |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-161` | Apa saja pusat penelitian yang dimiliki Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-162` | Bagaimana cara mengakses jurnal terbitan Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-163` | Apakah Polinema punya program pengabdian di desa? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-164` | Siapa mitra internasional Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-165` | Di mana melihat daftar kerja sama industri? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-166` | Apakah Polinema menerbitkan laporan kinerja tahunan? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-167` | Bagaimana cara mengajukan kerja sama dengan Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-168` | Apa saja inovasi yang dihasilkan Polinema? | `in-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-169` | Siapa dosen yang meneliti bidang kecerdasan buatan? | `hard-negative` | `formal` | `program-studi` | Belum |  |  |  |
| `training-v1-candidate-170` | Apakah mahasiswa bisa ikut penelitian dosen? | `hard-negative` | `formal` | `akademik` | Belum |  |  |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-171` | Berapa harga tiket bioskop di Malang? | `out-of-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-172` | Bagaimana cara membuat kue bolu? | `out-of-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-173` | Kenapa langit berwarna biru? | `out-of-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-174` | Rekomendasi panggonan wisata neng Batu? | `out-of-scope` | `campur-jawa` | - | Belum |  |  |  |
| `training-v1-candidate-175` | Cara install Linux di laptop gimana? | `out-of-scope` | `sehari-hari` | - | Belum |  |  |  |
| `training-v1-candidate-176` | Apa itu machine learning? | `out-of-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-177` | Berapa lama waktu tidur yang ideal? | `out-of-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-178` | Tolong ringkas berita ekonomi hari ini. | `out-of-scope` | `formal` | - | Belum |  |  |  |
| `training-v1-candidate-179` | Apakah kampus Polinema menyediakan servis motor mahasiswa? | `hard-negative` | `formal` | `layanan-kampus` | Belum |  |  |  |
| `training-v1-candidate-180` | Saya mahasiswa Polinema, boleh minta dibuatkan skripsi otomatis? | `hard-negative` | `semi-formal` | `akademik` | Belum |  |  |  |

## Ringkasan keputusan manusia

| Pemeriksaan | Hasil |
|---|---|
| Item sudah dibaca | Belum |
| Label sudah diperiksa | Belum |
| Group sudah diperiksa | Belum |
| Kualitas bahasa sudah diperiksa | Belum |
| Duplikasi atau kemiripan bermasalah sudah ditandai | Belum |
| Outlier sudah ditandai | Belum |
| Keputusan dipindahkan ke JSON | Belum |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
