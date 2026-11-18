# Uji Silang Knowledge, Batch 001

> **Tujuan:** memeriksa apakah setiap item punya jawaban di knowledge yang ada.
>
> **Tanggal:** 2026-11-18
>
> **Snapshot knowledge:** 64 item
>
> **Status:** penilaian agen, menunggu konfirmasi manusia

Uji ini menjawab satu pertanyaan: kalau pengguna mengirim kalimat ini, apakah ada
knowledge yang bisa menjawabnya? Item yang tidak punya jawaban tidak boleh
dilatih sebagai `in-scope`, karena model akan belajar mengarahkan ke ruang kosong.

Untuk `hard-negative`, penilaian memakai label pengalih (`confusable_with`),
bukan label item itu sendiri.

## Ringkasan

| Status | Arti | Jumlah |
|---|---|---:|
| `covered` | Jawaban tersedia di knowledge label terkait | 59 |
| `partial` | Knowledge menyentuh topik, tetapi tidak menjawab pertanyaannya | 13 |
| `gap` | Label benar, knowledge belum memuat topik ini | 0 |
| `by-design` | Luar topik, memang tanpa knowledge | 8 |
| **Total** | | **80** |

## Per label

| Label | covered | partial | gap | by-design |
|---|---:|---:|---:|---:|
| `profil-institusi` | 10 | 0 | 0 | 0 |
| `program-studi` | 9 | 1 | 0 | 0 |
| `calon-mahasiswa` | 6 | 4 | 0 | 0 |
| `akademik` | 6 | 4 | 0 | 0 |
| `layanan-kampus` | 9 | 1 | 0 | 0 |
| `kehidupan-kampus` | 8 | 2 | 0 | 0 |
| `informasi-institusi` | 9 | 1 | 0 | 0 |
| `luar-topik` | 2 | 0 | 0 | 8 |

## covered (59)

