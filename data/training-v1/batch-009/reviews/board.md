# Board Review, batch-009

> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.
>
> **Batch:** `batch-009`
>
> **Data:** `batch-009/data.json`
>
> **Jumlah:** 80 item
>
> **Generator:** `commandcode/moonshotai/Kimi-K3.1-Pro`

Setiap reviewer LLM punya satu kolom. Kolom reviewer boleh berbeda pendapat dan boleh menyangkal reviewer lain. Kolom `Dukungan knowledge` dihitung mesin, bukan opini reviewer.

## Reviewer

| Kode | Identitas model | Tanggal | Jenis review | Self-check? |
|---|---|---|---|---|
| `R1` | `commandcode/deepseek/deepseek-v4.1-flash` | 2026-12-31 | cross-family LLM review | tidak |
| `R2` | `commandcode/moonshotai/Kimi-K3.1-Pro` | 2026-12-31 | same-model self-check | ya, ini generatornya sendiri |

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
| `training-v1-candidate-681` | Organ Polinema apa yang mengawasi penerapan norma akademik dan kode etik sivitas akademika? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-682` | Dalam rumusan visi Polinema, keunggulan pendidikan vokasi diarahkan pada persaingan dalam lingkup apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-683` | Tenaga ahli dari negara mana yang disebut dalam proses pendirian awal Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-684` | Pengusulan dokumen kelembagaan apa yang termuat dalam fase Renstra Polinema 2015 sampai 2019? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-685` | Nama kementerian lama apa saja yang muncul pada dokumen Polinema dari tahun berbeda ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-686` | Pendidikan vokasi dalam misi Polinema mau dikembangkan dengan karakter mutu apa saja sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-687` | Pengawasan penjaminan mutu pendidikan Polinema menjadi tugas organ apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-688` | Detail peta dan jarak antarkampus Polinema tersedia? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-689` | Apakah situs akreditasi Polinema memuat peringkat untuk program studi selain Teknik Kimia? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-690` | Pembinaan program studi di luar domisili direncanakan pada fase Renstra Polinema yang mana? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-691` | Program D-IV Sistem Kelistrikan Polinema diselenggarakan oleh jurusan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-692` | Konversi 4.332 jam kuliah D-III Polinema menjadi SKS menghasilkan angka berapa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-693` | Tiga program Diploma III yang dibuka di PSDKU Kabupaten Lumajang adalah apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-694` | Dalam pola 3+1 Program Double Degree dengan MSU Malaysia, berapa semester mahasiswa belajar di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-695` | Kelas PLN di Polinema tersedia pada program studi atau jurusan apa saja sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-696` | D-IV Jaringan Telekomunikasi Digital berada di bawah jurusan apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-697` | Program D-IV Keuangan Polinema berada di bawah jurusan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-698` | Prodi D4 Sistm Kelistrikan ad kls internasional gak? | `in-scope` | `typo` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-699` | Kurikulum Kelas GMF neng Polinema dikembangake mitut CASR lan peraturan babagan apa? | `hard-negative` | `campur-jawa` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-700` | Program Sarjana Terapan Polinema menggunakan komposisi teori dan praktik dengan perbandingan berapa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-701` | Alamat laman resmi SNPMB untuk informasi lengkap jalur SNBP dan SNBT adalah apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-702` | Hasil seleksi penerima Beasiswa Afirmasi Polinema tersedia sebagai unduhan pada halaman apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-703` | Apakah laman penerimaan mahasiswa baru Polinema mencantumkan nominal biaya pendaftaran? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-704` | Rincian dokumen pendaftaran Jalur Mandiri Polinema harus diperiksa pada laman resmi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-705` | Alamat email KUI yang dicantumkan untuk calon mahasiswa asing pada International Bachelor Program apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-706` | Lulusan D2 atau D3 yang ingin melanjutkan studi sambil bekerja bisa memilih jalur resmi apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-707` | Apakah Beasiswa Pemerintah Daerah termasuk jenis beasiswa yang tercatat di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-708` | Selain pemerintah, sumber pendanaan beasiswa Polinema berasal dari dua jenis lembaga apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-709` | Seleksi mahasiswa Kelas Internasional Polinema mencakup persyaratan bahasa Inggris dan tahap apa lagi? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-710` | Apakah orang yang belum lulus D2 atau D3 memenuhi syarat RPL Transfer Kredit Polinema? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Kalo kata saya sih ini pertanyaannya mengarah ke akademik ya, soalnya kan dia tanya mengenai sistematika akademisi di polinema, dan pertanyaan ini bisa diajukan oleh siapa saja selain mahasiswa baru gitulo, mahasiswa lama gitu juga bisa tanya gini, setuju ga kamu? |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-711` | Workshop P3AI terkait sertifikasi dosen Polinema berfokus pada penyusunan dokumen apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-712` | P3AI Polinema mengirim dosen untuk mengikuti TOT pada program pendidikan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-713` | Sosialisasi GBPP, SAP, dan KP dalam pengembangan pembelajaran dilakukan oleh unit apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-714` | Penyusunan instrumen evaluasi proses belajar mengajar merupakan kegiatan unit apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-715` | Kantor P3AI Polinema berada di gedung dan lantai mana ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-716` | Kegiatan studi banding bagi dosen Polinema diselenggarakan oleh unit apa sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-717` | Seminar Modul Ajar untuk pengembangan pembelajaran diselenggarakan oleh unit apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-718` | Batas unggah nilai EAS ke Siakad? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-719` | Beban belajar total Program Doktor Terapan Polinema berada dalam kisaran berapa SKS? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-720` | Tes PECT Polinema ditujukan bagi mahasiswa baru, calon lulusan, dan kelompok sivitas apa lagi? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-721` | Legalisir ijazah Polinema secara luring dilakukan di gedung dan lantai mana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-722` | Legalisir transkrip Polinema dilakukan di Unit Layanan Akademik atau di jurusan masing-masing? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-723` | Alumni Polinema mengisi tracer study melalui alamat situs apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-724` | Pengajuan Surat Bebas Tanggungan Polinema dilakukan melalui portal atau loket luring? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-725` | Selain sirkulasi dan keanggotaan, layanan reproduksi dokumen apa yang tersedia di UPT Perpustakaan Polinema ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-726` | Nomor ekstensi telepon Jurusan Teknologi Informasi Polinema berapa sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-727` | Pengembangan sistem informasi di Puskom Polinema disesuaikan dengan kebutuhan pihak mana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-728` | Email Program Manajemen Informatika Polinema? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-729` | Sistem Satuan Kredit Kegiatan Mahasiswa Polinema dapat diakses melalui alamat situs apa? | `hard-negative` | `formal` | `kehidupan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-730` | Sistem pada BAUK Polinema yang digunakan untuk pembayaran uang kuliah disebut apa? | `hard-negative` | `formal` | `calon-mahasiswa` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-739` | Pelatihan mahasiswa untuk persiapan memasuki dunia kerja disediakan oleh unit apa di Polinema? | `hard-negative` | `formal` | `kehidupan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Kalo menurut saya sih ini pertanyaannya mengarah ke arah layanan kampius ya, karena pertanyaannya "...disediakan oleh unit apa di Polinema?" |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-731` | Penjagaan lingkungan kampus oleh tenaga keamanan Stapam Polinema berlangsung selama berapa jam? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-732` | Lapangan Badminton untuk mahasiswa Polinema terletak di dalam aula apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-733` | Struktur Satgas PPKPT Polinema terdiri dari ketua, sekretaris, dan jabatan apa lagi? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-734` | UKM Olahraga Polinema menggunakan singkatan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-735` | Kegiatan pengabdian masyarakat dan temu alumni kemahasiswaan termasuk bidang apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-736` | Satgas PPKPT Polinema menangani jenis kasus apa sih di lingkungan kampus? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-737` | UKM Kerohanian Katolik di Polinema disingkat menjadi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-738` | Himpunan Mahasiswa Jurusan Teknik Elektro neng Polinema singkatane apa? | `in-scope` | `campur-jawa` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-740` | Lomba Karya Alternatif Mahasiswa dalam kegiatan kemahasiswaan Polinema termasuk bidang apa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-741` | Unduhan Laporan Kinerja Polinema pada halaman Akuntabilitas tersedia untuk rentang tahun berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-742` | Kantor UPT P2M Polinema berada di gedung apa dan nomor ekstensi teleponnya berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-743` | Peningkatan kemampuan reviewer penelitian merupakan tugas unit apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-744` | UPT P2M membantu dosen memperoleh pendanaan penelitian dari DIKTI dan pihak apa lagi? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-745` | Prosedur uji konsekuensi informasi publik Polinema dapat ditemukan pada portal apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-746` | Bantuan administratif mobilitas internasional KUI Polinema ditujukan bagi tiga kelompok sivitas apa saja ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-747` | Dalam skema PKM Hibah Polinema, IbPE merupakan singkatan dari apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-748` | Isi dokumen mutu Level III KJM Polinema? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-749` | Kanal Whistle Blowing System Polinema tersedia melalui portal resmi apa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-750` | Pengawasan SPI terhadap barang milik negara juga mencakup prasarana pada bidang apa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-751` | Mengapa sendok logam terasa lebih dingin daripada sendok kayu di ruangan yang sama? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-752` | Bagaimana cara melepas label harga tanpa meninggalkan residu lengket? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-753` | Apa cara aman mengangkat kardus berat agar tidak mencederai punggung? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-754` | Bagaimana menentukan jadwal menyiram tanaman hias sesuai kebutuhan airnya? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-755` | Ada strategi supaya lebih mudah mengingat nama orang yang baru dikenal? | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-756` | Kenapa roti tawar bisa mengeras setelah disimpan beberapa hari sih? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-757` | Bagaimana cara merawat engsel pintu agar tidak mudah berdecit? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-758` | gmn cra mbersihkin kerak di teko listrik? | `out-of-scope` | `typo` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-759` | Apakah UPT Perpustakaan Polinema menyediakan penitipan tas berbayar di luar jam kerja? | `hard-negative` | `formal` | `layanan-kampus` | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |
| `training-v1-candidate-760` | Apakah Polinema menyediakan penjemputan mahasiswa internasional di Bandara Abdulrachman Saleh? | `hard-negative` | `formal` | `calon-mahasiswa` | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
