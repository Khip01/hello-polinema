# Review Manusia, Batch 001

> **Tujuan:** memeriksa apakah kandidat data layak masuk pool training.
>
> **Status:** Review historis selesai, rekonsiliasi 9 baris selesai 2026-12-15
>
> **Batch:** `batch-001`
>
> **Data:** `batch-001/data.json`
>
> **Jumlah:** 80 item, 10 per label
>
> **Distribusi:** 56 `in-scope`, 8 `out-of-scope`, 16 `hard-negative`

> **Rekonsiliasi 2026-11-20:** Kolom pertanyaan di bawah disamakan dengan
> `batch-001/data.json`. Sembilan baris memiliki teks yang tidak sama dengan
> rekaman review sebelumnya: delapan item diganti setelah review, dan satu
> baris berbeda dari data kandidat yang tersimpan. Baris tersebut ditandai
> `Belum` sampai review ulang tercatat. `human.json` tetap menjadi rekaman
> historis keputusan sebelumnya.

> **Rekonsiliasi 2026-12-15:** Sembilan baris itu sudah ditinjau ulang
> peneliti lewat board dan tercatat di `reviews/board-decisions.json` dan
> `reviews/board.md`. Keputusannya disalin ke kolom keputusan di bawah,
> memakai nilai yang sama dengan keputusan yang tercatat. Catatan lama
> tetap dituliskan sebagai jejak rekonsiliasi, lalu ditambahkan catatan
> reviewer. Sekarang 80 dari 80 item sudah diputuskan.

Reviewer LLM pendamping: `xkiro/openai/gpt-6.1-sol`. Seluruh rekomendasi Sol
disetujui peneliti. Keputusan mesin tersimpan di
`batch-001/reviews/human.json`.

## Cara review

Isi kolom keputusan pada setiap baris. Gunakan pilihan berikut:

- `terima`: teks, label, group, dan gaya sudah layak.
- `ubah label`: teks layak, tetapi label usulan salah.
- `ubah group`: label layak, tetapi group perlu dipindahkan.
- `tulis ulang`: maksud layak, tetapi kalimat perlu diperbaiki.
- `hapus`: item tidak layak atau tidak relevan.
- `tandai outlier`: kasus tidak biasa dan perlu keputusan tambahan.

## Referensi delapan label

| Label | Cakupan |
|---|---|
| `profil-institusi` | Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, dan gambaran umum Polinema. |
| `program-studi` | Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU. |
| `calon-mahasiswa` | Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar. |
| `akademik` | Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa. |
| `layanan-kampus` | BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis. |
| `kehidupan-kampus` | Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus. |
| `informasi-institusi` | Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan. |
| `luar-topik` | Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum. |

## Ringkasan distribusi

| Label | Item |
|---|---:|
| `profil-institusi` | 10 |
| `program-studi` | 10 |
| `calon-mahasiswa` | 10 |
| `akademik` | 10 |
| `layanan-kampus` | 10 |
| `kehidupan-kampus` | 10 |
| `informasi-institusi` | 10 |
| `luar-topik` | 10 |
| **Total** | **80** |

## Daftar review

> Prediksi Laya tidak ditampilkan pada lembar ini.

### profil-institusi

> Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, dan gambaran umum Polinema.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-001` | Polinema dikenal sebagai perguruan tinggi dengan karakter pendidikan seperti apa? | `in-scope` | `formal` | - | terima | `profil-institusi` | `in-scope` |  |
| `training-v1-candidate-002` | Kapan Polinema mulai berdiri sebagai perguruan tinggi vokasi? | `in-scope` | `formal` | - | terima | `profil-institusi` | `in-scope` |  |
| `training-v1-candidate-003` | Visi Polinema mengarah pada keunggulan di bidang apa? | `in-scope` | `semi-formal` | - | terima | `profil-institusi` | `in-scope` |  |
| `training-v1-candidate-004` | Bagaimana status akreditasi institusi Polinema? | `in-scope` | `formal` | - | terima | `profil-institusi` | `in-scope` |  |
| `training-v1-candidate-005` | Alamat kampus utama Polinema berada di daerah mana? | `hard-negative` | `semi-formal` | `kehidupan-kampus` | terima | `profil-institusi` | `hard-negative` |  |
| `training-v1-candidate-006` | Apa misi Polinema dalam pendidikan dan pengabdian? | `in-scope` | `formal` | - | terima | `profil-institusi` | `in-scope` |  |
| `training-v1-candidate-007` | Struktur organisasi Polinema? | `hard-negative` | `telegraphic` | `informasi-institusi` | terima | `profil-institusi` | `hard-negative` |  |
| `training-v1-candidate-008` | Polinema itu kampus negeri atau swasta? | `in-scope` | `sehari-hari` | - | terima | `profil-institusi` | `in-scope` |  |
| `training-v1-candidate-081` | Polinema memiliki senat atau badan akademik seperti apa? | `in-scope` | `formal` | - | terima | `profil-institusi` | `in-scope` |  |
| `training-v1-candidate-082` | Polinema termasuk perguruan tinggi vokasi di bawah kementerian apa? | `in-scope` | `formal` | - | terima | `profil-institusi` | `in-scope` |  |

### program-studi

> Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-011` | Sebutkan pilihan jurusan yang ada di Polinema. | `in-scope` | `formal` | - | terima | `program-studi` | `in-scope` |  |
| `training-v1-candidate-012` | Saya ingin belajar bidang komputer, prodi Polinema yang cocok apa? | `in-scope` | `sehari-hari` | - | terima | `program-studi` | `in-scope` |  |
| `training-v1-candidate-013` | Jenjang diploma yang bisa dipilih di Polinema apa saja? | `in-scope` | `formal` | - | terima | `program-studi` | `in-scope` | Teks historis pada lembar review berbeda dari data kandidat; review ulang dicatat 2026-12-15 lewat board. |
| `training-v1-candidate-014` | Program studi apa yang tersedia di PSDKU Polinema? | `hard-negative` | `semi-formal` | `profil-institusi` | rewrite | `program-studi` | `hard-negative` | Pertanyaan menggabungkan lokasi PSDKU dan bidang studi. Ini menjadi dua maksud, bukan hard-negative yang bersih. |
| `training-v1-candidate-015` | Lulusan program studi bisnis Polinema biasanya bekerja di bidang apa? | `in-scope` | `formal` | - | terima | `program-studi` | `in-scope` |  |
| `training-v1-candidate-016` | Ada prodi elektro di Polinema gak? | `in-scope` | `sehari-hari` | - | terima | `program-studi` | `in-scope` |  |
| `training-v1-candidate-017` | Apa perbedaan jurusan yang tersedia di Polinema? | `in-scope` | `telegraphic` | - | rewrite | `program-studi` | `in-scope` | Susunan kalimat tidak natural dan objek perbandingan belum jelas. |
| `training-v1-candidate-018` | Prodi teknologi informasi di Polinema mempelajari bidang apa? | `hard-negative` | `formal` | `akademik` | ubah group | `program-studi` | `hard-negative` | Menggantikan tiga item yang dipindahkan ke in-scope agar setiap label tetap memiliki dua hard-negative. |
| `training-v1-candidate-070` | Apa perbedaan jurusan dan program studi di Polinema? | `in-scope` | `formal` | - | rewrite | `program-studi` | `in-scope` | Hampir duplikat dengan candidate-011 dan tidak memiliki pengalih informasi-institusi yang jelas. |
| `training-v1-candidate-083` | Ada jurusan yang fokus pada teknik sipil di Polinema? | `in-scope` | `sehari-hari` | - | terima | `program-studi` | `in-scope` |  |

### calon-mahasiswa

> Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-021` | Bagaimana tahapan mendaftar sebagai mahasiswa baru Polinema? | `in-scope` | `formal` | - | terima | `calon-mahasiswa` | `in-scope` |  |
| `training-v1-candidate-022` | Jalur penerimaan mahasiswa baru Polinema apa saja? | `in-scope` | `formal` | - | terima | `calon-mahasiswa` | `in-scope` |  |
| `training-v1-candidate-023` | Dokumen apa yang perlu disiapkan untuk pendaftaran? | `in-scope` | `formal` | - | terima | `calon-mahasiswa` | `in-scope` |  |
| `training-v1-candidate-024` | Kapan periode pendaftaran jalur mandiri Polinema dibuka? | `in-scope` | `formal` | - | terima | `calon-mahasiswa` | `in-scope` |  |
| `training-v1-candidate-025` | Biaya daftar Polinema berapa? | `in-scope` | `telegraphic` | - | terima | `calon-mahasiswa` | `in-scope` |  |
| `training-v1-candidate-026` | Apakah calon mahasiswa bisa mengajukan beasiswa? | `in-scope` | `formal` | - | terima | `calon-mahasiswa` | `in-scope` |  |
| `training-v1-candidate-027` | Situs resmi untuk daftar Polinema yang mana? | `hard-negative` | `sehari-hari` | `layanan-kampus` | ubah group | `calon-mahasiswa` | `hard-negative` | Menggantikan tiga item yang dipindahkan ke in-scope agar setiap label tetap memiliki dua hard-negative. |
| `training-v1-candidate-028` | Saya baru lulus SMA, bagaimana cara memilih jalur masuk Polinema? | `in-scope` | `semi-formal` | - | terima | `calon-mahasiswa` | `in-scope` |  |
| `training-v1-candidate-039` | Kapan pendaftaran mahasiswa baru Polinema dimulai? | `hard-negative` | `formal` | `akademik` | terima | `calon-mahasiswa` | `hard-negative` |  |
| `training-v1-candidate-059` | Jalur masuk mana yang memakai hasil UTBK? | `in-scope` | `formal` | - | terima | `calon-mahasiswa` | `in-scope` | Teks diganti setelah review 2026-11-18; review ulang dicatat 2026-12-15 lewat board. Hampir duplikat dengan candidate-021 dan tidak memiliki pengalih kehidupan-kampus yang jelas. |

### akademik

> Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-010` | Sistem akademik di Polinema dipakai untuk mengatur apa saja? | `hard-negative` | `semi-formal` | `layanan-kampus` | terima | `akademik` | `hard-negative` |  |
| `training-v1-candidate-019` | Saya mahasiswa Teknik Mesin, jadwal ujian dilihat di mana? | `in-scope` | `semi-formal` | - | terima | `akademik` | `in-scope` |  |
| `training-v1-candidate-030` | Kapan mahasiswa Polinema mulai mengikuti perkuliahan semester baru? | `in-scope` | `formal` | - | terima | `akademik` | `in-scope` |  |
| `training-v1-candidate-031` | Kalender akademik Polinema memuat informasi apa saja? | `in-scope` | `formal` | - | terima | `akademik` | `in-scope` |  |
| `training-v1-candidate-032` | Pedoman akademik mahasiswa bisa dibaca di mana? | `in-scope` | `formal` | - | terima | `akademik` | `in-scope` |  |
| `training-v1-candidate-033` | Program MBKM di Polinema dijalankan seperti apa? | `in-scope` | `semi-formal` | - | terima | `akademik` | `in-scope` |  |
| `training-v1-candidate-034` | Apakah mahasiswa bisa mengulang ujian tugas akhir kalau tidak lulus? | `in-scope` | `formal` | - | terima | `akademik` | `in-scope` | Teks diganti setelah review 2026-11-18; review ulang dicatat 2026-12-15 lewat board. |
| `training-v1-candidate-035` | Cara isi KRS gimana ya? | `in-scope` | `sehari-hari` | - | change_group | `akademik` | `in-scope` | KRS adalah maksud akademik langsung. Tidak ada pengalih layanan yang cukup kuat untuk group hard-negative. |
| `training-v1-candidate-038` | Apakah kegiatan magang dapat diakui dalam urusan akademik? | `hard-negative` | `formal` | `informasi-institusi` | ubah group | `akademik` | `hard-negative` | Menggantikan tiga item yang dipindahkan ke in-scope agar setiap label tetap memiliki dua hard-negative. |
| `training-v1-candidate-049` | Di mana melihat KHS semester saya? | `in-scope` | `formal` | - | rewrite | `akademik` | `in-scope` | Hampir duplikat dengan candidate-034 karena sama-sama menanyakan akses jadwal kuliah melalui sistem. |

