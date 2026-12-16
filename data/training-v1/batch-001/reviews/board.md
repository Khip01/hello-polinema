# Board Review, batch-001

> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.
>
> **Batch:** `batch-001`
>
> **Data:** `batch-001/data.json`
>
> **Jumlah:** 80 item
>
> **Generator:** `xkiro/openai/gpt-6-luna`

Setiap reviewer LLM punya satu kolom. Kolom reviewer boleh berbeda pendapat dan boleh menyangkal reviewer lain. Kolom `Dukungan knowledge` dihitung mesin, bukan opini reviewer.

## Reviewer

| Kode | Identitas model | Tanggal | Jenis review | Self-check? |
|---|---|---|---|---|
| `R1` | `xkiro/openai/gpt-6.1-sol` | 2026-11-16 | cross-variant LLM review | tidak |

## Cara mengisi

Pada kolom `Dipilih`, centang **tepat satu** sumber untuk setiap item. Sumbernya:

- `Gen`: pakai data.json apa adanya, tanpa perubahan reviewer.
- `R1`: pakai usulan reviewer pada kolomnya.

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
| Dukungan knowledge | 80 | 71 | 0 | 0 | 0 | 0 | 12 |

| Pemeriksaan | Hasil |
|---|---|
| Item sudah diputuskan | 9 dari 80 |
| Item belum diputuskan | 71 |
| Item perlu perhatian | 12 |

## Daftar review
>
> Prediksi Laya tidak ditampilkan pada lembar ini.

### profil-institusi

> Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, dan gambaran umum Polinema.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-001` | Polinema dikenal sebagai perguruan tinggi dengan karakter pendidikan seperti apa? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-002` | Kapan Polinema mulai berdiri sebagai perguruan tinggi vokasi? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-003` | Visi Polinema mengarah pada keunggulan di bidang apa? | `in-scope` | `semi-formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-004` | Bagaimana status akreditasi institusi Polinema? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-005` | Alamat kampus utama Polinema berada di daerah mana? | `hard-negative` | `semi-formal` | `kehidupan-kampus` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-006` | Apa misi Polinema dalam pendidikan dan pengabdian? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-007` | Struktur organisasi Polinema? | `hard-negative` | `telegraphic` | `informasi-institusi` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-008` | Polinema itu kampus negeri atau swasta? | `in-scope` | `sehari-hari` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-081` | Polinema memiliki senat atau badan akademik seperti apa? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-082` | Polinema termasuk perguruan tinggi vokasi di bawah kementerian apa? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-009` | Apa saja ruang lingkup pengawasan Satuan Pengawasan Intern Polinema? | `hard-negative` | `formal` | `kehidupan-kampus` | catatan coverage tidak terpetakan |  | Gen [x]; R1 [ ] |  |
| `training-v1-candidate-061` | Penelitian terapan apa yang dikembangkan Polinema? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-062` | Informasi pengabdian kepada masyarakat Polinema ditemukan di mana? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-063` | Apa saja bentuk kerja sama yang ditawarkan Polinema kepada mitra usaha? | `in-scope` | `formal` | - | terdukung |  | Gen [x]; R1 [ ] |  |
| `training-v1-candidate-064` | Publikasi resmi hasil penelitian Polinema dibaca melalui kanal apa? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-065` | dana pengabdian masyarakat polinema berasal dari mana | `in-scope` | `telegraphic` | - | terdukung |  | Gen [x]; R1 [ ] |  |
| `training-v1-candidate-066` | Penelitian dosen Polinema dibiayai dari mana? | `hard-negative` | `sehari-hari` | `kehidupan-kampus` | terdukung |  | Gen [x]; R1 [ ] |  |
| `training-v1-candidate-067` | Apa saja skema PKM Hibah yang tersedia di Polinema? | `in-scope` | `formal` | - | terdukung |  | Gen [x]; R1 [ ] |  |
| `training-v1-candidate-068` | Dokumen resmi kerja sama Polinema tersedia di situs mana? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-084` | Kerja sama riset Polinema dengan lembaga lain dibahas di mana? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-010` | Sistem akademik di Polinema dipakai untuk mengatur apa saja? | `hard-negative` | `semi-formal` | `layanan-kampus` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-019` | Saya mahasiswa Teknik Mesin, jadwal ujian dilihat di mana? | `in-scope` | `semi-formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-030` | Kapan mahasiswa Polinema mulai mengikuti perkuliahan semester baru? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-031` | Kalender akademik Polinema memuat informasi apa saja? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-032` | Pedoman akademik mahasiswa bisa dibaca di mana? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-033` | Program MBKM di Polinema dijalankan seperti apa? | `in-scope` | `semi-formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-034` | Apakah mahasiswa bisa mengulang ujian tugas akhir kalau tidak lulus? | `in-scope` | `formal` | - | terdukung |  | Gen [x]; R1 [ ] |  |
| `training-v1-candidate-035` | Cara isi KRS gimana ya? | `in-scope` | `sehari-hari` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-038` | Apakah kegiatan magang dapat diakui dalam urusan akademik? | `hard-negative` | `formal` | `informasi-institusi` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-049` | Di mana melihat KHS semester saya? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-011` | Sebutkan pilihan jurusan yang ada di Polinema. | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-012` | Saya ingin belajar bidang komputer, prodi Polinema yang cocok apa? | `in-scope` | `sehari-hari` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-013` | Jenjang diploma yang bisa dipilih di Polinema apa saja? | `in-scope` | `formal` | - | terdukung |  | Gen [x]; R1 [ ] |  |
| `training-v1-candidate-014` | Program studi apa yang tersedia di PSDKU Polinema? | `hard-negative` | `semi-formal` | `profil-institusi` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-015` | Lulusan program studi bisnis Polinema biasanya bekerja di bidang apa? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-016` | Ada prodi elektro di Polinema gak? | `in-scope` | `sehari-hari` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-017` | Apa perbedaan jurusan yang tersedia di Polinema? | `in-scope` | `telegraphic` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-018` | Prodi teknologi informasi di Polinema mempelajari bidang apa? | `hard-negative` | `formal` | `akademik` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-070` | Apa perbedaan jurusan dan program studi di Polinema? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-083` | Ada jurusan yang fokus pada teknik sipil di Polinema? | `in-scope` | `sehari-hari` | - | terdukung |  | Gen [ ]; R1 [ ] |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-020` | Apakah jurusan informatika Polinema bisa memperbaiki laptop saya? | `hard-negative` | `sehari-hari` | `program-studi` | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-071` | Bagaimana resep soto ayam yang sederhana? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-072` | Buatkan program Python untuk menghitung rata-rata nilai. | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-073` | Cuaca Malang besok? | `out-of-scope` | `telegraphic` | - | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-074` | Film keluarga apa yang bagus untuk akhir pekan? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-075` | Laptop saya lambat, cara memperbaikinya bagaimana? | `out-of-scope` | `sehari-hari` | - | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-076` | Rute dari Malang ke Surabaya yang nyaman bagaimana? | `out-of-scope` | `semi-formal` | - | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-077` | Apa obat yang tepat untuk sakit kepala? | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-078` | Tolong jelaskan cara menghitung luas segitiga. | `out-of-scope` | `formal` | - | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-079` | Apakah jurusan akuntansi Polinema bisa menghitung pajak usaha saya? | `hard-negative` | `sehari-hari` | `program-studi` | tanpa knowledge (memang) |  | Gen [ ]; R1 [ ] |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-021` | Bagaimana tahapan mendaftar sebagai mahasiswa baru Polinema? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-022` | Jalur penerimaan mahasiswa baru Polinema apa saja? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-023` | Dokumen apa yang perlu disiapkan untuk pendaftaran? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-024` | Kapan periode pendaftaran jalur mandiri Polinema dibuka? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-025` | Biaya daftar Polinema berapa? | `in-scope` | `telegraphic` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-026` | Apakah calon mahasiswa bisa mengajukan beasiswa? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-027` | Situs resmi untuk daftar Polinema yang mana? | `hard-negative` | `sehari-hari` | `layanan-kampus` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-028` | Saya baru lulus SMA, bagaimana cara memilih jalur masuk Polinema? | `in-scope` | `semi-formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-039` | Kapan pendaftaran mahasiswa baru Polinema dimulai? | `hard-negative` | `formal` | `akademik` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-059` | Jalur masuk mana yang memakai hasil UTBK? | `in-scope` | `formal` | - | terdukung |  | Gen [x]; R1 [ ] | Hampir duplikat dengan candidate-021 dan tidak memiliki pengalih kehidupan-kampus yang jelas. |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-029` | Saya mau ikut UKM di Polinema, ada apa saja pilihannya? | `hard-negative` | `sehari-hari` | `calon-mahasiswa` | catatan coverage tidak terpetakan |  | Gen [x]; R1 [ ] |  |
| `training-v1-candidate-050` | Apakah Polinema memiliki lapangan olahraga untuk mahasiswa? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-051` | Fasilitas belajar apa yang tersedia bagi mahasiswa Polinema? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-052` | UKM apa aja yang bisa diikuti mahasiswa baru? | `in-scope` | `sehari-hari` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-053` | Bagaimana kegiatan organisasi mahasiswa di Polinema? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-054` | Apakah Polinema menyediakan layanan kesehatan di kampus? | `hard-negative` | `formal` | `layanan-kampus` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-055` | Tempat olahraga mahasiswa Polinema ada di mana? | `in-scope` | `sehari-hari` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-056` | Bagaimana informasi keamanan dan bantuan darurat di kampus? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-057` | Kehidupan mahasiswa di lingkungan Polinema seperti apa? | `in-scope` | `semi-formal` | - | catatan coverage tidak terpetakan |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-069` | Selain UKM, organisasi mahasiswa apa yang tersedia di Polinema? | `in-scope` | `telegraphic` | - | terdukung |  | Gen [ ]; R1 [ ] |  |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Dukungan knowledge | `R1` | Dipilih | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-040` | Bagian mana yang membantu perubahan data mahasiswa? | `hard-negative` | `formal` | `akademik` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-041` | BAK menangani kebutuhan administrasi mahasiswa yang mana? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-042` | Layanan PUSKOM Polinema dapat membantu masalah apa? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-043` | Bagaimana cara menghubungi unit resmi Polinema? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-044` | Kartu mahasiswa hilang, urus ke mana? | `hard-negative` | `telegraphic` | `kehidupan-kampus` | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-045` | Bagaimana cara memperbarui data pribadi mahasiswa? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-046` | Akun sistem kampus saya bermasalah, harus menghubungi siapa? | `in-scope` | `sehari-hari` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-047` | Portal layanan resmi mahasiswa Polinema diakses melalui mana? | `in-scope` | `formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-048` | Bagian BAUK melayani urusan mahasiswa yang seperti apa? | `in-scope` | `semi-formal` | - | terdukung |  | Gen [ ]; R1 [ ] |  |
| `training-v1-candidate-060` | Bagaimana prosedur meminta surat keterangan mahasiswa? | `in-scope` | `sehari-hari` | - | terdukung |  | Gen [ ]; R1 [ ] |  |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:**
- **Item yang perlu ditulis ulang:**
- **Item yang perlu dihapus:**
- **Item yang perlu review kedua:**
- **Catatan distribusi atau variasi bahasa:**

**Catatan umum:**
