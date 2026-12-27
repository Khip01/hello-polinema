# Board Review, batch-004

> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.
>
> **Batch:** `batch-004`
>
> **Data:** `batch-004/data.json`
>
> **Jumlah:** 80 item
>
> **Generator:** `commandcode/moonshotai/Kimi-K3.1-Pro`

Setiap reviewer LLM punya satu kolom. Kolom reviewer boleh berbeda pendapat dan boleh menyangkal reviewer lain. Kolom `Dukungan knowledge` dihitung mesin, bukan opini reviewer.

## Reviewer

| Kode | Identitas model | Tanggal | Jenis review | Self-check? |
|---|---|---|---|---|
| `R1` | `commandcode/deepseek/deepseek-v4.1-flash` | 2026-12-25 | cross-family LLM review | tidak |
| `R2` | `commandcode/moonshotai/Kimi-K3.1-Pro` | 2026-12-25 | same-model self-check | ya, ini generatornya sendiri |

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
| `training-v1-candidate-281` | Jurusan apa saja yang dibuka Polinema pada 1986 dengan bantuan The Australian Project? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-282` | Nomor SK apa yang menjadi dasar kemandirian Polinema pada 2004? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-283` | Metode pembelajaran apa yang disebut dalam gambaran umum pendidikan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-284` | Lulusan Polinema diharapkan memiliki daya saing seperti apa sesuai tujuan institusi? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-285` | Siapa Wakil Direktur Polinema yang membidangi kemahasiswaan dan alumni? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-286` | Organ Polinema apa yang merekomendasikan sanksi atas pelanggaran norma akademik? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-287` | Apa tema fase pembangunan pendidikan Polinema periode 2010 sampai 2014? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-288` | Dokumen akreditasi institusi sebelum 2016 tersedia dalam bentuk apa di situs Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-289` | Lembaga mana yang memberi akreditasi UNGGUL untuk D-III Teknik Kimia Polinema? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-290` | Renstra Polinema 2020 sampai 2024 mengalami revisi pada tanggal apa saja ya? | `hard-negative` | `semi-formal` | `informasi-institusi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-291` | Kompetensi utama lulusan Magister Terapan Sistem Informasi Akuntansi diarahkan pada kemampuan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-292` | Program D-III Manajemen Informatika di Jurusan Teknologi Informasi ditingkatkan menjadi prodi apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-293` | Apa saja fokus keilmuan Magister Terapan Rekayasa Teknologi Informasi Polinema? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-294` | Bidang fokus pendidikan Magister Terapan Teknik Elektro Polinema mencakup apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-295` | Berapa lama studi Doktor Terapan Optimasi Desain Mekanik di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-296` | Program D-III Teknologi Pertambangan diselenggarakan melalui kerja sama dengan pihak apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-297` | Lulusan D-IV Manajemen Rekayasa Konstruksi dipersiapkan untuk peran apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-298` | Gelar S.ST diberikan setelah menyelesaikan jenjang pendidikan apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-300` | Izin pembukaan PSDKU Kediri keluar lewat SK nomor berapa sih? | `hard-negative` | `sehari-hari` | `profil-institusi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] | kalo kata saya sih yang saya rasakan sebagai pembaca, ini pertanyaannya lebih mengarah ke profil institusi, dan sudah bagus di knowldge yang menjawab pertanyaan ini itu dia memberikan routingtopics ke profil-institusi, sehingg aperlu disesuaikan lagi label nya ini profil-institusi dan mudah tertukarnya dengan label program-studi |
| `training-v1-candidate-307` | Prodi apa yang tersedia untuk Double Degree dengan Shenyang Aerospace University? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] | iya saya setuju bahwasannya ini masuk ke pembahasan program studi |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-299` | Mahasiswa Kelas PLN menerima uang saku pada kegiatan akademik apa? | `hard-negative` | `formal` | `program-studi` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |
| `training-v1-candidate-302` | Capaian pembelajaran dari pendidikan nonformal dapat diakui melalui jalur apa di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] | setuju, karena kalo dirasakan sebagai pembaca ini label nya ini mengarah ke pembahasan akademisi |
| `training-v1-candidate-311` | Dalam satu SKS praktikum, berapa menit kegiatan terbimbing setiap minggu? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-312` | Beban belajar total program Magister Terapan Polinema berkisar berapa SKS ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-313` | Apa syarat mahasiswa dinyatakan aktif pada suatu semester di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-314` | Berapa batas waktu penyerahan surat dispensasi setelah kegiatan berlangsung? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-315` | Berapa jam ketidakhadiran yang dapat membuat mahasiswa berstatus Lulus Percobaan? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-316` | UTS di Polinema jadwalnya disatuin kayak UAS enggak? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-317` | Berapa nilai minimal kelulusan ujian tugas akhir untuk Doktor Terapan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-318` | Kapan periode remedial semester ganjil 2026/2027 dilaksanakan di Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-301` | Apakah Polinema menyediakan jalur Fast Track untuk calon mahasiswa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-303` | Jalur SNBP di Polinema bisa dipakai untuk memilih jenjang apa saja ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-304` | Pengumuman gelombang Jalur Mandiri Polinema dapat dipantau melalui alamat situs apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-305` | Apakah laman penerimaan Polinema mencantumkan nominal UKT untuk calon mahasiswa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-306` | Apakah UKT Kelas Internasional mencakup biaya pertukaran mahasiswa ke luar negeri? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-308` | Tahapan daftar ulang peserta Jalur Mandiri yang diterima tersedia pada halaman apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-310` | lulusan D3 alih jnjang ke D4 nambah brp SKS? | `hard-negative` | `typo` | `akademik` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-309` | Sekretariat beasiswa Polinema berada di bawah subbagian apa? | `hard-negative` | `formal` | `calon-mahasiswa` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] | iya saya setuju jika ini masuk ke pembahasan layanan kampus |
| `training-v1-candidate-320` | Pengisian dokumen SKPI lewat sistem apa? | `hard-negative` | `telegraphic` | `akademik` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] | iya saya juga setuju ini masuk dan berasa masuk ke ranah layanan |
| `training-v1-candidate-321` | BAK Polinema terdiri dari subbagian apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-322` | Selain keuangan, BAUK Polinema membantu pimpinan dalam bidang apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-323` | Nomor pesawat BAUK pada telepon utama Polinema berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-324` | Apakah jaringan internet komputer di lingkungan Polinema tersedia 24 jam? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-325` | Puskom Polinema bertanggung jawab kepada Direktur melalui bidang apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-326` | Kerja sama antarperpustakaan UPT Perpustakaan Polinema mencakup jejaring apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-327` | Surat bebas pustaka bagi mahasiswa yang lulus diterbitkan melalui layanan unit apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-328` | Apa alamat email resmi Kantor Jaminan Mutu Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-329` | Karyawan industri bisa ikut pelatihan singkat bersertifikat di unit mana ya? | `hard-negative` | `sehari-hari` | `kehidupan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-330` | Apakah uji kompetensi bidang logam mesin masuk layanan kerja sama Polinema? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-339` | Alamat sekretariat SKKM di jalan apa? | `hard-negative` | `telegraphic` | `kehidupan-kampus` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] | nicee! saya juga setuu kalo ini layanan juga, karnea ini nanya sekretariat SKKM, yang dimana Skretariat skkm kan berarti tugasnya melayani |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-319` | Dukungan perizinan dinas ke luar negeri bagi sivitas diberikan oleh unit apa? | `hard-negative` | `formal` | `akademik` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] | iya saya setuju ini pertanyananya mengarah ke arah institusi nya bukan akatemik, karena tidak ada akademik mahasiswa disini kallo misal pertanyaannya di rasakan oleh manusia |
| `training-v1-candidate-341` | Strategi pengembangan penelitian Polinema diarahkan pada jenis teknologi dan karya apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-342` | Kegiatan PKM DIPA Polinema mencakup bentuk pelayanan apa kepada masyarakat? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-343` | Selain jurnal, forum publikasi karya ilmiah apa yang disediakan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-344` | Laporan auditor independen Polinema tersedia untuk rentang tahun berapa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-345` | Karakter pendidikan vokasi yang mendasari kerja sama Polinema mengutamakan nilai apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-346` | Dokumen Renstra Polinema periode 2025 sampai 2029 tersedia dalam bentuk apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-347` | Peraturan menteri yang menjadi dasar pembentukan SPI Polinema diperbarui pada tahun berapa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-348` | Penandatanganan Pakta Integritas Polinema dilakukan nalika Dies Natalis kaping pira? | `in-scope` | `campur-jawa` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-349` | Audit internal dan pengendalian dokumen ISO merupakan kegiatan unit apa di Polinema? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-350` | Pengurusan pertukaran staf dan dosen ke luar negeri dibantu unit apa ya? | `hard-negative` | `semi-formal` | `akademik` | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-331` | Di bagian kampus mana Masjid An Nur Polinema berada? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-332` | Active Board di Polinema tersedia di fasilitas apa ya? | `in-scope` | `semi-formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-333` | Organisasi kemahasiswaan Polinema bertujuan mengembangkan sikap dan kemampuan apa? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-334` | Lapangan Mini Soccer Polinema ada di sebelah mana ya? | `in-scope` | `sehari-hari` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-335` | Berapa durasi maksimal program magang yang difasilitasi JPC Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-336` | Anggota Satgas PPKPT Polinema berasal dari unsur sivitas apa saja? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-337` | Apa nama UKM yang mewadahi kegiatan usaha mahasiswa Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-338` | Apa koleksi terbitan berkala yang tersedia di Perpustakaan Polinema? | `in-scope` | `formal` | - | terdukung |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-340` | Pelatihan peningkatan karier untuk alumni Polinema disediakan oleh unit apa? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  |  | Gen [ ]; R1 [x]; R2 [ ] |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | `R2` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-351` | Bagaimana cara merawat ban sepeda agar tidak cepat aus? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-352` | Apa perbedaan antara tabungan biasa dan deposito? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-353` | Makanan matang sebaiknya disimpan di kulkas berapa lama ya? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-354` | Gimana cara menyusun jadwal belajar yang realistis di rumah? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-355` | Penyebab kipas laptop berbunyi keras? | `out-of-scope` | `telegraphic` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-356` | Apa manfaat membaca buku sebelum tidur? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-357` | gmn cra bersihkin noda kopi di bju putih? | `out-of-scope` | `typo` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-358` | Napa kuping bisa bengkak sawise kegigitan serangga? | `out-of-scope` | `campur-jawa` | - | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-359` | Bus antarjemput mahasiswa PSDKU tersedia? | `hard-negative` | `telegraphic` | `layanan-kampus` | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |
| `training-v1-candidate-360` | Apakah poliklinik Polinema menyediakan perawatan ortodonti untuk mahasiswa? | `hard-negative` | `formal` | `kehidupan-kampus` | tanpa knowledge (memang) |  |  | Gen [x]; R1 [ ]; R2 [ ] |  |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