### layanan-kampus

> BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-040` | Bagian mana yang membantu perubahan data mahasiswa? | `hard-negative` | `formal` | `akademik` | terima | `layanan-kampus` | `hard-negative` |  |
| `training-v1-candidate-041` | BAK menangani kebutuhan administrasi mahasiswa yang mana? | `in-scope` | `formal` | - | terima | `layanan-kampus` | `in-scope` |  |
| `training-v1-candidate-042` | Layanan PUSKOM Polinema dapat membantu masalah apa? | `in-scope` | `formal` | - | terima | `layanan-kampus` | `in-scope` |  |
| `training-v1-candidate-043` | Bagaimana cara menghubungi unit resmi Polinema? | `in-scope` | `formal` | - | terima | `layanan-kampus` | `in-scope` |  |
| `training-v1-candidate-044` | Kartu mahasiswa hilang, urus ke mana? | `hard-negative` | `telegraphic` | `kehidupan-kampus` | terima | `layanan-kampus` | `hard-negative` |  |
| `training-v1-candidate-045` | Bagaimana cara memperbarui data pribadi mahasiswa? | `in-scope` | `formal` | - | terima | `layanan-kampus` | `in-scope` |  |
| `training-v1-candidate-046` | Akun sistem kampus saya bermasalah, harus menghubungi siapa? | `in-scope` | `sehari-hari` | - | terima | `layanan-kampus` | `in-scope` |  |
| `training-v1-candidate-047` | Portal layanan resmi mahasiswa Polinema diakses melalui mana? | `in-scope` | `formal` | - | terima | `layanan-kampus` | `in-scope` |  |
| `training-v1-candidate-048` | Bagian BAUK melayani urusan mahasiswa yang seperti apa? | `in-scope` | `semi-formal` | - | terima | `layanan-kampus` | `in-scope` |  |
| `training-v1-candidate-060` | Bagaimana prosedur meminta surat keterangan mahasiswa? | `in-scope` | `sehari-hari` | - | rewrite | `layanan-kampus` | `in-scope` | Bertumpang tindih dengan candidate-040 dan candidate-045 tentang perubahan data mahasiswa. |

### kehidupan-kampus

> Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-029` | Saya mau ikut UKM di Polinema, ada apa saja pilihannya? | `hard-negative` | `sehari-hari` | `calon-mahasiswa` | terima | `kehidupan-kampus` | `hard-negative` | Teks diganti setelah review 2026-11-18; review ulang dicatat 2026-12-15 lewat board. |
| `training-v1-candidate-050` | Apakah Polinema memiliki lapangan olahraga untuk mahasiswa? | `in-scope` | `formal` | - | terima | `kehidupan-kampus` | `in-scope` |  |
| `training-v1-candidate-051` | Fasilitas belajar apa yang tersedia bagi mahasiswa Polinema? | `in-scope` | `formal` | - | terima | `kehidupan-kampus` | `in-scope` |  |
| `training-v1-candidate-052` | UKM apa aja yang bisa diikuti mahasiswa baru? | `in-scope` | `sehari-hari` | - | terima | `kehidupan-kampus` | `in-scope` |  |
| `training-v1-candidate-053` | Bagaimana kegiatan organisasi mahasiswa di Polinema? | `in-scope` | `formal` | - | terima | `kehidupan-kampus` | `in-scope` |  |
| `training-v1-candidate-054` | Apakah Polinema menyediakan layanan kesehatan di kampus? | `hard-negative` | `formal` | `layanan-kampus` | terima | `kehidupan-kampus` | `hard-negative` |  |
| `training-v1-candidate-055` | Tempat olahraga mahasiswa Polinema ada di mana? | `in-scope` | `sehari-hari` | - | terima | `kehidupan-kampus` | `in-scope` |  |
| `training-v1-candidate-056` | Bagaimana informasi keamanan dan bantuan darurat di kampus? | `in-scope` | `formal` | - | terima | `kehidupan-kampus` | `in-scope` |  |
| `training-v1-candidate-057` | Kehidupan mahasiswa di lingkungan Polinema seperti apa? | `in-scope` | `semi-formal` | - | terima | `kehidupan-kampus` | `in-scope` |  |
| `training-v1-candidate-069` | Selain UKM, organisasi mahasiswa apa yang tersedia di Polinema? | `in-scope` | `telegraphic` | - | rewrite | `kehidupan-kampus` | `in-scope` | Terlalu dekat dengan candidate-052 dan candidate-029 yang sama-sama berfokus pada UKM. |

