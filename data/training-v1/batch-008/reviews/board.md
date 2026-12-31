# Board Review, batch-008

> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.
>
> **Batch:** `batch-008`
>
> **Data:** `batch-008/data.json`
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
| `training-v1-candidate-601` | Tujuan institusi Polinema menyebut lulusan perlu menguasai dua kelompok kemampuan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-602` | Fase Renstra 2015-2019 mengatur pemberian remunerasi berdasarkan ukuran apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-603` | Pengembangan sistem informasi manajemen pendidikan pada Renstra 2015-2019 diarahkan menjadi seperti apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-604` | Dalam gambaran umum Polinema, jaringan kerja sama mencakup organisasi nonpemerintah dan tiga jenis institusi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-605` | Kampus utama Polinema berada di lingkungan kawasan Kota Malang yang dikenal untuk fungsi apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-606` | Pada 1991, Politeknik Malang berada di bawah naungan universitas mana sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-607` | Cikal bakal Polinema dibuka melalui Surat Keputusan pejabat dari direktorat jenderal apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-608` | Periode implementasi SPMI pada Renstra Polinema? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-610` | Sejak memperoleh status kemandirian pada 2004, Polinema mengembangkan dua jenjang program studi apa? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-609` | Akreditasi UNGGUL D-IV Teknologi Kimia Industri dikaitkan dengan kualitas pada aspek apa saja? | `hard-negative` | `formal` | `profil-institusi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | Menurut saya jika pertanyaannya mengarah ke "teknologi kimia industri", maka harusnya ya ini menurut saya masuknya ke program studi, kecuali kalo misal pertanyaannya akreditasi polinema secara general baru itu profil institusi gitulo, gimana? paham ga maksud saya? |
| `training-v1-candidate-611` | Berapa semester mahasiswa Sarjana Terapan Polinema mengikuti kuliah di kampus sebelum tahap akhir? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-612` | Syarat memperoleh A.Md pada Program Diploma III mencakup Praktek Kerja Lapangan dan tugas dalam bentuk apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-613` | Dua program studi D-IV bidang pariwisata di Jurusan Administrasi Niaga Polinema adalah apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-614` | Apa nama program jenjang S3 yang tersedia di Jurusan Teknik Mesin Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-615` | Prodi magister terapan di Jurusan Teknologi Informasi Polinema namanya apa sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-616` | Setelah izin PSDKU Kediri diperoleh, tiga program D-IV apa yang ditambahkan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-617` | Pilihan Program Double Degree dengan Management and Science University Malaysia mencakup prodi apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-618` | Prodi D4 ap ja yg ad d PSDKU Pmksan? | `in-scope` | `typo` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-619` | Kelas GMF neng Polinema fokuse ing bidang keahlian apa? | `hard-negative` | `campur-jawa` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-620` | Program D-III yang mempelajari konstruksi jalan, jembatan, dan bangunan air berada di bawah jurusan apa? | `hard-negative` | `formal` | `calon-mahasiswa` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-621` | Pendaftaran RPL Transfer Kredit Polinema dilakukan melalui portal resmi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-622` | Pembayaran melalui Bank Himbara di portal SPMB dapat diproses oleh bank apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-623` | Komponen pembiayaan apa yang ditanggung skema fully funded International Bachelor Program selain living allowance? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-624` | Pada skema self-funded International Bachelor Program, biaya ditetapkan dalam periode waktu apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-625` | Matrikulasi pada RPL Transfer Kredit Polinema diselenggarakan dalam kondisi seperti apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-626` | Masa studi peserta RPL Transfer Kredit ditentukan oleh jenjang tujuan dan kebijakan pihak mana ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-627` | Tautan registrasi dan daftar ulang mahasiswa baru tersedia melalui kanal resmi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-628` | Jalur SNBT dapat digunakan untuk mendaftar pada dua jenjang pendidikan apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-629` | Kontak telepon KUI yang tercantum bagi calon mahasiswa asing pada International Bachelor Program adalah berapa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-630` | Keputusan mata kuliah RPL yang direkognisi ditentukan berdasarkan dokumen akademik apa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-631` | Pengajuan cuti akademik Polinema harus disertai alasan kuat dan diketahui oleh siapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-632` | Bagaimana kewajiban mahasiswa terhadap mata kuliah pada semester yang pernah diambil sebagai masa cuti? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-633` | Berapa kali mahasiswa mengisi KRS dalam satu semester di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-634` | Hibah pembelajaran vokasi yang dijalankan P3AI memakai pendekatan berbasis apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-635` | Mahasiswa dengan potensi hasil akhir seperti apa yang berhak mendapat kesempatan remedial ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-636` | Kalau revisi tugas akhir telat dari batas yudisium, status mahasiswanya jadi apa sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-637` | Alamat LMS untuk komunitas Teknik Listrik Polinema adalah apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-638` | Pengumuman nilai pra-yudisium semester ganjil 2026/2027? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-639` | Pendidikan dasar kedisiplinan mahasiswa baru Polinema diselenggarakan di lingkungan lembaga pendidikan apa? | `hard-negative` | `formal` | `kehidupan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-640` | Rekomendasi kelulusan ujian tugas akhir disampaikan melalui dokumen resmi apa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-641` | Selain mengisi formulir dari unit, permohonan peminjaman aset BMN dapat diajukan dengan surat kepada siapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-642` | Kantor Pengelola Usaha Polinema berada di gedung dan lantai mana? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-643` | Nomor narahubung Pengelola Usaha untuk layanan aset BMN Polinema adalah berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-644` | Pengadaan bahan pustaka yang diperlukan pemustaka termasuk layanan unit apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-645` | Pendaftaran anggota UPT Perpustakaan Polinema dapat dilakukan pada waktu apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-646` | Kalau mau mengirim saran digital ke Polinema, bisa lewat portal apa sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-647` | Apakah UPT Percetakan dan Penerbitan Polinema mulai membuka layanan untuk masyarakat? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-648` | Tahun perjanjian ESDP Polinema dan ASPI? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-649` | Penerbitan buletin dan bahan penerbitan bagi tamu merupakan tugas unit apa di Polinema? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |
| `training-v1-candidate-650` | Masyarakat yang ingin meningkatkan kemampuan interaksi internasional dapat mengikuti layanan pengembangan terutama pada bahasa apa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-651` | Perangkat tampilan apa yang tersedia pada setiap ruang kelas dan laboratorium yang relevan di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-652` | Selain menyediakan makanan dan minuman, kantin kampus Polinema juga menjadi tempat untuk apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-653` | Kegiatan pencegahan Satgas PPKPT dilakukan melalui penyusunan pedoman dan pelaksanaan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-654` | Dua Keputusan Direktur Nomor 6 Tahun 2013 dan Nomor 106 Tahun 2013 menjadi dasar pembentukan unit apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-655` | Himpunan Mahasiswa Jurusan Akuntansi Polinema dikenal dengan singkatan apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-656` | UKM Bhakti Karya Mahasiswa di Polinema biasa disingkat apa sih? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-657` | ESDP yang menjadi asal pembentukan ETU merupakan kerja sama Polinema dengan organisasi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-658` | Kuliah tamu babagan pengembangan pribadi lan pendidikan karakter neng Polinema dianakake unit apa? | `in-scope` | `campur-jawa` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-659` | Masjid An Nur Polinema dapat digunakan untuk kegiatan rohani oleh kelompok sivitas apa saja? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-660` | Program magang mahasiswa yang difasilitasi JPC tersedia dalam dua jenis jangka waktu apa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-661` | Secara global, penelitian yang dilaksanakan Polinema terbagi menjadi dua kategori apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-662` | Pengembangan hasil penelitian dalam PKM DIPA diterapkan menjadi produk, prosedur, atau bentuk baru apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-663` | Selain Ditjen Pendidikan Tinggi dan industri, sumber sponsor PKM Hibah yang dicontohkan adalah lembaga apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-664` | Selain seminar, kegiatan pengembangan penelitian apa yang diselenggarakan UPT P2M? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-665` | Pengukuran apa yang dilakukan KJM Polinema untuk mengetahui pengalaman pengguna layanan ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-666` | Penandatanganan Pakta Integritas pada Dies Natalis ke-44 Polinema berlangsung pada tanggal apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-667` | Pembacaan Pakta Integritas dalam rangkaian Dies Natalis ke-44 dipimpin oleh pejabat pada jabatan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-668` | Program twinning, joint degree, double degree dikembangkan unit apa? | `in-scope` | `telegraphic` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-669` | Pakta Integritas Polinema pada upacara pusat ditandatangani secara simbolis oleh Direktur dan jajaran pejabat apa saja? | `hard-negative` | `formal` | `profil-institusi` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |
| `training-v1-candidate-670` | SPI Polinema menjalin koordinasi pengawasan dengan badan pengawas dan auditor yang berasal dari lingkup mana? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [ ]; R2 [x] |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-671` | Mengapa daun tanaman umumnya tampak berwarna hijau? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-672` | Bagaimana cara mengatur kecerahan layar agar mata lebih nyaman saat membaca? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-673` | Apa langkah yang membantu menjaga kualitas baterai ponsel dalam penggunaan sehari-hari? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-674` | Bagaimana teknik melipat pakaian agar tidak mudah kusut saat disimpan? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-675` | Strategi apa yang bisa membantu seseorang berhenti menunda pekerjaan ya? | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-676` | Kenapa rasa kopi bisa berubah setelah dibiarkan dingin sih? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-677` | Bagaimana cara merawat tali sepatu agar tidak cepat kotor dan rusak? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-678` | gmn cra milih semangka yg manis? | `out-of-scope` | `typo` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-679` | Apakah kantin Polinema menerima pesanan katering untuk acara pribadi mahasiswa? | `hard-negative` | `formal` | `layanan-kampus` | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |
| `training-v1-candidate-680` | Apakah Polinema menyediakan studio podcast yang bisa dipinjam organisasi mahasiswa? | `hard-negative` | `formal` | `kehidupan-kampus` | tanpa knowledge (memang) |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
