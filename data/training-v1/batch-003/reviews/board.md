# Board Review, batch-003

> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.
>
> **Batch:** `batch-003`
>
> **Data:** `batch-003/data.json`
>
> **Jumlah:** 80 item
>
> **Generator:** `xkiro/openai/gpt-6.2-sol`

Setiap reviewer LLM punya satu kolom. Kolom reviewer boleh berbeda pendapat dan boleh menyangkal reviewer lain. Kolom `Dukungan knowledge` dihitung mesin, bukan opini reviewer.

## Reviewer

| Kode | Identitas model | Tanggal | Jenis review | Self-check? |
|---|---|---|---|---|
| `R1` | `commandcode/deepseek/deepseek-v4.1-flash` | 2026-12-20 | cross-provider cross-family LLM review | tidak |
| `R2` | `xkiro/openai/gpt-6.2-sol` | 2026-12-20 | same-model self-check | ya, ini generatornya sendiri |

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
| `training-v1-candidate-201` | Polinema membuka jurusan apa pada angkatan pertama tahun 1982? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-202` | Polinema memiliki kampus PSDKU di daerah mana saja selain Malang? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-203` | Siapa Wakil Direktur Polinema yang membidangi perencanaan dan kerja sama? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-204` | Senat Polinema memberi persetujuan atas pemberian atau pencabutan apa? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-205` | Bantuan apa yang mendukung pendirian awal Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-206` | Fase 2015-2019 dalam rencana strategis Polinema berfokus pada tema apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-207` | Polinema disebut kampus hijau lewat pemeringkatan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-208` | Siapa Wakil Direktur Polinema yang membidangi keuangan dan umum? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-209` | Apa bedanya akreditasi institusi Polinema dengan akreditasi program studi? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Untuk labelnya memang benar "profil-institusi", cuman untuk knowledge nhya kan gaada tuh nah keknya nanti jawabannya bakal gaada sih kalo emang beneran tanya masalah ini |
| `training-v1-candidate-210` | Polinema punya berapa program studi kelas internasional dan double degree? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-211` | Jurusan Akuntansi Polinema menaungi program studi apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-212` | Jurusan apa yang menaungi D-IV Bahasa Inggris untuk Industri Pariwisata? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-213` | Kalau tertarik bidang konstruksi, program studi D-IV apa yang tersedia? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-214` | PSDKU Kota Kediri membuka program studi apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-215` | Jurusan Teknik Elektro Polinema memiliki program studi apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-216` | Fokus keilmuan Doktor Terapan Optimasi Desain Mekanik itu apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-217` | Magister Terapan Sistem Informasi Akuntansi ditempuh berapa semester? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-218` | Apa fokus pembelajaran D-IV Manajemen Pemasaran di Jurusan Administrasi Niaga? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-220` | Program Double Degree kuwi, kuliahnya berapa semester di kampus mitra? | `hard-negative` | `campur-jawa` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-239` | Program studi apa yang menaungi kelas kerja sama GMF AeroAsia? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] | Okelah, atleast nanti kedepannya informasi tentang program studi tetap berada didalam label program studi (mungkin bisa di switch antara label utamanya ke program studi dan akademik? di knowledge kita?)... |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-219` | Untuk mengikuti Kelas Internasional, persyaratan bahasa Inggris dan wawancaranya seperti apa? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] | iya sih kalo menurut saya juga sesuai pertanyaan ya maknanya lebih bertanya ke calon mahasiswa, saya setuju dengan ini |
| `training-v1-candidate-221` | Jalur Mandiri Polinema dapat dipilih untuk jenjang pendidikan apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-222` | SNBP dan SNBT Polinema berada di bawah koordinasi sistem seleksi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-223` | Berkas pengumuman SPMB Polinema dipisahkan berdasarkan jalur dan gelombang, bukan? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-224` | Bahasa pengantar perkuliahan Kelas Internasional Polinema apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-225` | Program Double Degree menghasilkan berapa gelar untuk mahasiswa? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-226` | Jalur Mandiri Polinema menilai peserta melalui ujian apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-227` | jadwal SNBP Polinema ngikut laman mna ya? | `in-scope` | `typo` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-228` | Program Diploma III Polinema ditempuh selama berapa semester? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-229` | Peserta Kelas Internasional wajib mengikuti program akademik luar negeri yang mana? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Agak sedikit knowledge mengenai pertanyaan ini, dan nantinya sepertinya jawabannya keknya tambah sedikit dari pertanyaan ini... |
| `training-v1-candidate-230` | Apakah Beasiswa Toyota Astra termasuk beasiswa yang tercatat di Polinema? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-231` | Satu SKS di Polinema setara dengan berapa jam belajar dalam satu semester? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-232` | Apakah KRS harus disetujui Dosen Pembimbing Akademik sebelum kuliah? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-233` | Setelah masa cuti akademik berakhir, mahasiswa wajib melakukan apa? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-234` | Cuti akademik di Polinema dapat diambil paling banyak berapa kali? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-235` | Nilai UTS paling lambat diunggah dosen ke Siakad kapan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-236` | Kalau tidak masuk kuliah karena sakit sehari, surat keterangan apa yang perlu diserahkan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-237` | Revisi tugas akhir Polinema paling lambat diselesaikan kapan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-238` | Porsi pembelajaran teori dan praktik Polinema? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-240` | Mahasiswa RPL tetap mengisi KRS pada awal semester, bukan? | `hard-negative` | `formal` | `calon-mahasiswa` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-241` | Verifikasi data dan foto ijazah dilakukan melalui sistem layanan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-242` | Konsultasi atau pengaduan akademik BAK disampaikan melalui portal mana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-243` | Alumni mengunduh ijazah digital dari portal apa? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-244` | Puskom Polinema berkantor di gedung dan lantai berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-245` | Perpustakaan Polinema buka hari apa saja untuk layanan mahasiswa? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-246` | BAUK Polinema berkantor di gedung mana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-247` | Email Puskom Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-248` | Pusat Layanan Bisnis Polinema menyediakan jenis layanan apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-249` | Poliklinik Polinema melayani mahasiswa saja atau juga staf dan dosen? | `hard-negative` | `formal` | `kehidupan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Kalo kata saya sih masih masuk ke layanan kampus ya, soalnya ini layanan dari kampus gitu, lebih mudah tertukar ke kehidupan.. |
| `training-v1-candidate-250` | KTM digital tersedia melalui portal layanan akademik yang mana? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Kalo kata saya sih masih masuk layanan ya kalo misal ngeliat knowledge nya seperti itu. |
| `training-v1-candidate-268` | Kantor SPI Polinema berada di gedung mana? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] | Kalo menurut saya emang bener sih secara makna itu lebih masuk ke "layanan-kampus". |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-251` | Perpustakaan Polinema memiliki koleksi cetak dan digital apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-252` | ATM Center Polinema berada di area kampus sebelah mana? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-253` | Organisasi mahasiswa tingkat institusi di Polinema terdiri dari lembaga apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-254` | UKM yang bergerak di bidang pers mahasiswa namanya apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-255` | Lapangan bola basket Polinema letaknya di bagian mana? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-256` | Setiap jurusan wajib menyediakan perlengkapan pertolongan pertama apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-257` | UKM rohani Kristen Polinema namanya apaa? | `in-scope` | `typo` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-258` | Parkir mahasiswa Polinema tersedia di gedung mana saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-259` | SKKM merupakan singkatan dari apa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-260` | UKM Pendidikan Penalaran Polinema termasuk kegiatan bidang apa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-261` | Apa tujuan penelitian terapan yang dikelola UPT-P2M Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-262` | Artikel ilmiah Polinema ditelaah oleh reviewer dari pihak mana saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-263` | Usulan PKM DIPA Polinema melalui proses penilaian apa? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-264` | Apakah Polinema membuka kerja sama berupa pengiriman tenaga ahli? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-265` | Komponen apa saja yang ada dalam Laporan Keuangan BLU Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-266` | Dasar peraturan apa yang disebut untuk penyusunan Laporan Kinerja Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-267` | KJM Polinema menerbitkan dokumen mutu pada level apa saja? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-269` | Apakah kerja sama Polinema juga mencakup konsultansi dan layanan produksi? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-270` | KUI Polinema dibentuk berdasarkan surat keputusan direktur nomor berapa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-271` | Bagaimana cara memperpanjang Surat Izin Mengemudi? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-272` | Mengapa terjadi gerhana bulan? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-273` | Ada tips memilih menu sarapan yang praktis? | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-274` | Aplikasi apa yang enak buat mencatat pengeluaran harian? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-275` | Berapa tarif pengiriman paket antarkota? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-276` | Tolong buatkan ucapan ulang tahun untuk teman saya. | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-277` | Neng endi tuku oleh-oleh khas Malang sing murah? | `out-of-scope` | `campur-jawa` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-278` | Harga emas hari ini? | `out-of-scope` | `telegraphic` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-279` | Apakah laboratorium Teknik Kimia Polinema menerima pengujian sampel air milik warga? | `hard-negative` | `formal` | `layanan-kampus` | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-280` | Apakah Puskom Polinema menerima pembuatan aplikasi untuk usaha pribadi mahasiswa? | `hard-negative` | `semi-formal` | `layanan-kampus` | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
