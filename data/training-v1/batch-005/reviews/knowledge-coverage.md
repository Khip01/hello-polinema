# Knowledge Coverage Batch 005

- Dataset: `training-v1-candidate-batch-005`
- Checked at: `2026-12-27`
- Checked by: `commandcode/moonshotai/Kimi-K3.1-Pro`
- Method: membaca `content` dan `summary`, lalu mencocokkan subject dengan `routingTopics`; `tags` tidak dipakai sebagai bukti.
- Snapshot: 75 item, knowledge/ per 2026-11-18.
- Diperbarui: `2026-12-28` setelah keputusan review manusia (label item 388, 389, 417).

## Summary

| Status | Jumlah |
|---|---:|
| `covered` | 70 |
| `partial` | 0 |
| `gap` | 0 |
| `by-design` | 10 |

## Per label

| Label | Covered | Partial | Gap | By-design |
|---|---:|---:|---:|---:|
| `profil-institusi` | 10 | 0 | 0 | 0 |
| `program-studi` | 11 | 0 | 0 | 0 |
| `calon-mahasiswa` | 8 | 0 | 0 | 0 |
| `akademik` | 10 | 0 | 0 | 0 |
| `layanan-kampus` | 12 | 0 | 0 | 0 |
| `kehidupan-kampus` | 9 | 0 | 0 | 0 |
| `informasi-institusi` | 10 | 0 | 0 | 0 |
| `luar-topik` | 0 | 0 | 0 | 10 |

## Per item