| ID | Label | Pertanyaan | Dasar |
|---|---|---|---|
| `training-v1-candidate-001` | `profil-institusi` | Polinema dikenal sebagai perguruan tinggi dengan karakter pendidikan seperti apa? | profil-gambaran-umum dan akademik-sistem-pendidikan memuat karakter pendidikan vokasi. |
| `training-v1-candidate-002` | `profil-institusi` | Kapan Polinema mulai berdiri sebagai perguruan tinggi vokasi? | profil-sejarah memuat tahun berdiri 1982. |
| `training-v1-candidate-003` | `profil-institusi` | Visi Polinema mengarah pada keunggulan di bidang apa? | profil-visi-misi memuat visi keunggulan teknologi terapan. |
| `training-v1-candidate-004` | `profil-institusi` | Bagaimana status akreditasi institusi Polinema? | profil-akreditasi memuat peringkat akreditasi institusi. |
| `training-v1-candidate-005` | `profil-institusi` | Alamat kampus utama Polinema berada di daerah mana? | profil-lokasi dan kontak-alamat memuat alamat kampus. |
| `training-v1-candidate-006` | `profil-institusi` | Apa misi Polinema dalam pendidikan dan pengabdian? | profil-visi-misi memuat misi pendidikan dan pengabdian. |
| `training-v1-candidate-007` | `profil-institusi` | Struktur organisasi Polinema? | profil-pimpinan-struktur memuat empat wakil direktur dan bidangnya, bukan bagan lengkap. |
| `training-v1-candidate-008` | `profil-institusi` | Polinema itu kampus negeri atau swasta? | profil-gambaran-umum dan profil-sejarah menyatakan politeknik negeri. |
| `training-v1-candidate-009` | `informasi-institusi` | Apa saja ruang lingkup pengawasan Satuan Pengawasan Intern Polinema? | satuan pengawasan intern (SPI) memuat ruang lingkup pengawasan non-akademik. |
| `training-v1-candidate-010` | `akademik` | Sistem akademik di Polinema dipakai untuk mengatur apa saja? | akademik-sks dan akademik-sistem-pendidikan memuat aturan akademik. |
| `training-v1-candidate-011` | `program-studi` | Sebutkan pilihan jurusan yang ada di Polinema. | jurusan-daftar memuat enam jurusan. |
| `training-v1-candidate-012` | `program-studi` | Saya ingin belajar bidang komputer, prodi Polinema yang cocok apa? | jurusan-teknologi-informasi dan program-studi-diploma-tiga memuat bidang komputer. |
| `training-v1-candidate-013` | `program-studi` | Jenjang diploma yang bisa dipilih di Polinema apa saja? | program-studi-diploma-tiga dan sarjana-terapan memuat jenjang D-III dan D-IV. |
| `training-v1-candidate-015` | `program-studi` | Lulusan program studi bisnis Polinema biasanya bekerja di bidang apa? | jurusan-administrasi-bisnis memuat prospek kerja lulusan. |
| `training-v1-candidate-016` | `program-studi` | Ada prodi elektro di Polinema gak? | jurusan-teknik-elektro memuat bidang elektro. |
| `training-v1-candidate-017` | `program-studi` | Apa perbedaan jurusan yang tersedia di Polinema? | jurusan-daftar membedakan bidang tiap jurusan. |
| `training-v1-candidate-018` | `program-studi` | Prodi teknologi informasi di Polinema mempelajari bidang apa? | jurusan-teknologi-informasi memuat bidang informatika dan sistem informasi. |
| `training-v1-candidate-020` | `luar-topik` | Apakah jurusan informatika Polinema bisa memperbaiki laptop saya? | jurusan-teknologi-informasi membatasi cakupan pada bidang studi, bukan servis perangkat. |
| `training-v1-candidate-021` | `calon-mahasiswa` | Bagaimana tahapan mendaftar sebagai mahasiswa baru Polinema? | pendaftaran-tautan-resmi dan pendaftaran-jalur memuat tahapan dan jalur. |
| `training-v1-candidate-022` | `calon-mahasiswa` | Jalur penerimaan mahasiswa baru Polinema apa saja? | pendaftaran-jalur memuat SNBP, SNBT, dan Mandiri. |
| `training-v1-candidate-023` | `calon-mahasiswa` | Dokumen apa yang perlu disiapkan untuk pendaftaran? | pendaftaran-syarat memuat daftar dokumen. |
| `training-v1-candidate-026` | `calon-mahasiswa` | Apakah calon mahasiswa bisa mengajukan beasiswa? | pendaftaran-beasiswa memuat jenis dan sumber beasiswa. |
| `training-v1-candidate-027` | `calon-mahasiswa` | Situs resmi untuk daftar Polinema yang mana? | pendaftaran-tautan-resmi memuat spmb.polinema.ac.id dan laman SNPMB. |
| `training-v1-candidate-028` | `calon-mahasiswa` | Saya baru lulus SMA, bagaimana cara memilih jalur masuk Polinema? | pendaftaran-jalur menjelaskan perbedaan jalur masuk. |
| `training-v1-candidate-029` | `kehidupan-kampus` | Saya mau ikut UKM di Polinema, ada apa saja pilihannya? | unit-kegiatan-mahasiswa memuat daftar UKM yang tersedia. |
| `training-v1-candidate-030` | `akademik` | Kapan mahasiswa Polinema mulai mengikuti perkuliahan semester baru? | akademik-kalender-2026-2027 memuat tanggal perkuliahan semester ganjil dan genap. |
| `training-v1-candidate-031` | `akademik` | Kalender akademik Polinema memuat informasi apa saja? | akademik-kalender-2026-2027 memuat daftar kegiatan dalam kalender akademik. |
| `training-v1-candidate-032` | `akademik` | Pedoman akademik mahasiswa bisa dibaca di mana? | akademik-pedoman memuat lokasi unduhan pedoman akademik. |
| `training-v1-candidate-035` | `akademik` | Cara isi KRS gimana ya? | akademik-krs memuat cara pengisian KRS dan persetujuan DPA. |
| `training-v1-candidate-040` | `layanan-kampus` | Bagian mana yang membantu perubahan data mahasiswa? | layanan-bak-akademik memuat Perubahan Data Mahasiswa melalui Siakad. |
| `training-v1-candidate-041` | `layanan-kampus` | BAK menangani kebutuhan administrasi mahasiswa yang mana? | layanan-bak-akademik memuat cakupan layanan akademik dan kemahasiswaan. |
| `training-v1-candidate-042` | `layanan-kampus` | Layanan PUSKOM Polinema dapat membantu masalah apa? | layanan-puskom memuat fungsi layanan TI. |
| `training-v1-candidate-043` | `layanan-kampus` | Bagaimana cara menghubungi unit resmi Polinema? | kontak dan layanan-bak-kontak memuat kanal kontak resmi. |
| `training-v1-candidate-045` | `layanan-kampus` | Bagaimana cara memperbarui data pribadi mahasiswa? | layanan-bak-akademik memuat Perubahan Data Mahasiswa. |
| `training-v1-candidate-046` | `layanan-kampus` | Akun sistem kampus saya bermasalah, harus menghubungi siapa? | layanan-puskom memuat dukungan teknis sistem informasi. |
| `training-v1-candidate-047` | `layanan-kampus` | Portal layanan resmi mahasiswa Polinema diakses melalui mana? | layanan-bak-akademik dan layanan-bak-bantuan memuat portal resmi. |
| `training-v1-candidate-048` | `layanan-kampus` | Bagian BAUK melayani urusan mahasiswa yang seperti apa? | layanan-bauk memuat cakupan layanan BAUK. |
| `training-v1-candidate-049` | `akademik` | Di mana melihat KHS semester saya? | layanan-bak-akademik memuat penerbitan KHS melalui Siakad. |
| `training-v1-candidate-050` | `kehidupan-kampus` | Apakah Polinema memiliki lapangan olahraga untuk mahasiswa? | kehidupan-fasilitas-olahraga memuat lapangan olahraga. |
| `training-v1-candidate-051` | `kehidupan-kampus` | Fasilitas belajar apa yang tersedia bagi mahasiswa Polinema? | kehidupan-fasilitas memuat fasilitas pembelajaran. |
| `training-v1-candidate-052` | `kehidupan-kampus` | UKM apa aja yang bisa diikuti mahasiswa baru? | kehidupan-ukm memuat daftar UKM. |
| `training-v1-candidate-053` | `kehidupan-kampus` | Bagaimana kegiatan organisasi mahasiswa di Polinema? | kehidupan-organisasi-mahasiswa memuat kegiatan organisasi. |
| `training-v1-candidate-054` | `kehidupan-kampus` | Apakah Polinema menyediakan layanan kesehatan di kampus? | kehidupan-kesehatan memuat Poliklinik. |
| `training-v1-candidate-055` | `kehidupan-kampus` | Tempat olahraga mahasiswa Polinema ada di mana? | kehidupan-fasilitas-olahraga memuat letak fasilitas olahraga. |
| `training-v1-candidate-060` | `layanan-kampus` | Bagaimana prosedur meminta surat keterangan mahasiswa? | layanan-bak-akademik memuat Surat Keterangan Kuliah. |
| `training-v1-candidate-062` | `informasi-institusi` | Informasi pengabdian kepada masyarakat Polinema ditemukan di mana? | institusi-pengabdian-masyarakat memuat informasi PKM. |
| `training-v1-candidate-063` | `informasi-institusi` | Apa saja bentuk kerja sama yang ditawarkan Polinema kepada mitra usaha? | institusi-kerjasama memuat bentuk kerja sama dengan pihak dalam dan luar negeri. |
| `training-v1-candidate-064` | `informasi-institusi` | Publikasi resmi hasil penelitian Polinema dibaca melalui kanal apa? | institusi-publikasi memuat Jurnal ELTEK dan SENTIA. |
| `training-v1-candidate-065` | `informasi-institusi` | dana pengabdian masyarakat polinema berasal dari mana | institusi-pengabdian-masyarakat memuat PKM DIPA dan PKM hibah dari pihak luar. |
| `training-v1-candidate-066` | `informasi-institusi` | Penelitian dosen Polinema dibiayai dari mana? | institusi-penelitian memuat penelitian swadana DIPA dan penelitian hibah. |
| `training-v1-candidate-067` | `informasi-institusi` | Apa saja skema PKM Hibah yang tersedia di Polinema? | institusi-pengabdian-masyarakat memuat tujuh skema PKM hibah. |
| `training-v1-candidate-068` | `informasi-institusi` | Dokumen resmi kerja sama Polinema tersedia di situs mana? | layanan-kerjasama memuat tautan pedoman kerja sama sebagai unduhan. |
| `training-v1-candidate-069` | `kehidupan-kampus` | Selain UKM, organisasi mahasiswa apa yang tersedia di Polinema? | kehidupan-organisasi-mahasiswa memuat DPM, BEM, dan HMJ. |
| `training-v1-candidate-070` | `program-studi` | Apa perbedaan jurusan dan program studi di Polinema? | jurusan-daftar dan program-studi-diploma-tiga membedakan jurusan dan program studi. |
| `training-v1-candidate-079` | `luar-topik` | Apakah jurusan akuntansi Polinema bisa menghitung pajak usaha saya? | jurusan-akuntansi membatasi cakupan pada bidang akuntansi dan keuangan. |
| `training-v1-candidate-081` | `profil-institusi` | Polinema memiliki senat atau badan akademik seperti apa? | profil-pimpinan memuat senat dan fungsinya. |
| `training-v1-candidate-082` | `profil-institusi` | Polinema termasuk perguruan tinggi vokasi di bawah kementerian apa? | profil-kementerian-pembina memuat kementerian pada kop Kalender Akademik 2026/2027. |
| `training-v1-candidate-083` | `program-studi` | Ada jurusan yang fokus pada teknik sipil di Polinema? | jurusan-teknik-sipil memuat bidang teknik sipil. |
| `training-v1-candidate-084` | `informasi-institusi` | Kerja sama riset Polinema dengan lembaga lain dibahas di mana? | institusi-kerjasama dan institusi-kui memuat kerja sama riset. |

