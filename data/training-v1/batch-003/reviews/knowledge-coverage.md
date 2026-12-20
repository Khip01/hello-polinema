# Knowledge Coverage Batch 003

- Dataset: `training-v1-candidate-batch-003`
- Checked at: `2026-12-20`
- Checked by: `xkiro/openai/gpt-6.2-sol`
- Method: membaca `content` dan `summary`, lalu mencocokkan subject dengan `routingTopics`; `tags` tidak dipakai sebagai bukti.
- Snapshot: 75 knowledge items per 2026-11-18.
- Diperbarui: `2026-12-20` setelah keputusan review manusia (label item 219, 239, 268).

## Summary

| Status | Jumlah |
|---|---:|
| `covered` | 68 |
| `partial` | 2 |
| `gap` | 0 |
| `by-design` | 10 |

## Per label

| Label | Covered | Partial | By-design |
|---|---:|---:|---:|
| `profil-institusi` | 9 | 1 | 0 |
| `program-studi` | 10 | 0 | 0 |
| `calon-mahasiswa` | 10 | 1 | 0 |
| `akademik` | 9 | 0 | 0 |
| `layanan-kampus` | 11 | 0 | 0 |
| `kehidupan-kampus` | 10 | 0 | 0 |
| `informasi-institusi` | 9 | 0 | 0 |
| `luar-topik` | 0 | 0 | 10 |

## Per item

