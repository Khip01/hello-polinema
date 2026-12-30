# Board Review, batch-006

> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.
>
> **Batch:** `batch-006`
>
> **Data:** `batch-006/data.json`
>
> **Jumlah:** 80 item
>
> **Generator:** `commandcode/moonshotai/Kimi-K3.1-Pro`

Setiap reviewer LLM punya satu kolom. Kolom reviewer boleh berbeda pendapat dan boleh menyangkal reviewer lain. Kolom `Dukungan knowledge` dihitung mesin, bukan opini reviewer.

## Reviewer

| Kode | Identitas model | Tanggal | Jenis review | Self-check? |
|---|---|---|---|---|
| `R1` | `commandcode/deepseek/deepseek-v4.1-flash` | 2026-12-28 | cross-family LLM review | tidak |
| `R2` | `commandcode/moonshotai/Kimi-K3.1-Pro` | 2026-12-28 | same-model self-check | ya, ini generatornya sendiri |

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
| Dukungan knowledge | 80 | 0 | 0 | 0 | 0 | 0 | 0 |

| Pemeriksaan | Hasil |
|---|---|
| Item sudah diputuskan | 80 dari 80 |
| Item belum diputuskan | 0 |
| Item perlu perhatian | 0 |

## Daftar review
>
> Prediksi Laya tidak ditampilkan pada lembar ini.

### profil-institusi

> Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, dan gambaran umum Polinema.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-441` | Nomor Induk Kepegawaian Direktur Polinema yang tercantum pada sambutan resmi adalah berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-442` | Organ Polinema apa yang mengawasi kebebasan akademik dan otonomi keilmuan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-443` | Dalam tujuan institusi, penelitian terapan dan pengabdian Polinema diharapkan mendorong proses apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-444` | Target Renstra Polinema untuk pemeringkatan perguruan tinggi nasional adalah mencapai posisi seperti apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-445` | Cikal bakal Polinema pada 1979 adalah program pendidikan bidang apa di Universitas Brawijaya ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-446` | Kenapa lokasi kampus utama Polinema dibilang mudah dijangkau pakai transportasi umum? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-447` | Selain Direktur dan wakil direktur, jabatan apa yang disebut dalam struktur pimpinan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-448` | Politeknik Universitas Brawijaya pada 1991 memiliki berapa jurusan? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-449` | Dalam struktur pimpinan yang menggunakan istilah Pembantu Direktur, bidang tugas Pembantu Direktur I dan II Polinema apa saja? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-450` | Nama Kementerian Pendidikan Tinggi, Sains, dan Teknologi pada profil Polinema ditemukan pada kop dokumen apa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-451` | Laporan Akhir mahasiswa Program Diploma III Polinema dikerjakan pada semester berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-452` | Program alih jenjang dari Diploma III ke Diploma IV di Polinema berlangsung berapa semester ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |
| `training-v1-candidate-453` | Berapa total jam pembelajaran yang harus diselesaikan mahasiswa Program Sarjana Terapan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-454` | D-III Teknologi Pemeliharaan Pesawat Udara Polinema berada di bawah jurusan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-455` | Program studi kearsipan apa yang tersedia di Jurusan Administrasi Niaga Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-456` | PSDKU Lumajang dibuka berdasarkan Keputusan Menteri Pendidikan dan Kebudayaan nomor berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-457` | Prodi Kelas Internasional untuk bidang konstruksi di Polinema adalah apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-458` | Program Double Degree pola 3+1 neng Polinema iku kerja sama karo kampus endi? | `in-scope` | `campur-jawa` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-459` | lulusan Kelas GMF dpt srtifikat apa slain ijazah D3? | `hard-negative` | `typo` | `akademik` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |
| `training-v1-candidate-460` | PSDKU Pamekasan didirikan Polinema melalui kerja sama dengan pihak pemerintah apa? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-461` | Berkas hasil seleksi pada snapshot halaman Pengumuman SPMB Polinema tercatat berasal dari tahun berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-462` | Selain magang dan pertukaran, kesempatan apa lagi yang dapat diikuti mahasiswa Kelas Internasional di luar negeri? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-463` | Kalau angka UKT tidak ada di halaman penerimaan, calon mahasiswa bisa cek ke mana lagi? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-464` | Pemberian beasiswa di Polinema dilakukan secara rutin dengan frekuensi waktu bagaimana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-465` | Tujuan Kelas Internasional Polinema bagi siswa lokal adalah memberi pengakuan dalam lingkup apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-466` | Beasiswa PPA dan Afirmasi termasuk daftar bantuan pada urusan bidang apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-467` | Pengumuman SPMB Polinema mencantumkan unduhan hasil seleksi untuk dua program internasional apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-468` | Pendanaan beasiswa Polinema dari pemerintah disalurkan dalam bentuk dana apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-470` | Apakah halaman penerimaan Polinema mencantumkan ambang nilai rapor bagi pendaftar? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-469` | Jalur RPL Polinema dapat mengakui capaian dari pengalaman kerja serta pendidikan dalam tiga bentuk apa? | `hard-negative` | `formal` | `calon-mahasiswa` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |
| `training-v1-candidate-471` | Mahasiswa yang tidak melakukan daftar ulang setelah masa cuti berakhir akan dinyatakan dalam status apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-472` | Bagaimana ketentuan UKT bagi mahasiswa yang mengajukan cuti pada semester berjalan ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-473` | Apa dampak tidak mengisi KRS terhadap kegiatan konsultasi tugas akhir mahasiswa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-474` | Rapat Yudisium Akhir Studi Polinema dilaksanakan setelah keputusan pada tahapan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-475` | Berapa kisaran bobot SKS tugas akhir untuk Program Sarjana Terapan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-476` | Kalau satu sks teori, alokasi penugasan terstruktur dan mandiri per minggu berapa menit ya? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-477` | Pola Kurikulum Berbasis Kompetensi untuk Program D-III dan D-IV Polinema masing-masing adalah apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-478` | Evaluasi dosen oleh mahasiswa pada semester ganjil 2026/2027 dijadwalkan pada periode tanggal berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-479` | Pengajuan cuti akademik setelah persetujuan jurusan dan prodi ditujukan kepada siapa? | `hard-negative` | `telegraphic` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-480` | Pedoman Akademik Institusi pada situs resmi Polinema berlaku untuk tahun akademik apa? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-481` | Subbagian Administrasi Akademik dan Kemahasiswaan BAK didukung oleh tiga kepala urusan apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-482` | Layanan SPP dan SPM pada BAUK Polinema dibedakan untuk pembayaran kategori apa saja ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-483` | Bagaimana pembagian jam layanan UPT Perpustakaan Polinema pada hari Jumat? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-484` | Situs resmi UPT Perpustakaan Polinema dapat diakses melalui alamat apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-485` | Unit apa sih yang membantu proses rekrutmen tenaga kerja untuk dunia usaha dan industri di Polinema? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-486` | Layanan inkubasi bisnis bagi calon wirausaha disediakan oleh pusat layanan apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-487` | Alamat email resmi Jurusan Teknik Sipil Polinema adalah apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-488` | Selain internet dan WiFi, infrastruktur pusat data apa yang dikelola Puskom Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-489` | Penyerahan tugas akhir di UPT Perpustakaan menerima format berkas apa? | `hard-negative` | `telegraphic` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-490` | Akun Instagram Satgas PPKPT yang tercatat pada kanal resmi Polinema adalah apa? | `hard-negative` | `formal` | `kehidupan-kampus` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-491` | Arena tenis meja di Polinema berada di auditorium gedung apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-492` | Selain sivitas, siapa yang dapat menggunakan Aula Pertamina Polinema ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-493` | Apa fungsi gazebo yang tersedia di lingkungan kampus Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-494` | Apa nama UKM pecinta alam yang ada di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-495` | Apa sih manfaat adanya petugas parkir di setiap area parkir Polinema? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-496` | Pasukan Anti Narkotika di Polinema dikenal dengan nama UKM apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-497` | Arena Panjat Tebing neng Polinema jejer karo lapangan apa? | `in-scope` | `campur-jawa` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-498` | Kegiatan pelestarian lingkungan hidup dalam kemahasiswaan Polinema termasuk bidang apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-499` | Pembentukan Satgas PPKPT Polinema merupakan implementasi Permendikbudristek nomor dan tahun berapa? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-500` | Lomba robotika dalam kegiatan kemahasiswaan Polinema dikategorikan pada bidang apa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-501` | Kerja sama penelitian Polinema dikembangkan dengan industri, instansi lain, dan jenis lembaga apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-502` | PKM Swadana Polinema diselenggarakan rutin setiap periode waktu apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-503` | Kursus, penataran, dan lokakarya dalam PKM DIPA Polinema termasuk kategori kegiatan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-504` | Sebelum diterbitkan sebagai karya ilmiah, artikel penelitian Polinema menjalani proses apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-505` | Implementasi sistem manajemen mutu KJM yang tercatat dalam ISO mencakup layanan akademik pada jenjang apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-506` | Pengurusan studi lanjut bagi dosen Polinema dibantu oleh unit apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-507` | Reviu dan evaluasi SPI Polinema mencakup pengendalian manajemen, operasional, serta aspek apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-508` | Pelanggaran integritas di lingkungan Polinema dapat dilaporkan melalui mekanisme apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-509` | Kantor Jaminan Mutu Polinema berada di gedung dan lantai berapa? | `hard-negative` | `telegraphic` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |
| `training-v1-candidate-510` | Pembentukan KUI Polinema mengacu pada Permendiknas nomor dan tahun berapa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-511` | Bagaimana cara merawat mesin cuci agar tidak cepat berkarat? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-512` | Apa perbedaan antara cuaca dan iklim suatu wilayah? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-513` | Bagaimana prosedur memperbarui alamat pada kartu identitas penduduk? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-514` | Strategi apa yang bisa dipakai untuk mengurangi penggunaan plastik sekali pakai ya? | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-515` | Kenapa adonan roti bisa mengembang setelah didiamkan? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-516` | Apa manfaat melakukan peregangan otot setelah duduk terlalu lama? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-517` | Bagaimana cara mengenali email yang berpotensi sebagai phishing? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-518` | gmn cra mbuat pupuk kompos dri smph dapur? | `out-of-scope` | `typo` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-519` | Apakah Polinema membuka kelas malam bagi pekerja yang ingin kuliah sambil bekerja? | `hard-negative` | `formal` | `calon-mahasiswa` | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] | Tapi pertanyaan ini waras loh, apakah memang benar benar gaada informasi mengenai ketersediaan ada/tidak nya kelas malam di website polinema? |
| `training-v1-candidate-520` | Apakah Polinema menyediakan asrama khusus mahasiswa internasional di area kampus? | `hard-negative` | `formal` | `kehidupan-kampus` | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] | Ini juga menurut saya pertanyaan yang masuk akal dan masih berada di dalam polienma, hanya saja memang kalo misal tidak ada informasi yang diberikan dari website polienma nya ya berarti nanti jawabannya gaada, tapi masa gaada sih kek kalimat bilang kalo misal mahasiswa tinggal dimana taau gimana gitu? kek menurut saya user tanya gini sensitif amat langsung ditolak tanpa alasan yang jelas... Tapi kalo misal emang di web nya gaada dan ga ngebahas itu yauda sih tolak aja gapapa, saya hanya heran apakah ini memang gaada di web nya ga dibahas sama sekali atau tidak.. |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
