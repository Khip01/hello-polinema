# Board Review, batch-005

> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.
>
> **Batch:** `batch-005`
>
> **Data:** `batch-005/data.json`
>
> **Jumlah:** 80 item
>
> **Generator:** `commandcode/moonshotai/Kimi-K3.1-Pro`

Setiap reviewer LLM punya satu kolom. Kolom reviewer boleh berbeda pendapat dan boleh menyangkal reviewer lain. Kolom `Dukungan knowledge` dihitung mesin, bukan opini reviewer.

## Reviewer

| Kode | Identitas model | Tanggal | Jenis review | Self-check? |
|---|---|---|---|---|
| `R1` | `commandcode/deepseek/deepseek-v4.1-flash` | 2026-12-27 | cross-family LLM review | tidak |
| `R2` | `commandcode/moonshotai/Kimi-K3.1-Pro` | 2026-12-27 | same-model self-check | ya, ini generatornya sendiri |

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
| `training-v1-candidate-361` | Surat Keputusan Dirjen Dikti nomor berapa yang membuka cikal bakal Polinema pada 1979? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-362` | Keputusan Presiden Nomor 59 Tahun 1982 menetapkan nama awal Polinema sebagai apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-363` | Dalam sejarah Polinema, Jurusan Teknik Kimia mulai dibuka pada tahun berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-364` | Melalui SK Mendikbud Nomor 0313/O/1991, nama Polinema berubah menjadi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-365` | Wakil Direktur I Polinema yang membidangi akademik dijabat oleh siapa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-366` | Misi Polinema dalam pengelolaan pendidikan menekankan prinsip tata kelola seperti apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-367` | Kampus utama Polinema beralamat di jalan dan nomor berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-368` | Berdasarkan SK Mendikbud 0313/O/1991, Politeknik Universitas Brawijaya menyelenggarakan jenjang apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-369` | Target Renstra Polinema untuk akreditasi institusi dan program studi adalah peringkat apa? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-370` | CV Direktur Polinema tersedia buat diunduh gak? | `hard-negative` | `sehari-hari` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-371` | Jenjang pendidikan apa di Polinema yang menghasilkan gelar Ahli Madya? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-372` | Total jam perkuliahan Program Diploma III Polinema berapa jam? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-373` | Lulusan D-IV Teknologi Kimia Industri dapat bekerja di jenis industri apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-374` | Magister Terapan Optimasi Rekayasa Kimia diselenggarakan oleh jurusan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-375` | Program S-2 Rekayasa Teknologi Manufaktur berada di jurusan apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-376` | Prodi D-IV yang tersedia di PSDKU Lumajang apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-377` | Program studi D-III apa yang tersedia di PSDKU Pamekasan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-378` | Double Degree karo SJU China kuwi kanggo prodi apa? | `in-scope` | `campur-jawa` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-379` | lulusan Kelas PLN dpt gelar setara jnjang apa? | `hard-negative` | `typo` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-380` | Sebelum menjadi PSDKU Polinema, Politeknik Kediri diselenggarakan oleh yayasan apa? | `hard-negative` | `formal` | `profil-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-381` | Apakah kurikulum Kelas Internasional Polinema sama dengan program reguler? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-382` | Program Double Degree Polinema menggunakan bahasa pengantar apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-383` | Apakah mahasiswa Kelas Internasional berkesempatan magang di luar negeri? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-384` | Kuota calon penerima beasiswa Polinema mengikuti ketentuan dari pihak mana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-385` | Beasiswa dari bidang Kemahasiswaan Polinema bertujuan membantu apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-386` | Apakah halaman Pengumuman SPMB memuat hasil seleksi Jalur RPL? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-387` | Tahapan daftar ulang pada Pengumuman SPMB juga tersedia bagi peserta jalur apa selain Mandiri? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-388` | Alih jenjang dari D3 ke D4 total jam belajarnya berapa sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-389` | Beasiswa Online Polinema dapat diakses melalui alamat situs apa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-390` | Selain Reguler, Kelas Internasional, dan Fast Track, jalur program pendidikan apa yang tersedia? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-391` | Kapan daftar ulang mahasiswa lama untuk semester ganjil 2026/2027 dilaksanakan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-392` | Kapan libur Idul Fitri pada semester genap 2026/2027 menurut kalender akademik? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-393` | Kapan UTS semester genap 2026/2027 dijadwalkan dalam kalender akademik Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-394` | Paket mata kuliah semester berjalan harus ditetapkan program studi sebelum kegiatan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-395` | Beban belajar total Program Diploma Dua Polinema berkisar berapa SKS? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-396` | Kelas kuliah Polinema maksimal berapa mahasiswa? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-397` | Berapa lama masa percobaan bagi mahasiswa berstatus Lulus Percobaan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-398` | Bagaimana kewajiban UKT jika cuti diajukan sebelum semester berikutnya dimulai? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-399` | Di situs resmi, Pedoman MBKM tersedia dalam bentuk apa ya? | `hard-negative` | `semi-formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-400` | Pra-yudisium akhir semester diadakan oleh siapa? | `hard-negative` | `telegraphic` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-401` | Selain daring dan luring, layanan BAK tersedia melalui kanal apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-402` | Surat Model C dapat diminta melalui sistem layanan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-403` | Rekonsiliasi SAK dan SIMAK BMN ditangani oleh bagian apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-404` | BAUK Polinema berada di bawah dan bertanggung jawab langsung kepada siapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-405` | Pengolahan data untuk mendukung keputusan pimpinan merupakan tugas unit apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-406` | Ekstensi telepon Puskom Polinema berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-407` | UPT Perpustakaan Polinema berkantor di gedung apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-408` | Akun Instagram Job Placement Center Polinema namanya apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-409` | Keringanan UKT mahasiswa lama ngajukannya lewat sistem apa sih? | `hard-negative` | `sehari-hari` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-410` | Alamat email resmi Kantor Urusan Internasional Polinema adalah apa? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-411` | Graha Teater Polinema terletak di belakang gedung apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-412` | Lapangan Bola Voli Polinema berada di bagian kampus mana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-413` | Koleksi digital nonbuku Perpustakaan Polinema tersedia dalam format apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-414` | UKM radio kampus Polinema namanya apa sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-415` | Himpunan Mahasiswa Jurusan Teknik Sipil Polinema disingkat apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-416` | Satgas PPKPT Polinema dibentuk berdasarkan Keputusan Direktur nomor berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-417` | Selain informasi lowongan kerja, JPC menyediakan basis data tentang apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-418` | Poliklinik Polinema melayani pemeriksaan kesehatan pada waktu apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-419` | Satgas PPKPT Polinema dibentuk untuk periode tahun apa saja? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-420` | JPC bertujuan membantu mahasiswa memperoleh pekerjaan pada waktu apa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-421` | Hasil penelitian yang disebarluaskan Polinema diharapkan mencerminkan masalah apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-422` | Pengabdian kepada masyarakat Polinema memberikan masukan internal untuk apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-423` | Fasilitas publikasi karya ilmiah Polinema terbuka bagi peneliti dari kalangan apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-424` | Bidang Kerja Sama Polinema menjalin hubungan dengan tiga kelompok stakeholder apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-425` | Sertifikat ISO yang tercatat di KJM Polinema serinya apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-426` | Laporan Keuangan BLU Polinema disajikan sesuai PSAP nomor berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-427` | Fase Renstra 2015-2019 mencakup pengembangan program studi baru pada jenjang apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-428` | Pembangunan Zona Integritas Polinema diarahkan menuju dua predikat apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-429` | Jumlah paket PKM DIPA ditentukan oleh apa? | `hard-negative` | `telegraphic` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-430` | KUI Polinema mendorong internasionalisasi melalui bentuk kelas seperti apa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-431` | Bagaimana cara menghilangkan bau amis pada peralatan makan? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-432` | Apa manfaat melakukan pemanasan sebelum olahraga ya? | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-433` | Bagaimana cara mengatur keuangan dengan metode amplop? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-434` | Beras disimpan gimana biar tidak dihinggapi kutu? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-435` | Kenapa handphone cepat panas saat dipakai main gim ya? | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-436` | Gimana cara mengusir nyamuk tanpa obat semprot? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-437` | Ada rekomendasi kegiatan akhir pekan bersama keluarga di rumah? | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-438` | beda hujan sm grims apa? | `out-of-scope` | `typo` | - | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-439` | Kolam renang mahasiswa Polinema ada? | `hard-negative` | `telegraphic` | `kehidupan-kampus` | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-440` | Polinema nduwe layanan penitipan anak kanggo staf lan mahasiswa ora? | `hard-negative` | `campur-jawa` | `layanan-kampus` | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [ ]; R2 [ ] |  |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