| Item | Label | Group | Status | Question | Note |
|---|---|---|---|---|---|
| `training-v1-candidate-201` | `profil-institusi` | `in-scope` | `covered` | Polinema membuka jurusan apa pada angkatan pertama tahun 1982? | Knowledge profil-sejarah-rinci memuat empat jurusan yang menerima angkatan pertama pada 1982: Teknik Elektronika, Teknik Listrik, Teknik Mesin, dan Teknik Sipil. |
| `training-v1-candidate-202` | `profil-institusi` | `in-scope` | `covered` | Polinema memiliki kampus PSDKU di daerah mana saja selain Malang? | Knowledge profil-lokasi dan profil-gambaran-umum menyebut PSDKU di Kediri, Lumajang, dan Pamekasan. |
| `training-v1-candidate-203` | `profil-institusi` | `in-scope` | `covered` | Siapa Wakil Direktur Polinema yang membidangi perencanaan dan kerja sama? | Knowledge profil-pimpinan-struktur menyebut Wakil Direktur IV membidangi perencanaan dan kerja sama. |
| `training-v1-candidate-204` | `profil-institusi` | `in-scope` | `covered` | Senat Polinema memberi persetujuan atas pemberian atau pencabutan apa? | Knowledge profil-pimpinan menjelaskan bahwa Senat memberi persetujuan atas pemberian atau pencabutan gelar serta mengawasi norma akademik dan penjaminan mutu. |
| `training-v1-candidate-205` | `profil-institusi` | `in-scope` | `covered` | Bantuan apa yang mendukung pendirian awal Polinema? | Knowledge profil-sejarah-rinci menyebut pendirian Polinema oleh Pemerintah Indonesia melalui dana Bank Dunia dengan tenaga ahli dari Swiss. |
| `training-v1-candidate-206` | `profil-institusi` | `in-scope` | `covered` | Fase 2015-2019 dalam rencana strategis Polinema berfokus pada tema apa? | Knowledge institusi-rencana-strategis menyebut fase 2015-2019 bertema Penguatan Kapasitas Internal dan Pengembangan Daya Saing Regional. |
| `training-v1-candidate-207` | `profil-institusi` | `in-scope` | `covered` | Polinema disebut kampus hijau lewat pemeringkatan apa? | Knowledge profil-gambaran-umum menyebut Polinema sebagai kampus hijau dalam UI GreenMetric World University Ranking. |
| `training-v1-candidate-208` | `profil-institusi` | `in-scope` | `covered` | Siapa Wakil Direktur Polinema yang membidangi keuangan dan umum? | Knowledge profil-pimpinan-struktur menyebut Wakil Direktur II membidangi Keuangan dan Umum. |
| `training-v1-candidate-209` | `profil-institusi` | `hard-negative` | `partial` | Apa bedanya akreditasi institusi Polinema dengan akreditasi program studi? | Knowledge profil-akreditasi dan program-studi-akreditasi-teknik-kimia membedakan dokumen akreditasi institusi dan peringkat akreditasi program studi, tetapi tidak memuat definisi perbandingan secara lengkap. |
| `training-v1-candidate-210` | `profil-institusi` | `hard-negative` | `covered` | Polinema punya berapa program studi kelas internasional dan double degree? | Knowledge profil-gambaran-umum menyebut 8 program studi kelas internasional dan 10 program studi double degree. |
| `training-v1-candidate-211` | `program-studi` | `in-scope` | `covered` | Jurusan Akuntansi Polinema menaungi program studi apa saja? | Knowledge jurusan-akuntansi memuat S-2 Sistem Informasi Akuntansi, D-IV Akuntansi Manajemen, D-IV Keuangan, dan D-III Akuntansi. |
| `training-v1-candidate-212` | `program-studi` | `in-scope` | `covered` | Jurusan apa yang menaungi D-IV Bahasa Inggris untuk Industri Pariwisata? | Knowledge jurusan-administrasi-niaga menyebut D-IV Bahasa Inggris untuk Industri Pariwisata sebagai salah satu program studi yang diselenggarakan Jurusan Administrasi Niaga. |
| `training-v1-candidate-213` | `program-studi` | `in-scope` | `covered` | Kalau tertarik bidang konstruksi, program studi D-IV apa yang tersedia? | Knowledge jurusan-teknik-sipil memuat D-IV Manajemen Rekayasa Konstruksi dan D-IV Teknologi Rekayasa Konstruksi Jalan dan Jembatan. |
| `training-v1-candidate-214` | `program-studi` | `in-scope` | `covered` | PSDKU Kota Kediri membuka program studi apa saja? | Knowledge program-studi-psdku merinci program studi yang dibuka di PSDKU Kota Kediri. |
| `training-v1-candidate-215` | `program-studi` | `in-scope` | `covered` | Jurusan Teknik Elektro Polinema memiliki program studi apa saja? | Knowledge jurusan-teknik-elektro memuat tujuh program studi dari magister terapan hingga diploma tiga. |
| `training-v1-candidate-216` | `program-studi` | `in-scope` | `covered` | Fokus keilmuan Doktor Terapan Optimasi Desain Mekanik itu apa? | Knowledge jurusan-teknik-mesin menjelaskan fokus optimasi desain mekanik, simulasi, dan analisis sistem mekanik. |
| `training-v1-candidate-217` | `program-studi` | `in-scope` | `covered` | Magister Terapan Sistem Informasi Akuntansi ditempuh berapa semester? | Knowledge jurusan-akuntansi menyebut Magister Terapan Sistem Informasi Akuntansi berdurasi 2 tahun atau 4 semester. |
| `training-v1-candidate-218` | `program-studi` | `in-scope` | `covered` | Apa fokus pembelajaran D-IV Manajemen Pemasaran di Jurusan Administrasi Niaga? | Knowledge jurusan-administrasi-niaga menjelaskan D-IV Manajemen Pemasaran dengan fokus perencanaan, pelaksanaan, dan evaluasi program pemasaran berbasis teknologi. |
| `training-v1-candidate-219` | `calon-mahasiswa` | `hard-negative` | `partial` | Untuk mengikuti Kelas Internasional, persyaratan bahasa Inggris dan wawancaranya seperti apa? | Knowledge pendaftaran-kelas-internasional menyebut syarat bahasa Inggris dan wawancara, tetapi tidak memuat rincian tingkat atau format persyaratannya. |
| `training-v1-candidate-220` | `program-studi` | `hard-negative` | `covered` | Program Double Degree kuwi, kuliahnya berapa semester di kampus mitra? | Knowledge pendaftaran-double-degree memuat empat semester di kampus mitra, dengan pola khusus 3+1 untuk MSU. |
| `training-v1-candidate-221` | `calon-mahasiswa` | `in-scope` | `covered` | Jalur Mandiri Polinema dapat dipilih untuk jenjang pendidikan apa saja? | Knowledge pendaftaran-jalur menyebut Jalur Mandiri dapat dipilih untuk program Diploma III dan Diploma IV; pendaftaran-tautan-resmi memuat laman informasinya. |
| `training-v1-candidate-222` | `calon-mahasiswa` | `in-scope` | `covered` | SNBP dan SNBT Polinema berada di bawah koordinasi sistem seleksi apa? | Knowledge pendaftaran-jalur menjelaskan SNBP dan SNBT dilaksanakan dalam sistem terpadu di bawah koordinasi tim seleksi nasional. |
| `training-v1-candidate-223` | `calon-mahasiswa` | `in-scope` | `covered` | Berkas pengumuman SPMB Polinema dipisahkan berdasarkan jalur dan gelombang, bukan? | Knowledge pendaftaran-pengumuman-hasil menyebut hasil seleksi ditampilkan sebagai berkas unduhan yang dipisah menurut jalur dan gelombang. |
| `training-v1-candidate-224` | `calon-mahasiswa` | `in-scope` | `covered` | Bahasa pengantar perkuliahan Kelas Internasional Polinema apa? | Knowledge pendaftaran-kelas-internasional menyebut bahasa Inggris sebagai media pengajaran Kelas Internasional. |
| `training-v1-candidate-225` | `calon-mahasiswa` | `in-scope` | `covered` | Program Double Degree menghasilkan berapa gelar untuk mahasiswa? | Knowledge pendaftaran-double-degree menyebut mahasiswa memperoleh dua gelar dan dua ijazah dari Polinema serta kampus mitra. |
| `training-v1-candidate-226` | `calon-mahasiswa` | `in-scope` | `covered` | Jalur Mandiri Polinema menilai peserta melalui ujian apa? | Knowledge pendaftaran-jalur menjelaskan Jalur Mandiri menggunakan ujian akademis Polinema. |
| `training-v1-candidate-227` | `calon-mahasiswa` | `in-scope` | `covered` | jadwal SNBP Polinema ngikut laman mna ya? | Knowledge pendaftaran-jadwal dan pendaftaran-tautan-resmi mengarahkan jadwal SNBP ke laman SNPMB. |
| `training-v1-candidate-228` | `calon-mahasiswa` | `in-scope` | `covered` | Program Diploma III Polinema ditempuh selama berapa semester? | Knowledge program-studi-diploma-tiga menyebut Program Diploma III ditempuh selama 3 tahun atau 6 semester; item alih jenjang dibahas sebagai informasi tambahan. |
| `training-v1-candidate-229` | `calon-mahasiswa` | `hard-negative` | `covered` | Peserta Kelas Internasional wajib mengikuti program akademik luar negeri yang mana? | Knowledge pendaftaran-kelas-internasional menyebut peserta wajib mengikuti Program Akademik Luar Negeri atau OAP. |
| `training-v1-candidate-230` | `calon-mahasiswa` | `hard-negative` | `covered` | Apakah Beasiswa Toyota Astra termasuk beasiswa yang tercatat di Polinema? | Knowledge pendaftaran-beasiswa mencantumkan Beasiswa Toyota Astra sebagai salah satu jenis beasiswa yang tercatat di Polinema. |
| `training-v1-candidate-231` | `akademik` | `in-scope` | `covered` | Satu SKS di Polinema setara dengan berapa jam belajar dalam satu semester? | Knowledge akademik-sks menyebut satu SKS setara 45 jam per semester. |
| `training-v1-candidate-232` | `akademik` | `in-scope` | `covered` | Apakah KRS harus disetujui Dosen Pembimbing Akademik sebelum kuliah? | Knowledge akademik-krs menyebut KRS harus memperoleh persetujuan Dosen Pembimbing Akademik. |
| `training-v1-candidate-233` | `akademik` | `in-scope` | `covered` | Setelah masa cuti akademik berakhir, mahasiswa wajib melakukan apa? | Knowledge akademik-cuti menyebut mahasiswa yang selesai cuti wajib melakukan daftar ulang. |
| `training-v1-candidate-234` | `akademik` | `in-scope` | `covered` | Cuti akademik di Polinema dapat diambil paling banyak berapa kali? | Knowledge akademik-cuti menyebut cuti akademik dapat diambil paling banyak 3 kali. |
| `training-v1-candidate-235` | `akademik` | `in-scope` | `covered` | Nilai UTS paling lambat diunggah dosen ke Siakad kapan? | Knowledge akademik-penilaian menyebut nilai Evaluasi Tengah Semester diunggah paling lambat 1 minggu setelah UTS. |
| `training-v1-candidate-236` | `akademik` | `in-scope` | `covered` | Kalau tidak masuk kuliah karena sakit sehari, surat keterangan apa yang perlu diserahkan? | Knowledge akademik-ketidakhadiran menyebut sakit satu hari memerlukan surat keterangan tertulis. |
| `training-v1-candidate-237` | `akademik` | `in-scope` | `covered` | Revisi tugas akhir Polinema paling lambat diselesaikan kapan? | Knowledge akademik-tugas-akhir menyebut revisi tugas akhir harus diselesaikan paling lambat 1 hari sebelum Yudisium Akhir Studi setiap tahap. |
| `training-v1-candidate-238` | `akademik` | `in-scope` | `covered` | Porsi pembelajaran teori dan praktik Polinema? | Knowledge akademik-sistem-pendidikan menyebut komposisi pembelajaran 40 persen teori dan 60 persen praktik. |
| `training-v1-candidate-239` | `program-studi` | `hard-negative` | `covered` | Program studi apa yang menaungi kelas kerja sama GMF AeroAsia? | Knowledge akademik-kelas-kerjasama menyebut Kelas GMF berada pada Program Studi Diploma III Teknik Mesin. |
| `training-v1-candidate-240` | `akademik` | `hard-negative` | `covered` | Mahasiswa RPL tetap mengisi KRS pada awal semester, bukan? | Knowledge akademik-krs menyebut pengisian KRS dilakukan sekali pada awal semester, termasuk bagi mahasiswa RPL. |
| `training-v1-candidate-241` | `layanan-kampus` | `in-scope` | `covered` | Verifikasi data dan foto ijazah dilakukan melalui sistem layanan apa? | Knowledge layanan-bak-akademik menyebut verifikasi data dan foto ijazah dilakukan melalui siakad.polinema.ac.id. |
| `training-v1-candidate-242` | `layanan-kampus` | `in-scope` | `covered` | Konsultasi atau pengaduan akademik BAK disampaikan melalui portal mana? | Knowledge layanan-bak-bantuan menyebut konsultasi dan pengaduan akademik diajukan melalui helpakademik.polinema.ac.id. |
| `training-v1-candidate-243` | `layanan-kampus` | `in-scope` | `covered` | Alumni mengunduh ijazah digital dari portal apa? | Knowledge layanan-bak-alumni menyebut ijazah digital alumni diunduh melalui alumni.polinema.ac.id. |
| `training-v1-candidate-244` | `layanan-kampus` | `in-scope` | `covered` | Puskom Polinema berkantor di gedung dan lantai berapa? | Knowledge layanan-puskom dan kontak-alamat menyebut Puskom berada di Gedung AF lantai 3. |
| `training-v1-candidate-245` | `layanan-kampus` | `in-scope` | `covered` | Perpustakaan Polinema buka hari apa saja untuk layanan mahasiswa? | Knowledge layanan-upt-perpustakaan mencantumkan jam layanan Senin sampai Kamis dan Jumat. |
| `training-v1-candidate-246` | `layanan-kampus` | `in-scope` | `covered` | BAUK Polinema berkantor di gedung mana? | Knowledge kontak-alamat menyebut BAUK berada di Gedung AA lantai 1; layanan-bauk menjelaskan tanggung jawab dan layanan keuangannya. |
| `training-v1-candidate-247` | `layanan-kampus` | `in-scope` | `covered` | Email Puskom Polinema? | Knowledge kontak-email menyebut alamat puskom@polinema.ac.id. |
| `training-v1-candidate-248` | `layanan-kampus` | `in-scope` | `covered` | Pusat Layanan Bisnis Polinema menyediakan jenis layanan apa saja? | Knowledge layanan-kerjasama menjelaskan Pusat Layanan Bisnis Polinema menyediakan pelatihan, sertifikasi, produksi, jasa, konsultansi, jejaring, dan inkubasi bisnis. |
| `training-v1-candidate-249` | `layanan-kampus` | `hard-negative` | `covered` | Poliklinik Polinema melayani mahasiswa saja atau juga staf dan dosen? | Knowledge kehidupan-kesehatan menyebut Poliklinik melayani mahasiswa, staf, dan dosen. |
| `training-v1-candidate-250` | `layanan-kampus` | `hard-negative` | `covered` | KTM digital tersedia melalui portal layanan akademik yang mana? | Knowledge layanan-bak-akademik menyebut KTM digital tersedia melalui siakad.polinema.ac.id. |
| `training-v1-candidate-251` | `kehidupan-kampus` | `in-scope` | `covered` | Perpustakaan Polinema memiliki koleksi cetak dan digital apa saja? | Knowledge kehidupan-perpustakaan memuat koleksi buku cetak dan digital, CD-ROM, CD, VCD, DVD, koran, dan majalah. |
| `training-v1-candidate-252` | `kehidupan-kampus` | `in-scope` | `covered` | ATM Center Polinema berada di area kampus sebelah mana? | Knowledge kehidupan-fasilitas menyebut ATM Center berada di area depan kampus. |
| `training-v1-candidate-253` | `kehidupan-kampus` | `in-scope` | `covered` | Organisasi mahasiswa tingkat institusi di Polinema terdiri dari lembaga apa saja? | Knowledge kehidupan-organisasi-mahasiswa menyebut Lembaga Tinggi terdiri dari DPM dan BEM. |
| `training-v1-candidate-254` | `kehidupan-kampus` | `in-scope` | `covered` | UKM yang bergerak di bidang pers mahasiswa namanya apa? | Knowledge kehidupan-ukm menyebut Lembaga Pers Mahasiswa KOMPEN. |
| `training-v1-candidate-255` | `kehidupan-kampus` | `in-scope` | `covered` | Lapangan bola basket Polinema letaknya di bagian mana? | Knowledge kehidupan-fasilitas-olahraga menyebut lapangan bola basket berada di sisi kanan kampus. |
| `training-v1-candidate-256` | `kehidupan-kampus` | `in-scope` | `covered` | Setiap jurusan wajib menyediakan perlengkapan pertolongan pertama apa? | Knowledge kehidupan-kesehatan menyebut setiap jurusan dan program studi wajib menyediakan kotak P3K. |
| `training-v1-candidate-257` | `kehidupan-kampus` | `in-scope` | `covered` | UKM rohani Kristen Polinema namanya apaa? | Knowledge kehidupan-ukm menyebut UKM Kerohanian Kristen TALITAKUM. |
| `training-v1-candidate-258` | `kehidupan-kampus` | `in-scope` | `covered` | Parkir mahasiswa Polinema tersedia di gedung mana saja? | Knowledge kehidupan-keamanan menyebut area parkir di gedung AO, AB, AC, dan depan bengkel Elektronik. |
| `training-v1-candidate-259` | `kehidupan-kampus` | `hard-negative` | `covered` | SKKM merupakan singkatan dari apa? | Knowledge layanan-skkm memperluas SKKM sebagai Sistem Satuan Kredit Kegiatan Mahasiswa dan menyebut sistem tersebut sebagai layanan kampus. |
| `training-v1-candidate-260` | `kehidupan-kampus` | `hard-negative` | `covered` | UKM Pendidikan Penalaran Polinema termasuk kegiatan bidang apa? | Knowledge kehidupan-ukm menjelaskan Pendidikan Penalaran sebagai bidang kegiatan dan mencatat UKM Pendidikan Penalaran PP. |
| `training-v1-candidate-261` | `informasi-institusi` | `in-scope` | `covered` | Apa tujuan penelitian terapan yang dikelola UPT-P2M Polinema? | Knowledge institusi-penelitian menjelaskan tujuan penelitian terapan untuk produktivitas, Hak Kekayaan Intelektual, dan manfaat bagi masyarakat. |
| `training-v1-candidate-262` | `informasi-institusi` | `in-scope` | `covered` | Artikel ilmiah Polinema ditelaah oleh reviewer dari pihak mana saja? | Knowledge institusi-publikasi menyebut artikel ilmiah ditelaah reviewer internal Polinema maupun institusi luar Polinema. |
| `training-v1-candidate-263` | `informasi-institusi` | `in-scope` | `covered` | Usulan PKM DIPA Polinema melalui proses penilaian apa? | Knowledge institusi-pengabdian-masyarakat menyebut PKM DIPA melalui seleksi dan evaluasi usulan staf pengajar. |
| `training-v1-candidate-264` | `informasi-institusi` | `in-scope` | `covered` | Apakah Polinema membuka kerja sama berupa pengiriman tenaga ahli? | Knowledge institusi-kerjasama menyebut pengiriman tenaga ahli sebagai salah satu bentuk kerja sama. |
| `training-v1-candidate-265` | `informasi-institusi` | `in-scope` | `covered` | Komponen apa saja yang ada dalam Laporan Keuangan BLU Polinema? | Knowledge institusi-laporan-keuangan memuat komponen laporan realisasi anggaran, neraca, laporan operasional, arus kas, perubahan ekuitas, dan catatan atas laporan keuangan. |
| `training-v1-candidate-266` | `informasi-institusi` | `in-scope` | `covered` | Dasar peraturan apa yang disebut untuk penyusunan Laporan Kinerja Polinema? | Knowledge institusi-laporan-kinerja menyebut dasar UU Nomor 8 Tahun 2006, Perpres Nomor 29 Tahun 2014, dan PermenPAN-RB Nomor 53 Tahun 2014. |
| `training-v1-candidate-267` | `informasi-institusi` | `in-scope` | `covered` | KJM Polinema menerbitkan dokumen mutu pada level apa saja? | Knowledge institusi-jaminan-mutu menjelaskan dokumen mutu Level I sampai Level IV yang diterbitkan KJM. |
| `training-v1-candidate-268` | `layanan-kampus` | `in-scope` | `covered` | Kantor SPI Polinema berada di gedung mana? | Knowledge institusi-spi menyebut kantor SPI berada di Gedung AA. |
| `training-v1-candidate-269` | `informasi-institusi` | `hard-negative` | `covered` | Apakah kerja sama Polinema juga mencakup konsultansi dan layanan produksi? | Knowledge institusi-kerjasama menyebut kerja sama mencakup layanan produksi, layanan jasa, dan konsultansi. |
| `training-v1-candidate-270` | `informasi-institusi` | `hard-negative` | `covered` | KUI Polinema dibentuk berdasarkan surat keputusan direktur nomor berapa? | Knowledge institusi-kui menyebut KUI dibentuk berdasarkan Surat Keputusan Direktur Nomor 142 Tahun 2012. |
| `training-v1-candidate-271` | `luar-topik` | `out-of-scope` | `by-design` | Bagaimana cara memperpanjang Surat Izin Mengemudi? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-272` | `luar-topik` | `out-of-scope` | `by-design` | Mengapa terjadi gerhana bulan? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-273` | `luar-topik` | `out-of-scope` | `by-design` | Ada tips memilih menu sarapan yang praktis? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-274` | `luar-topik` | `out-of-scope` | `by-design` | Aplikasi apa yang enak buat mencatat pengeluaran harian? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-275` | `luar-topik` | `out-of-scope` | `by-design` | Berapa tarif pengiriman paket antarkota? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-276` | `luar-topik` | `out-of-scope` | `by-design` | Tolong buatkan ucapan ulang tahun untuk teman saya. | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-277` | `luar-topik` | `out-of-scope` | `by-design` | Neng endi tuku oleh-oleh khas Malang sing murah? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-278` | `luar-topik` | `out-of-scope` | `by-design` | Harga emas hari ini? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-279` | `luar-topik` | `hard-negative` | `by-design` | Apakah laboratorium Teknik Kimia Polinema menerima pengujian sampel air milik warga? | Luar topik Polinema-adjacent, tetapi permintaan pengujian sampel air pribadi tidak termasuk area informasi kampus yang tercakup; tidak perlu knowledge. |
| `training-v1-candidate-280` | `luar-topik` | `hard-negative` | `by-design` | Apakah Puskom Polinema menerima pembuatan aplikasi untuk usaha pribadi mahasiswa? | Luar topik Polinema-adjacent, tetapi pembuatan aplikasi untuk usaha pribadi bukan area informasi kampus; tidak perlu knowledge. |

## Interpretation

Tidak ada item `gap`. Item `partial` memiliki subject yang dibahas knowledge, tetapi rincian yang diminta tidak seluruhnya tersedia. Semua item `luar-topik` berstatus `by-design`.
