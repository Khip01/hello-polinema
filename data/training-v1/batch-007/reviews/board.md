# Board Review, batch-007

> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.
>
> **Batch:** `batch-007`
>
> **Data:** `batch-007/data.json`
>
> **Jumlah:** 80 item
>
> **Generator:** `commandcode/moonshotai/Kimi-K3.1-Pro`

Setiap reviewer LLM punya satu kolom. Kolom reviewer boleh berbeda pendapat dan boleh menyangkal reviewer lain. Kolom `Dukungan knowledge` dihitung mesin, bukan opini reviewer.

## Reviewer

| Kode | Identitas model | Tanggal | Jenis review | Self-check? |
|---|---|---|---|---|
| `R1` | `commandcode/deepseek/deepseek-v4.1-flash` | 2026-12-30 | cross-family LLM review | tidak |
| `R2` | `commandcode/moonshotai/Kimi-K3.1-Pro` | 2026-12-30 | same-model self-check | ya, ini generatornya sendiri |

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
| Dukungan knowledge | 80 | 80 | 0 | 0 | 0 | 0 | 0 |

| Pemeriksaan | Hasil |
|---|---|
| Item sudah diputuskan | 0 dari 80 |
| Item belum diputuskan | 80 |
| Item perlu perhatian | 0 |

## Daftar review
>
> Prediksi Laya tidak ditampilkan pada lembar ini.

### profil-institusi

> Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, dan gambaran umum Polinema.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-521` | Fakultas Non Gelar Teknologi pada 1982 berada di lingkungan universitas apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-522` | Organ Polinema apa yang memberi pertimbangan atas kurikulum program studi dan persyaratan pemberian gelar? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-523` | Siapa yang bertugas mengawasi kebijakan akademik Direktur Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-524` | Dalam tujuan institusi, sistem pengelolaan pendidikan Polinema diharapkan berjalan secara bagaimana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-525` | Misi kerja sama Polinema dengan pihak dalam dan luar negeri menganut prinsip apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-526` | Penelitian terapan dan pengabdian dalam misi Polinema berguna buat apa saja sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-527` | Dokumen perencanaan bisnis apa yang disusun dalam fase Renstra Polinema 2015 sampai 2019? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-528` | Acuan peningkatan kualitas Renstra Polinema 2015-2019? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-529` | Apakah dokumen Akreditasi Institusi Sebelum Tahun 2016 pada situs Polinema menyebut peringkat akreditasinya? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-530` | Berapa jumlah Wakil Direktur yang tercantum dalam struktur pimpinan Polinema? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-531` | Penyetaraan Program Diploma IV Polinema dengan pendidikan di universitas berada pada jenjang apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-532` | Program D-IV Teknologi Kimia Industri Polinema ditempuh selama berapa semester? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-533` | Lulusan D-III Administrasi Bisnis Polinema dipersiapkan menjadi tenaga ahli madya pada bidang apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-534` | Penyelenggaraan awal Politeknik Kediri pada 2006 digagas oleh pemangku jabatan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-535` | Sebelum menjadi PSDKU, penyelenggaraan pendidikan Polinema di Lumajang sejak 2014 berbentuk apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-536` | Program Double Degree Polinema dengan SDUST China tersedia untuk program studi apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-537` | SK pmbntukan PSDKU Pmksan nmor brp ya? | `in-scope` | `typo` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-538` | Prodi D-III tata niaga neng Polinema ana apa wae? | `in-scope` | `campur-jawa` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-539` | Dukungan PLN untuk mahasiswa Kelas PLN berprestasi diberikan dalam bentuk apa? | `hard-negative` | `formal` | `calon-mahasiswa` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-540` | Lulusan Kelas GMF Polinema dapat langsung bekerja sebagai teknisi di perusahaan apa saja? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-541` | Skema pendanaan apa saja yang ditawarkan International Bachelor Program Polinema bagi mahasiswa asing? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-542` | Berapa living allowance per bulan pada skema fully funded International Bachelor Program Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-543` | Bahasa pengantar yang digunakan International Bachelor Program Polinema adalah apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-544` | RPL Transfer Kredit Polinema menyediakan pilihan perpindahan dari jenjang apa ke jenjang apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-545` | Berapa batas maksimal SKS yang dapat direkognisi melalui RPL Transfer Kredit Polinema ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-546` | Tahun lulus dan IPK minimal berapa yang disyaratkan buat ikut RPL Transfer Kredit Polinema? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-547` | Pembayaran pendaftaran melalui portal SPMB Polinema dapat dilakukan melalui kanal apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-548` | Tahap Preparation of Arrival mahasiswa asing Polinema mencakup urusan apa saja ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-549` | Calon mahasiswa asing yang membutuhkan kepastian akomodasi Polinema dapat menghubungi unit apa? | `hard-negative` | `formal` | `kehidupan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-550` | Skema partly funded International Bachelor Program Polinema menanggung biaya kuliah selama berapa semester? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-551` | Apa fungsi e-learning dalam proses belajar mahasiswa Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-552` | Unit Polinema apa yang bertanggung jawab atas monitoring dan evaluasi internal pembelajaran? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-553` | P3AI Polinema didirikan berdasarkan Surat Keputusan Direktur nomor dan tahun berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-554` | Bagaimana ketentuan mata kuliah yang belum terekognisi pada RPL Transfer Kredit Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-555` | Alamat LMS untuk komunitas Teknik Informatika Polinema adalah apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-556` | Mahasiswa yang ingin konsultasi soal pengembangan diri bisa memakai layanan apa di UPT MKU? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-557` | Dosen mata kuliah umum apa saja yang berada di bawah UPT MKU Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-558` | Frekuensi diskusi dosen UPT MKU? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-559` | Tes PECT yang diselenggarakan UPT Bahasa Polinema setara dengan tes apa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-560` | Lokakarya dan hibah penyusunan e-book pembelajaran merupakan kegiatan unit apa di Polinema? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-561` | Apa langkah awal sebelum mengisi formulir peminjaman aset BMN di Pengelola Usaha Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-562` | Pembayaran sewa aset BMN Polinema dilakukan melalui jenis rekening apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-563` | Tarif sewa aset BMN Polinema mengacu pada Surat Keputusan Direktur nomor dan tahun berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-564` | Bagaimana jam layanan Pengelola Usaha Polinema pada hari kerja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-565` | Masyarakat yang keberatan atas informasi yang dikecualikan dapat memakai kanal apa di PPID Polinema ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-566` | Laporan dugaan gratifikasi di Polinema bisa dikirim lewat portal apa? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-567` | Jenis dokumen apa yang diproduksi UPT Percetakan dan Penerbitan untuk kebutuhan internal Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-568` | Sasaran utama layanan UPT Percetakan Polinema? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-569` | Pelatihan dan sertifikasi Pengelola Usaha Polinema ditujukan bagi kelompok peserta apa saja? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-570` | ETU Polinema dibentuk melalui program pengembangan keterampilan kewirausahaan apa? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-571` | UPT MKU Polinema dibentuk pada tahun berapa untuk mendukung pendidikan karakter? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-572` | Kantor UPT MKU Polinema berada di gedung dan lantai mana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-573` | ETU Polinema berkantor di gedung dan lantai mana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-574` | Ekstensi telepon Entrepreneurship Training Unit Polinema tercatat sebagai nomor apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-575` | Alamat situs resmi ETU Polinema adalah apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-576` | Layanan pelatihan dan konsultasi ETU Polinema terbuka buat siapa saja? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-577` | Program ESDP menambahkan kurikulum pada dua bidang apa bagi mahasiswa Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-578` | UKM Resimen Mahasiswa neng Polinema sinebut nganggo singkatan apa? | `in-scope` | `campur-jawa` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-579` | Himpunan Mahasiswa Jurusan Administrasi Niaga Polinema disingkat menjadi apa? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-580` | Graha Teater Polinema biasa digunakan untuk jenis kegiatan apa saja? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-581` | Apa peran UPT Humas sebagai penghubung informasi antara Polinema dan masyarakat? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-582` | UPT Humas memutakhirkan informasi aktual Polinema melalui sarana apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-583` | Selain tugas keprotokolan, layanan penerimaan tamu UPT Humas Polinema mencakup jenis kunjungan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-584` | Kategori daftar informasi publik apa saja yang tersedia pada PPID Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-585` | Permohonan pemeliharaan sarana prasarana Polinema dapat diajukan melalui kanal resmi apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-586` | UPT P2M membentuk sentra apa untuk mengelola potensi paten Polinema ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-587` | Alamat situs resmi UPT P2M Polinema adalah apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-588` | Dua dharma Tri Dharma tugas UPT P2M? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-589` | Pemberitaan kebijakan institusi oleh UPT Humas Polinema disampaikan melalui jenis media apa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-590` | Unit kerja sama internasional apa yang bertugas menerima kunjungan tamu asing di Polinema? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-591` | Bagaimana cara membersihkan filter penyedot debu tanpa merusaknya? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-592` | Mengapa cermin kamar mandi mengembun setelah mandi dengan air hangat? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-593` | Apa langkah aman saat memotong sayuran menggunakan pisau tajam? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-594` | Bagaimana cara memeriksa keaslian uang kertas secara umum? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-595` | Strategi apa yang membantu mengurangi gangguan notifikasi saat bekerja ya? | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-596` | Kenapa es batu bisa mengapung di segelas air? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-597` | Bagaimana cara merawat raket bulu tangkis agar senarnya tetap awet? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-598` | gmn cra nglursin kbel charger yg kusut? | `out-of-scope` | `typo` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-599` | Berapa tarif sewa Graha Polinema untuk acara pernikahan pada akhir pekan? | `hard-negative` | `formal` | `layanan-kampus` | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-600` | Apakah UKM Paduan Suara Polinema membuka pendaftaran anggota pada bulan ini? | `hard-negative` | `formal` | `kehidupan-kampus` | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