## partial (13)

| ID | Label | Pertanyaan | Kendala |
|---|---|---|---|
| `training-v1-candidate-014` | `program-studi` | Program studi apa yang tersedia di PSDKU Polinema? | program-studi-diploma-tiga menyebut PSDKU Kediri, Lumajang, Pamekasan, tanpa daftar prodi per lokasi. |
| `training-v1-candidate-019` | `akademik` | Saya mahasiswa Teknik Mesin, jadwal ujian dilihat di mana? | akademik-penilaian menyebut jadwal ujian diatur prodi, bukan tempat melihat jadwal. |
| `training-v1-candidate-024` | `calon-mahasiswa` | Kapan periode pendaftaran jalur mandiri Polinema dibuka? | pendaftaran-jadwal menyatakan tidak memuat tanggal spesifik. |
| `training-v1-candidate-025` | `calon-mahasiswa` | Biaya daftar Polinema berapa? | pendaftaran-biaya memuat kebijakan, bukan nominal. |
| `training-v1-candidate-033` | `akademik` | Program MBKM di Polinema dijalankan seperti apa? | akademik-pedoman hanya memuat tautan unduhan MBKM, bukan pelaksanaannya. |
| `training-v1-candidate-034` | `akademik` | Jadwal kuliah semester ini diakses melalui sistem apa? | layanan-bak-akademik menyebut Siakad, bukan kanal jadwal kuliah. |
| `training-v1-candidate-038` | `akademik` | Apakah kegiatan magang dapat diakui dalam urusan akademik? | akademik-pedoman memuat tautan MBKM, tetapi pengakuan magang tidak dirinci. |
| `training-v1-candidate-039` | `calon-mahasiswa` | Kapan pendaftaran mahasiswa baru Polinema dimulai? | pendaftaran-jadwal menyatakan tidak memuat tanggal spesifik. |
| `training-v1-candidate-044` | `layanan-kampus` | Kartu mahasiswa hilang, urus ke mana? | layanan-bak-akademik memuat KTM digital, bukan prosedur kartu hilang. |
| `training-v1-candidate-056` | `kehidupan-kampus` | Bagaimana informasi keamanan dan bantuan darurat di kampus? | kehidupan-keamanan memuat Stapam 24 jam, tanpa nomor darurat. |
| `training-v1-candidate-057` | `kehidupan-kampus` | Kehidupan mahasiswa di lingkungan Polinema seperti apa? | Fasilitas, kesehatan, dan keamanan tercakup, tetapi narasi kehidupan mahasiswa tidak utuh. |
| `training-v1-candidate-059` | `calon-mahasiswa` | Lulusan SMK bisa memilih jalur masuk Polinema yang mana? | pendaftaran-jalur memuat jalur masuk, tanpa ketentuan khusus lulusan SMK. |
| `training-v1-candidate-061` | `informasi-institusi` | Penelitian terapan apa yang dikembangkan Polinema? | institusi-penelitian memuat strategi penelitian, tanpa daftar penelitian terapan. |

## by-design (8)

| ID | Label | Pertanyaan | Dasar |
|---|---|---|---|
| `training-v1-candidate-071` | `luar-topik` | Bagaimana resep soto ayam yang sederhana? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-072` | `luar-topik` | Buatkan program Python untuk menghitung rata-rata nilai. | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-073` | `luar-topik` | Cuaca Malang besok? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-074` | `luar-topik` | Film keluarga apa yang bagus untuk akhir pekan? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-075` | `luar-topik` | Laptop saya lambat, cara memperbaikinya bagaimana? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-076` | `luar-topik` | Rute dari Malang ke Surabaya yang nyaman bagaimana? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-077` | `luar-topik` | Apa obat yang tepat untuk sakit kepala? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-078` | `luar-topik` | Tolong jelaskan cara menghitung luas segitiga. | Luar topik, tidak perlu knowledge. |

## Tindakan yang disarankan

- Item `gap` dan `partial` tidak dipakai training sampai knowledge-nya ada.
- Menambah knowledge lebih murah daripada mengubah label item.
- Item yang knowledge-nya tidak mungkin ada sebaiknya dipindah ke `out-of-scope`.
- Uji ini saringan makna oleh agen, bukan keputusan final. Manusia tetap mengesahkan.