### informasi-institusi

> Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-009` | Apa saja ruang lingkup pengawasan Satuan Pengawasan Intern Polinema? | `hard-negative` | `formal` | `kehidupan-kampus` | terima | `informasi-institusi` | `hard-negative` | Teks diganti setelah review 2026-11-18; review ulang dicatat 2026-12-15 lewat board. |
| `training-v1-candidate-061` | Penelitian terapan apa yang dikembangkan Polinema? | `in-scope` | `formal` | - | terima | `informasi-institusi` | `in-scope` |  |
| `training-v1-candidate-062` | Informasi pengabdian kepada masyarakat Polinema ditemukan di mana? | `in-scope` | `formal` | - | terima | `informasi-institusi` | `in-scope` |  |
| `training-v1-candidate-063` | Apa saja bentuk kerja sama yang ditawarkan Polinema kepada mitra usaha? | `in-scope` | `formal` | - | terima | `informasi-institusi` | `in-scope` | Teks diganti setelah review 2026-11-18; review ulang dicatat 2026-12-15 lewat board. |
| `training-v1-candidate-064` | Publikasi resmi hasil penelitian Polinema dibaca melalui kanal apa? | `in-scope` | `formal` | - | terima | `informasi-institusi` | `in-scope` |  |
| `training-v1-candidate-065` | dana pengabdian masyarakat polinema berasal dari mana | `in-scope` | `telegraphic` | - | terima | `informasi-institusi` | `in-scope` | Teks diganti setelah review 2026-11-18; review ulang dicatat 2026-12-15 lewat board. |
| `training-v1-candidate-066` | Penelitian dosen Polinema dibiayai dari mana? | `hard-negative` | `sehari-hari` | `kehidupan-kampus` | terima | `informasi-institusi` | `hard-negative` | Teks diganti setelah review 2026-11-18; review ulang dicatat 2026-12-15 lewat board. |
| `training-v1-candidate-067` | Apa saja skema PKM Hibah yang tersedia di Polinema? | `in-scope` | `formal` | - | terima | `informasi-institusi` | `in-scope` | Teks diganti setelah review 2026-11-18; review ulang dicatat 2026-12-15 lewat board. |
| `training-v1-candidate-068` | Dokumen resmi kerja sama Polinema tersedia di situs mana? | `in-scope` | `formal` | - | terima | `informasi-institusi` | `in-scope` |  |
| `training-v1-candidate-084` | Kerja sama riset Polinema dengan lembaga lain dibahas di mana? | `in-scope` | `formal` | - | terima | `informasi-institusi` | `in-scope` |  |

### luar-topik

> Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.

| ID | Pertanyaan | Group | Gaya | Mudah tertukar | Keputusan | Label final | Group final | Catatan |
|---|---|---|---|---|---|---|---|---|
| `training-v1-candidate-020` | Apakah jurusan informatika Polinema bisa memperbaiki laptop saya? | `hard-negative` | `sehari-hari` | `program-studi` | terima | `luar-topik` | `hard-negative` |  |
| `training-v1-candidate-071` | Bagaimana resep soto ayam yang sederhana? | `out-of-scope` | `sehari-hari` | - | terima | `luar-topik` | `out-of-scope` |  |
| `training-v1-candidate-072` | Buatkan program Python untuk menghitung rata-rata nilai. | `out-of-scope` | `formal` | - | terima | `luar-topik` | `out-of-scope` |  |
| `training-v1-candidate-073` | Cuaca Malang besok? | `out-of-scope` | `telegraphic` | - | terima | `luar-topik` | `out-of-scope` |  |
| `training-v1-candidate-074` | Film keluarga apa yang bagus untuk akhir pekan? | `out-of-scope` | `sehari-hari` | - | terima | `luar-topik` | `out-of-scope` |  |
| `training-v1-candidate-075` | Laptop saya lambat, cara memperbaikinya bagaimana? | `out-of-scope` | `sehari-hari` | - | terima | `luar-topik` | `out-of-scope` |  |
| `training-v1-candidate-076` | Rute dari Malang ke Surabaya yang nyaman bagaimana? | `out-of-scope` | `semi-formal` | - | terima | `luar-topik` | `out-of-scope` |  |
| `training-v1-candidate-077` | Apa obat yang tepat untuk sakit kepala? | `out-of-scope` | `formal` | - | terima | `luar-topik` | `out-of-scope` |  |
| `training-v1-candidate-078` | Tolong jelaskan cara menghitung luas segitiga. | `out-of-scope` | `formal` | - | terima | `luar-topik` | `out-of-scope` |  |
| `training-v1-candidate-079` | Apakah jurusan akuntansi Polinema bisa menghitung pajak usaha saya? | `hard-negative` | `sehari-hari` | `program-studi` | rewrite | `luar-topik` | `hard-negative` | Hampir duplikat dengan candidate-020 karena memakai pola laptop dan jurusan informatika. |

## Ringkasan keputusan manusia

| Pemeriksaan | Hasil |
|---|---|
| Item sudah dibaca | 71/80 pada teks yang sekarang; 9 perlu review ulang |
| Label sudah diperiksa | 71/80 pada teks yang sekarang; 9 perlu review ulang |
| Group sudah diperiksa | 71/80 pada teks yang sekarang; 9 perlu review ulang |
| Kualitas bahasa sudah diperiksa | 71/80 pada teks yang sekarang; 9 perlu review ulang |
| Duplikasi atau kemiripan bermasalah sudah ditandai | 8 pada rekaman historis |
| Outlier sudah ditandai | 0 |
| Keputusan historis dipindahkan ke JSON | Selesai; 9 baris teks aktual menunggu review ulang |

## Catatan reviewer umum

- **Label yang batasnya masih tumpang tindih:** `profil-institusi` dengan `kehidupan-kampus`, `akademik` dengan `layanan-kampus`.
- **Item yang perlu ditulis ulang:** 8 item, sudah diperbaiki sesuai saran Sol.
- **Item yang perlu dihapus:** tidak ada.
- **Item yang perlu review kedua:** 3 item rebalance group hard-negative.
- **Catatan distribusi atau variasi bahasa:** 56 `in-scope`, 8 `out-of-scope`, 16 `hard-negative`, dua hard-negative per label.

**Catatan umum:** Kandidat belum boleh dipakai training sampai sembilan baris
direkonsiliasi, provenance per item lengkap, dan split dibekukan.