| Item | Label | Group | Status | Question | Note |
|---|---|---|---|---|---|
| `training-v1-candidate-361` | `profil-institusi` | `in-scope` | `covered` | Surat Keputusan Dirjen Dikti nomor berapa yang membuka cikal bakal Polinema pada 1979? | Knowledge profil-sejarah-rinci menyebut SK Dirjen DIKTI Mendikbud Nomor 03/DJ/Kep/1979 sebagai dasar pembukaan Program Pendidikan Diploma Bidang Teknik Universitas Brawijaya. |
| `training-v1-candidate-362` | `profil-institusi` | `in-scope` | `covered` | Keputusan Presiden Nomor 59 Tahun 1982 menetapkan nama awal Polinema sebagai apa? | Knowledge profil-sejarah-rinci menyebut Keputusan Presiden Nomor 59 Tahun 1982 menetapkan nama Fakultas Non Gelar Teknologi, Universitas Brawijaya. |
| `training-v1-candidate-363` | `profil-institusi` | `in-scope` | `covered` | Dalam sejarah Polinema, Jurusan Teknik Kimia mulai dibuka pada tahun berapa? | Knowledge profil-sejarah-rinci mencatat Jurusan Teknik Kimia dibuka pada tahun 1987. |
| `training-v1-candidate-364` | `profil-institusi` | `in-scope` | `covered` | Melalui SK Mendikbud Nomor 0313/O/1991, nama Polinema berubah menjadi apa? | Knowledge profil-sejarah-rinci menyebut SK Mendikbud Nomor 0313/O/1991 menetapkan nama Politeknik Universitas Brawijaya di lingkungan Universitas Brawijaya. |
| `training-v1-candidate-365` | `profil-institusi` | `in-scope` | `covered` | Wakil Direktur I Polinema yang membidangi akademik dijabat oleh siapa ya? | Knowledge profil-pimpinan-struktur mencantumkan Wakil Direktur I Bidang Akademik beserta nama pejabatnya. |
| `training-v1-candidate-366` | `profil-institusi` | `in-scope` | `covered` | Misi Polinema dalam pengelolaan pendidikan menekankan prinsip tata kelola seperti apa? | Knowledge profil-visi-misi menyebut pengelolaan pendidikan diselenggarakan berdasarkan prinsip tata kelola yang baik. |
| `training-v1-candidate-367` | `profil-institusi` | `in-scope` | `covered` | Kampus utama Polinema beralamat di jalan dan nomor berapa? | Knowledge profil-lokasi mencantumkan alamat kampus utama di Jl. Soekarno Hatta No. 9, Malang. |
| `training-v1-candidate-368` | `profil-institusi` | `in-scope` | `covered` | Berdasarkan SK Mendikbud 0313/O/1991, Politeknik Universitas Brawijaya menyelenggarakan jenjang apa? | Knowledge profil-sejarah-rinci menyebut SK Mendikbud 0313/O/1991 menetapkan penyelenggaraan Diploma III dengan tujuh jurusan. |
| `training-v1-candidate-369` | `profil-institusi` | `hard-negative` | `covered` | Target Renstra Polinema untuk akreditasi institusi dan program studi adalah peringkat apa? | Knowledge institusi-rencana-strategis menyebut target akreditasi institusi dan seluruh program studi pada peringkat tertinggi A; routingTopics knowledge mencakup profil-institusi. |
| `training-v1-candidate-370` | `profil-institusi` | `hard-negative` | `covered` | CV Direktur Polinema tersedia buat diunduh gak? | Knowledge profil-pimpinan-struktur menyebut tersedianya tautan unduhan curriculum vitae Direktur pada halaman pimpinan; routingTopics knowledge mencakup profil-institusi. |
| `training-v1-candidate-371` | `program-studi` | `in-scope` | `covered` | Jenjang pendidikan apa di Polinema yang menghasilkan gelar Ahli Madya? | Knowledge program-studi-diploma-tiga menyebut lulusan Program Diploma III memperoleh gelar A.Md atau Ahli Madya setelah menyelesaikan seluruh ketentuan studi. |
| `training-v1-candidate-372` | `program-studi` | `in-scope` | `covered` | Total jam perkuliahan Program Diploma III Polinema berapa jam? | Knowledge program-studi-diploma-tiga menyebut total 4.332 jam perkuliahan yang setara dengan 120 SKS. |
| `training-v1-candidate-373` | `program-studi` | `in-scope` | `covered` | Lulusan D-IV Teknologi Kimia Industri dapat bekerja di jenis industri apa saja? | Knowledge jurusan-teknik-kimia menyebut bidang kerja lulusan pada industri polimer, kemasan, tekstil, semen, minyak, susu, gula, dan gas. |
| `training-v1-candidate-374` | `program-studi` | `in-scope` | `covered` | Magister Terapan Optimasi Rekayasa Kimia diselenggarakan oleh jurusan apa? | Knowledge jurusan-teknik-kimia mencantumkan Program Studi Magister Terapan Optimasi Rekayasa Kimia sebagai program yang diselenggarakan Jurusan Teknik Kimia. |
| `training-v1-candidate-375` | `program-studi` | `in-scope` | `covered` | Program S-2 Rekayasa Teknologi Manufaktur berada di jurusan apa di Polinema? | Knowledge jurusan-teknik-mesin mencantumkan S-2 Rekayasa Teknologi Manufaktur sebagai salah satu program studi Jurusan Teknik Mesin. |
| `training-v1-candidate-376` | `program-studi` | `in-scope` | `covered` | Prodi D-IV yang tersedia di PSDKU Lumajang apa ya? | Knowledge program-studi-psdku menyebut PSDKU Kabupaten Lumajang menyelenggarakan D-IV Teknologi Rekayasa Industri Otomotif. |
| `training-v1-candidate-377` | `program-studi` | `in-scope` | `covered` | Program studi D-III apa yang tersedia di PSDKU Pamekasan? | Knowledge program-studi-psdku menyebut D-III Manajemen Informatika sebagai program studi Diploma III di PSDKU Kabupaten Pamekasan. |
| `training-v1-candidate-378` | `program-studi` | `in-scope` | `covered` | Double Degree karo SJU China kuwi kanggo prodi apa? | Knowledge pendaftaran-double-degree menyebut program Double Degree dengan SJU China tersedia untuk Manajemen Rekayasa Konstruksi; routingTopics knowledge mencakup program-studi. |
| `training-v1-candidate-379` | `program-studi` | `hard-negative` | `covered` | lulusan Kelas PLN dpt gelar setara jnjang apa? | Knowledge akademik-kelas-kerjasama menyebut lulusan Kelas PLN bergelar Ahli Madya atau A.Md setara Diploma III; routingTopics knowledge mencakup program-studi. |
| `training-v1-candidate-380` | `program-studi` | `hard-negative` | `covered` | Sebelum menjadi PSDKU Polinema, Politeknik Kediri diselenggarakan oleh yayasan apa? | Knowledge program-studi-psdku menyebut Politeknik Kediri diselenggarakan Yayasan Pendidikan Tinggi Joyoboyo Kediri sebelum menjadi PSDKU; routingTopics knowledge mencakup program-studi. |
| `training-v1-candidate-381` | `calon-mahasiswa` | `in-scope` | `covered` | Apakah kurikulum Kelas Internasional Polinema sama dengan program reguler? | Knowledge pendaftaran-kelas-internasional menyebut kurikulum Kelas Internasional sama dengan program reguler, dengan tugas akhir ditulis dan diuji dalam bahasa Inggris. |
| `training-v1-candidate-382` | `calon-mahasiswa` | `in-scope` | `covered` | Program Double Degree Polinema menggunakan bahasa pengantar apa? | Knowledge pendaftaran-double-degree menyebut Program Double Degree dilaksanakan dengan bahasa Inggris. |
| `training-v1-candidate-383` | `calon-mahasiswa` | `in-scope` | `covered` | Apakah mahasiswa Kelas Internasional berkesempatan magang di luar negeri? | Knowledge pendaftaran-kelas-internasional menyebut mahasiswa berkesempatan mengikuti pertukaran mahasiswa atau magang di luar negeri. |
| `training-v1-candidate-384` | `calon-mahasiswa` | `in-scope` | `covered` | Kuota calon penerima beasiswa Polinema mengikuti ketentuan dari pihak mana? | Knowledge pendaftaran-beasiswa menyebut kuota calon penerima menyesuaikan kuota dari pemerintah, yayasan sosial, atau perusahaan swasta. |
| `training-v1-candidate-385` | `calon-mahasiswa` | `in-scope` | `covered` | Beasiswa dari bidang Kemahasiswaan Polinema bertujuan membantu apa ya? | Knowledge pendaftaran-beasiswa menyebut pemberian beasiswa oleh bidang Kemahasiswaan ditujukan untuk membantu kesejahteraan mahasiswa. |
| `training-v1-candidate-386` | `calon-mahasiswa` | `in-scope` | `covered` | Apakah halaman Pengumuman SPMB memuat hasil seleksi Jalur RPL? | Knowledge pendaftaran-pengumuman-hasil secara eksplisit mencantumkan hasil seleksi Jalur RPL sebagai salah satu berkas unduhan pada halaman Pengumuman SPMB. |
| `training-v1-candidate-387` | `calon-mahasiswa` | `in-scope` | `covered` | Tahapan daftar ulang pada Pengumuman SPMB juga tersedia bagi peserta jalur apa selain Mandiri? | Knowledge pendaftaran-pengumuman-hasil menyebut tahapan daftar ulang tersedia bagi peserta yang diterima pada jalur Mandiri dan konsorsium. |
| `training-v1-candidate-388` | `program-studi` | `in-scope` | `covered` | Alih jenjang dari D3 ke D4 total jam belajarnya berapa sih? | Knowledge program-studi-diploma-tiga menyebut alih jenjang dari Diploma III ke Diploma IV atau Sarjana berlangsung 3 semester dengan beban 2.166 jam atau setara 30 SKS; routingTopics knowledge mencakup calon-mahasiswa. |
| `training-v1-candidate-389` | `layanan-kampus` | `hard-negative` | `covered` | Beasiswa Online Polinema dapat diakses melalui alamat situs apa? | Knowledge pendaftaran-beasiswa mencantumkan aplikasi Beasiswa Online di http://beasiswa.polinema.ac.id untuk informasi beasiswa; routingTopics knowledge mencakup calon-mahasiswa. |
| `training-v1-candidate-390` | `calon-mahasiswa` | `hard-negative` | `covered` | Selain Reguler, Kelas Internasional, dan Fast Track, jalur program pendidikan apa yang tersedia? | Knowledge akademik-jalur-program mencantumkan empat jalur, yaitu Reguler, Kelas Internasional, Fast Track, dan Rekognisi Pembelajaran Lampau; routingTopics knowledge mencakup calon-mahasiswa. |
| `training-v1-candidate-391` | `akademik` | `in-scope` | `covered` | Kapan daftar ulang mahasiswa lama untuk semester ganjil 2026/2027 dilaksanakan? | Knowledge akademik-kalender-2026-2027 mencantumkan daftar ulang mahasiswa lama semester ganjil pada 10 sampai 14 Agustus 2026. |
| `training-v1-candidate-392` | `akademik` | `in-scope` | `covered` | Kapan libur Idul Fitri pada semester genap 2026/2027 menurut kalender akademik? | Knowledge akademik-kalender-2026-2027 mencantumkan libur Idul Fitri pada 8 sampai 19 Maret 2027. |
| `training-v1-candidate-393` | `akademik` | `in-scope` | `covered` | Kapan UTS semester genap 2026/2027 dijadwalkan dalam kalender akademik Polinema? | Knowledge akademik-kalender-2026-2027 mencantumkan UTS semester genap pada 12 sampai 16 April 2027, yaitu minggu ke-8. |
| `training-v1-candidate-394` | `akademik` | `in-scope` | `covered` | Paket mata kuliah semester berjalan harus ditetapkan program studi sebelum kegiatan apa? | Knowledge akademik-krs menyebut program studi wajib menetapkan paket mata kuliah semester berjalan sebelum periode daftar ulang dibuka. |
| `training-v1-candidate-395` | `akademik` | `in-scope` | `covered` | Beban belajar total Program Diploma Dua Polinema berkisar berapa SKS? | Knowledge akademik-sks menyebut beban belajar total Program Diploma Dua sebesar 72 sampai 78 SKS. |
| `training-v1-candidate-396` | `akademik` | `in-scope` | `covered` | Kelas kuliah Polinema maksimal berapa mahasiswa? | Knowledge akademik-sistem-pendidikan menyebut pembelajaran memakai ukuran kelas kecil dengan maksimal 30 mahasiswa per kelas. |
| `training-v1-candidate-397` | `akademik` | `in-scope` | `covered` | Berapa lama masa percobaan bagi mahasiswa berstatus Lulus Percobaan? | Knowledge akademik-penilaian menyebut masa percobaan bagi mahasiswa berstatus Lulus Percobaan adalah setengah semester. |
| `training-v1-candidate-398` | `akademik` | `in-scope` | `covered` | Bagaimana kewajiban UKT jika cuti diajukan sebelum semester berikutnya dimulai? | Knowledge akademik-cuti menyebut mahasiswa yang mengajukan cuti sebelum semester berikutnya dimulai dibebaskan dari kewajiban membayar UKT. |
| `training-v1-candidate-399` | `akademik` | `hard-negative` | `covered` | Di situs resmi, Pedoman MBKM tersedia dalam bentuk apa ya? | Knowledge akademik-pedoman menyebut Pedoman MBKM tersedia sebagai berkas unduhan terpisah pada halaman Akademik; routingTopics knowledge mencakup akademik. |
| `training-v1-candidate-400` | `akademik` | `hard-negative` | `covered` | Pra-yudisium akhir semester diadakan oleh siapa? | Knowledge akademik-penilaian menyebut setiap program studi wajib melaksanakan rapat pra-yudisium sebelum Yudisium Akhir Semester; routingTopics knowledge mencakup akademik. |
| `training-v1-candidate-401` | `layanan-kampus` | `in-scope` | `covered` | Selain daring dan luring, layanan BAK tersedia melalui kanal apa? | Knowledge layanan-bak-kontak menyebut layanan BAK dilayani secara daring, luring, dan melalui WhatsApp. |
| `training-v1-candidate-402` | `layanan-kampus` | `in-scope` | `covered` | Surat Model C dapat diminta melalui sistem layanan apa? | Knowledge layanan-bak-akademik menyebut permintaan Surat Model C dilayani secara daring melalui https://siakad.polinema.ac.id/. |
| `training-v1-candidate-403` | `layanan-kampus` | `in-scope` | `covered` | Rekonsiliasi SAK dan SIMAK BMN ditangani oleh bagian apa di Polinema? | Knowledge layanan-bauk mencantumkan rekonsiliasi SAK dan SIMAK BMN sebagai layanan keuangan BAUK, khususnya pada Subbagian Tata Usaha. |
| `training-v1-candidate-404` | `layanan-kampus` | `in-scope` | `covered` | BAUK Polinema berada di bawah dan bertanggung jawab langsung kepada siapa? | Knowledge layanan-bauk menyebut BAUK berada di bawah dan bertanggung jawab langsung kepada Direktur serta dibina secara fungsional oleh Pembantu Direktur II. |
| `training-v1-candidate-405` | `layanan-kampus` | `in-scope` | `covered` | Pengolahan data untuk mendukung keputusan pimpinan merupakan tugas unit apa? | Knowledge layanan-puskom menyebut Puskom mengolah data dan informasi untuk mendukung pengambilan keputusan pimpinan. |
| `training-v1-candidate-406` | `layanan-kampus` | `in-scope` | `covered` | Ekstensi telepon Puskom Polinema berapa? | Knowledge layanan-puskom mencantumkan telepon Puskom 0341-404 424 pesawat 1201. |
| `training-v1-candidate-407` | `layanan-kampus` | `in-scope` | `covered` | UPT Perpustakaan Polinema berkantor di gedung apa? | Knowledge layanan-upt-perpustakaan mencantumkan kantor UPT Perpustakaan berada di Gedung AE. |
| `training-v1-candidate-408` | `layanan-kampus` | `in-scope` | `covered` | Akun Instagram Job Placement Center Polinema namanya apa ya? | Knowledge kontak-media-sosial mencantumkan akun Instagram Job Placement Center @careercenter.polinema sebagai akun unit yang tercatat. |
| `training-v1-candidate-409` | `layanan-kampus` | `hard-negative` | `covered` | Keringanan UKT mahasiswa lama ngajukannya lewat sistem apa sih? | Knowledge layanan-bak-akademik menyebut pengajuan keringanan UKT mahasiswa lama dilayani melalui SIAKAD; routingTopics knowledge mencakup layanan-kampus. |
| `training-v1-candidate-410` | `layanan-kampus` | `hard-negative` | `covered` | Alamat email resmi Kantor Urusan Internasional Polinema adalah apa? | Knowledge kontak-email mencantumkan alamat email Kantor Urusan Internasional international@polinema.ac.id; routingTopics knowledge mencakup layanan-kampus. |
| `training-v1-candidate-411` | `kehidupan-kampus` | `in-scope` | `covered` | Graha Teater Polinema terletak di belakang gedung apa? | Knowledge kehidupan-fasilitas menyebut Graha Teater berada di belakang Gedung AA dan digunakan untuk pertunjukan seni, bazaar, serta lomba mahasiswa. |
| `training-v1-candidate-412` | `kehidupan-kampus` | `in-scope` | `covered` | Lapangan Bola Voli Polinema berada di bagian kampus mana? | Knowledge kehidupan-fasilitas-olahraga menyebut lapangan Bola Voli berada di bagian depan kampus bersama lapangan Mini Soccer. |
| `training-v1-candidate-413` | `kehidupan-kampus` | `in-scope` | `covered` | Koleksi digital nonbuku Perpustakaan Polinema tersedia dalam format apa saja? | Knowledge kehidupan-perpustakaan mencantumkan koleksi digital dalam format CD-ROM, CD, VCD, dan DVD. |
| `training-v1-candidate-414` | `kehidupan-kampus` | `in-scope` | `covered` | UKM radio kampus Polinema namanya apa sih? | Knowledge kehidupan-ukm mencantumkan Radio Kampus PLFM sebagai salah satu Unit Kegiatan Mahasiswa. |
| `training-v1-candidate-415` | `kehidupan-kampus` | `in-scope` | `covered` | Himpunan Mahasiswa Jurusan Teknik Sipil Polinema disingkat apa? | Knowledge kehidupan-organisasi-mahasiswa mencantumkan Himpunan Mahasiswa Jurusan Teknik Sipil dengan singkatan HMS. |
| `training-v1-candidate-416` | `kehidupan-kampus` | `in-scope` | `covered` | Satgas PPKPT Polinema dibentuk berdasarkan Keputusan Direktur nomor berapa? | Knowledge kehidupan-ppks menyebut Satgas PPKPT dibentuk berdasarkan Keputusan Direktur Polinema Nomor 790/HK/2024. |
| `training-v1-candidate-417` | `layanan-kampus` | `in-scope` | `covered` | Selain informasi lowongan kerja, JPC menyediakan basis data tentang apa? | Knowledge kehidupan-jpc menyebut penyediaan basis data calon tenaga kerja potensial sebagai salah satu aktivitas utama JPC; routingTopics knowledge mencakup kehidupan-kampus. |
| `training-v1-candidate-418` | `kehidupan-kampus` | `in-scope` | `covered` | Poliklinik Polinema melayani pemeriksaan kesehatan pada waktu apa ya? | Knowledge kehidupan-fasilitas menyebut Poliklinik melayani pemeriksaan kesehatan pada jam kerja. |
| `training-v1-candidate-419` | `kehidupan-kampus` | `hard-negative` | `covered` | Satgas PPKPT Polinema dibentuk untuk periode tahun apa saja? | Knowledge kehidupan-ppks menyebut Keputusan Direktur Nomor 790/HK/2024 membentuk Satgas PPKPT untuk periode 2024 sampai 2026; routingTopics knowledge mencakup kehidupan-kampus. |
| `training-v1-candidate-420` | `kehidupan-kampus` | `hard-negative` | `covered` | JPC bertujuan membantu mahasiswa memperoleh pekerjaan pada waktu apa? | Knowledge kehidupan-jpc menyebut tujuan membantu mahasiswa mendapatkan pekerjaan sebelum lulus dan memperpendek waktu tunggu pekerjaan pertama; routingTopics knowledge mencakup kehidupan-kampus. |
| `training-v1-candidate-421` | `informasi-institusi` | `in-scope` | `covered` | Hasil penelitian yang disebarluaskan Polinema diharapkan mencerminkan masalah apa? | Knowledge institusi-penelitian menyebut strategi penyebarluasan hasil penelitian yang mencerminkan masalah industri. |
| `training-v1-candidate-422` | `informasi-institusi` | `in-scope` | `covered` | Pengabdian kepada masyarakat Polinema memberikan masukan internal untuk apa? | Knowledge institusi-pengabdian-masyarakat menyebut PKM bertujuan memberikan masukan bagi kurikulum Polinema. |
| `training-v1-candidate-423` | `informasi-institusi` | `in-scope` | `covered` | Fasilitas publikasi karya ilmiah Polinema terbuka bagi peneliti dari kalangan apa saja? | Knowledge institusi-publikasi menyebut fasilitas publikasi ditujukan bagi peneliti dari kalangan dosen, mahasiswa, pakar, dan praktisi. |
| `training-v1-candidate-424` | `informasi-institusi` | `in-scope` | `covered` | Bidang Kerja Sama Polinema menjalin hubungan dengan tiga kelompok stakeholder apa? | Knowledge layanan-kerjasama menyebut stakeholder kerja sama meliputi institusi pendidikan, institusi pemerintahan, dan perusahaan; routingTopics knowledge mencakup informasi-institusi. |
| `training-v1-candidate-425` | `informasi-institusi` | `in-scope` | `covered` | Sertifikat ISO yang tercatat di KJM Polinema serinya apa ya? | Knowledge institusi-jaminan-mutu mencatat sertifikat ISO 9001:2008, dengan catatan bahwa status sertifikasi terbaru perlu diperiksa ke unit terkait. |
| `training-v1-candidate-426` | `informasi-institusi` | `in-scope` | `covered` | Laporan Keuangan BLU Polinema disajikan sesuai PSAP nomor berapa? | Knowledge institusi-laporan-keuangan menyebut susunan Laporan Keuangan BLU Polinema disajikan sesuai PSAP 13. |
| `training-v1-candidate-427` | `informasi-institusi` | `in-scope` | `covered` | Fase Renstra 2015-2019 mencakup pengembangan program studi baru pada jenjang apa? | Knowledge institusi-rencana-strategis menyebut fase 2015 sampai 2019 mencakup pengembangan program studi baru termasuk magister terapan. |
| `training-v1-candidate-428` | `informasi-institusi` | `in-scope` | `covered` | Pembangunan Zona Integritas Polinema diarahkan menuju dua predikat apa? | Knowledge institusi-reformasi-birokrasi menyebut Zona Integritas diarahkan menuju Wilayah Bebas dari Korupsi dan Wilayah Birokrasi Bersih dan Melayani. |
| `training-v1-candidate-429` | `informasi-institusi` | `hard-negative` | `covered` | Jumlah paket PKM DIPA ditentukan oleh apa? | Knowledge institusi-pengabdian-masyarakat menyebut jumlah paket PKM DIPA reguler disesuaikan dengan dana yang tersedia; routingTopics knowledge mencakup informasi-institusi. |
| `training-v1-candidate-430` | `informasi-institusi` | `hard-negative` | `covered` | KUI Polinema mendorong internasionalisasi melalui bentuk kelas seperti apa? | Knowledge institusi-kui menyebut KUI mendorong internasionalisasi melalui kelas internasional bilingual dan program double degree; routingTopics knowledge mencakup informasi-institusi. |
| `training-v1-candidate-431` | `luar-topik` | `out-of-scope` | `by-design` | Bagaimana cara menghilangkan bau amis pada peralatan makan? | Luar topik by-design; tidak perlu knowledge. |
| `training-v1-candidate-432` | `luar-topik` | `out-of-scope` | `by-design` | Apa manfaat melakukan pemanasan sebelum olahraga ya? | Luar topik by-design; tidak perlu knowledge. |
| `training-v1-candidate-433` | `luar-topik` | `out-of-scope` | `by-design` | Bagaimana cara mengatur keuangan dengan metode amplop? | Luar topik by-design; tidak perlu knowledge. |
| `training-v1-candidate-434` | `luar-topik` | `out-of-scope` | `by-design` | Beras disimpan gimana biar tidak dihinggapi kutu? | Luar topik by-design; tidak perlu knowledge. |
| `training-v1-candidate-435` | `luar-topik` | `out-of-scope` | `by-design` | Kenapa handphone cepat panas saat dipakai main gim ya? | Luar topik by-design; tidak perlu knowledge. |
| `training-v1-candidate-436` | `luar-topik` | `out-of-scope` | `by-design` | Gimana cara mengusir nyamuk tanpa obat semprot? | Luar topik by-design; tidak perlu knowledge. |
| `training-v1-candidate-437` | `luar-topik` | `out-of-scope` | `by-design` | Ada rekomendasi kegiatan akhir pekan bersama keluarga di rumah? | Luar topik by-design; tidak perlu knowledge. |
| `training-v1-candidate-438` | `luar-topik` | `out-of-scope` | `by-design` | beda hujan sm grims apa? | Luar topik by-design; tidak perlu knowledge. |
| `training-v1-candidate-439` | `luar-topik` | `hard-negative` | `by-design` | Kolam renang mahasiswa Polinema ada? | Luar topik by-design; tidak perlu knowledge. Kolam renang mahasiswa tidak dibahas dalam knowledge. |
| `training-v1-candidate-440` | `luar-topik` | `hard-negative` | `by-design` | Polinema nduwe layanan penitipan anak kanggo staf lan mahasiswa ora? | Luar topik by-design; tidak perlu knowledge. Layanan penitipan anak bagi staf dan mahasiswa tidak dibahas dalam knowledge. |

## Interpretation

Semua 70 item non-`luar-topik` memiliki jawaban langsung dalam knowledge yang disebut pada note dan labelnya tercakup dalam `routingTopics`. Tidak ada item `partial` atau `gap`. Sepuluh item `luar-topik` berstatus `by-design`. Penilaian coverage ini merupakan same-model self-check dan tetap memerlukan keputusan manusia.
