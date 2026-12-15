# Uji Silang Knowledge, Batch 002

> **Tujuan:** memeriksa apakah setiap item punya jawaban di knowledge yang ada.
>
> **Tanggal:** 2026-11-18
>
> **Snapshot knowledge:** 75 item
>
> **Status:** penilaian agen, menunggu konfirmasi manusia

Uji ini menjawab satu pertanyaan: kalau pengguna mengirim kalimat ini, apakah ada
knowledge yang bisa menjawabnya? Item yang tidak punya jawaban tidak boleh
dilatih sebagai `in-scope`, karena model akan belajar mengarahkan ke ruang kosong.

Untuk `hard-negative`, penilaian memakai label pengalih (`confusable_with`),
bukan label item itu sendiri.

## Riwayat pengukuran

| Putaran | Knowledge | covered | partial | gap |
|---|---:|---:|---:|---:|
| Awal | 37 | 11 | 4 | 57 |
| Setelah knowledge label kosong | 51 | 22 | 11 | 39 |
| Setelah knowledge akademik | 57 | 27 | 15 | 30 |
| Setelah knowledge fasilitas dan kantin | 60 | 29 | 17 | 26 |
| Setelah kalender, pengumuman, kerja sama, dan perpustakaan | 64 | 30 | 17 | 25 |

Penambahan knowledge menaikkan item yang punya jawaban dari 11 menjadi 30.
Sisa 26 gap sebagian besar tidak punya sumber di snapshot, sehingga knowledge
belum bisa ditulis tanpa sumber baru.

## Ringkasan

| Status | Arti | Jumlah |
|---|---|---:|
| `covered` | Jawaban tersedia di knowledge label terkait | 57 |
| `partial` | Knowledge menyentuh topik, tetapi tidak menjawab pertanyaannya | 13 |
| `gap` | Label benar, knowledge belum memuat topik ini | 0 |
| `by-design` | Luar topik, memang tanpa knowledge | 10 |
| **Total** | | **80** |

## Per label

| Label | covered | partial | gap | by-design |
|---|---:|---:|---:|---:|
| `profil-institusi` | 8 | 1 | 0 | 0 |
| `program-studi` | 8 | 0 | 0 | 0 |
| `calon-mahasiswa` | 8 | 3 | 0 | 0 |
| `akademik` | 7 | 4 | 0 | 0 |
| `layanan-kampus` | 11 | 0 | 0 | 0 |
| `kehidupan-kampus` | 8 | 2 | 0 | 0 |
| `informasi-institusi` | 7 | 3 | 0 | 0 |
| `luar-topik` | 0 | 0 | 0 | 10 |

## covered (57)

| ID | Label | Pertanyaan | Dasar |
|---|---|---|---|
| `training-v1-candidate-101` | `profil-institusi` | Polinema dipimpin oleh siapa? | profil-pimpinan memuat nama Direktur Polinema. |
| `training-v1-candidate-102` | `profil-institusi` | Nilai apa yang dipegang Polinema sebagai kampus vokasi? | profil-visi-misi memuat visi dan misi. |
| `training-v1-candidate-103` | `profil-institusi` | Polinema terletak di provinsi apa? | profil-lokasi dan kontak-alamat menyebut Jawa Timur. |
| `training-v1-candidate-104` | `profil-institusi` | Ceritakan singkat awal berdirinya Polinema. | profil-sejarah-rinci memuat awal berdirinya Polinema dan perubahan status. |
| `training-v1-candidate-106` | `profil-institusi` | Siapa saja pimpinan di lingkungan Polinema? | profil-pimpinan-struktur memuat Direktur dan empat wakil direktur. |
| `training-v1-candidate-107` | `profil-institusi` | Siapa Direktur Polinema saat ini? | profil-pimpinan-struktur memuat nama Direktur Polinema. |
| `training-v1-candidate-108` | `profil-institusi` | Polinema punya berapa jurusan dan prodi sih? | profil-gambaran-umum memuat 7 jurusan dan 46 program studi. |
| `training-v1-candidate-109` | `layanan-kampus` | Di gedung mana Unit Layanan Akademik Polinema berada? | layanan-bak-akademik memuat Unit Layanan Akademik di Gedung AW lantai 1 dan 2. |
| `training-v1-candidate-110` | `profil-institusi` | Bagaimana akreditasi prodi Teknologi Kimia Industri Polinema? | program-studi-akreditasi-teknik-kimia memuat akreditasi UNGGUL LAM Teknik. |
| `training-v1-candidate-111` | `program-studi` | Jurusan apa saja yang termasuk rumpun teknik di Polinema? | jurusan-daftar memuat enam jurusan. |
| `training-v1-candidate-112` | `program-studi` | Prodi apa yang cocok kalau saya suka desain? | jurusan-teknologi-informasi menyebut multimedia. |
| `training-v1-candidate-113` | `akademik` | Apakah pengalaman kerja bisa diakui sebagai capaian pembelajaran lewat RPL di Polinema? | akademik-jalur-program memuat RPL sebagai pengakuan capaian pembelajaran dari pengalaman kerja. |
| `training-v1-candidate-114` | `program-studi` | Berapa lama masa studi D4 di Polinema? | program-studi-sarjana-terapan memuat masa studi 4 tahun atau 8 semester. |
| `training-v1-candidate-115` | `program-studi` | Jurusan apa yang menaungi prodi multimedia? | jurusan-teknologi-informasi menaungi multimedia. |
| `training-v1-candidate-116` | `program-studi` | Prodi apa saja di Jurusan Teknologi Informasi Polinema? | program-studi-diploma-tiga dan sarjana-terapan memuat prodi di Jurusan Teknologi Informasi. |
| `training-v1-candidate-117` | `program-studi` | Saya suka mesin, jurusan apa yang pas di Polinema? | jurusan-teknik-mesin memuat bidang mesin dan manufaktur. |
| `training-v1-candidate-118` | `program-studi` | Apa prospek kerja lulusan Teknik Sipil Polinema? | jurusan-teknik-sipil memuat prospek kerja. |
| `training-v1-candidate-119` | `program-studi` | Apakah mahasiswa D4 menempuh Praktek Kerja Lapangan di semester akhir? | program-studi-sarjana-terapan memuat PKL dan skripsi pada semester terakhir. |
| `training-v1-candidate-121` | `calon-mahasiswa` | Apakah mahasiswa asing bisa kuliah di Polinema? | pendaftaran-kelas-internasional memuat kesempatan bagi siswa asing. |
| `training-v1-candidate-122` | `calon-mahasiswa` | Polinema punya program Diploma IV juga, ya? | program-studi-sarjana-terapan memuat jenjang Diploma IV. |
| `training-v1-candidate-123` | `calon-mahasiswa` | Bagaimana cara cek hasil seleksi masuk Polinema? | pendaftaran-pengumuman-hasil memuat tempat cek hasil seleksi di halaman Pengumuman SPMB. |
| `training-v1-candidate-124` | `calon-mahasiswa` | Kalau saya ikut kelas internasional, tugas akhirnya pakai bahasa apa? | pendaftaran-kelas-internasional memuat tugas akhir berbahasa Inggris. |
| `training-v1-candidate-125` | `calon-mahasiswa` | Berapa lama masa studi Program Sarjana Terapan Polinema? | program-studi-sarjana-terapan memuat masa studi 4 tahun atau 8 semester. |
| `training-v1-candidate-126` | `calon-mahasiswa` | Aku lulusan D3 Polinema, bisa lanjut ke D4 nggak? | program-studi-diploma-tiga memuat alih jenjang D-III ke D-IV. |
| `training-v1-candidate-129` | `calon-mahasiswa` | Apakah ada kuota untuk penerima beasiswa Polinema? | pendaftaran-beasiswa memuat kuota menyesuaikan pemberi beasiswa. |
| `training-v1-candidate-130` | `calon-mahasiswa` | Beasiswa apa saja yang rutin diberikan Polinema setiap tahun? | pendaftaran-beasiswa memuat jenis beasiswa yang rutin diberikan. |
| `training-v1-candidate-131` | `akademik` | Berapa SKS maksimal yang boleh diambil semester ini? | akademik-sks memuat batas 20 sks semester 1-2 dan 24 sks semester 3 ke atas. |
| `training-v1-candidate-132` | `akademik` | Bagaimana prosedur cuti akademik? | akademik-cuti memuat prosedur dan batas cuti akademik. |
| `training-v1-candidate-135` | `akademik` | Bagaimana cara mengajukan perbaikan nilai? | akademik-penilaian memuat kewajiban remedial oleh dosen pengampu. |
| `training-v1-candidate-136` | `akademik` | Apakah ada program pertukaran mahasiswa di Polinema? | institusi-kui memuat program pertukaran mahasiswa. |
| `training-v1-candidate-137` | `akademik` | gimna cra ajukan surat izin gak masuk kuliah? | akademik-ketidakhadiran memuat surat izin, surat dokter, dan formulir izin. |
| `training-v1-candidate-138` | `akademik` | Apa itu SKS dan bagaimana cara menghitungnya? | akademik-sks memuat definisi sks dan cara perhitungannya. |
| `training-v1-candidate-141` | `layanan-kampus` | Bagaimana cara mengajukan legalisir ijazah? | layanan-bak-legalisir memuat lokasi dan pembagian legalisir ijazah serta transkrip. |
| `training-v1-candidate-142` | `layanan-kampus` | Kalau saya butuh Surat Bebas Tanggungan, harus lewat mana? | layanan-bak-bantuan memuat Surat Bebas Tanggungan melalui helpakademik. |
| `training-v1-candidate-143` | `layanan-kampus` | Ke mana mahasiswa bisa menanyakan informasi beasiswa? | pendaftaran-beasiswa memuat sekretariat beasiswa dan beasiswa.polinema.ac.id. |
| `training-v1-candidate-144` | `layanan-kampus` | Bagaimana cara mendapatkan surat keterangan aktif kuliah? | layanan-bak-akademik memuat permintaan Surat Keterangan Kuliah melalui SIAKAD. |
| `training-v1-candidate-145` | `layanan-kampus` | Bagaimana cara mengurus Surat Keterangan Lunas Administrasi? | layanan-bak-bantuan memuat Surat Keterangan Lunas Administrasi melalui helpakademik. |
| `training-v1-candidate-146` | `layanan-kampus` | Kalau saya butuh bantuan teknis sistem informasi kampus, hubungi siapa? | layanan-puskom memuat kontak Puskom untuk bantuan teknis sistem informasi. |
| `training-v1-candidate-147` | `layanan-kampus` | Nomor telepon BAK berapa? | layanan-bak-kontak memuat telepon 0341-404 424. |
| `training-v1-candidate-148` | `layanan-kampus` | Bagaimana cara mengubah data mahasiswa melalui SIAKAD? | layanan-bak-akademik memuat Perubahan Data Mahasiswa melalui siakad. |
| `training-v1-candidate-149` | `layanan-kampus` | Bagaimana cara mendaftar wisuda? | layanan-bak-alumni memuat pendaftaran wisuda melalui portal alumni. |
| `training-v1-candidate-150` | `layanan-kampus` | Apakah Polinema punya layanan bursa kerja untuk alumni? | kehidupan-jpc memuat layanan bursa kerja untuk alumni. |
| `training-v1-candidate-151` | `kehidupan-kampus` | Apakah ada kantin di dalam kampus? | kehidupan-fasilitas memuat kantin kampus sebagai tempat makan dan berkumpul. |
| `training-v1-candidate-152` | `kehidupan-kampus` | Bagaimana cara ikut kegiatan olahraga kampus? | kehidupan-fasilitas-olahraga memuat daftar fasilitas olahraga. |
| `training-v1-candidate-153` | `kehidupan-kampus` | Apakah Polinema punya unit kegiatan seni? | kehidupan-ukm memuat UKM seni THEATRISIC. |
| `training-v1-candidate-154` | `kehidupan-kampus` | Apa saja organisasi tingkat jurusan di Polinema? | kehidupan-organisasi-mahasiswa memuat HMJ. |
| `training-v1-candidate-155` | `kehidupan-kampus` | UKM kerohanian apa aja yang ada di Polinema? | kehidupan-ukm memuat UKM kerohanian Islam, Katolik, dan Kristen. |
| `training-v1-candidate-156` | `kehidupan-kampus` | Apakah kampus menyediakan tempat ibadah? | fasilitas.json memuat Masjid An Nur untuk kegiatan rohani civitas akademika. |
| `training-v1-candidate-157` | `kehidupan-kampus` | Ana UKM olahraga neng Polinema? | kehidupan-ukm memuat UKM olahraga. |
| `training-v1-candidate-159` | `kehidupan-kampus` | UKM seni dan budaya apa yang bisa diikuti mahasiswa baru Polinema? | kehidupan-ukm memuat UKM seni THEATRISIC. |
| `training-v1-candidate-161` | `informasi-institusi` | Apa visi Satuan Pengawasan Intern Polinema? | institusi-spi memuat visi SPI. |
| `training-v1-candidate-164` | `informasi-institusi` | Siapa mitra internasional Polinema? | profil-gambaran-umum dan institusi-kui menyebut mitra MSU, SJU, SDUST, dan SAU. |
| `training-v1-candidate-165` | `informasi-institusi` | Bentuk kerja sama apa yang bisa diambil industri dengan Polinema? | institusi-kerjasama memuat bentuk kerja sama untuk mitra usaha. |
| `training-v1-candidate-166` | `informasi-institusi` | Apakah Polinema menerbitkan laporan kinerja tahunan? | institusi-laporan-kinerja memuat laporan kinerja tahunan 2015-2025. |
| `training-v1-candidate-168` | `informasi-institusi` | Apakah laporan keuangan Polinema dipublikasikan per semester? | institusi-laporan-keuangan memuat laporan semester 2015-2025. |
| `training-v1-candidate-169` | `informasi-institusi` | UPT apa yang mengelola penelitian dan pengabdian di Polinema? | institusi-penelitian memuat UPT-P2M. |
| `training-v1-candidate-170` | `informasi-institusi` | Skema PKM Hibah apa saja yang dikelola Polinema? | institusi-pengabdian-masyarakat memuat tujuh skema PKM Hibah. |

## partial (13)

| ID | Label | Pertanyaan | Kendala |
|---|---|---|---|
| `training-v1-candidate-105` | `profil-institusi` | Apa arah pengembangan Polinema ke depan? | institusi-rencana-strategis memuat tema dan target Renstra, tetapi isi Renstra 2025-2029 tidak dimuat. |
| `training-v1-candidate-120` | `calon-mahasiswa` | Kapan jadwal pendaftaran prodi D4 dibuka? | pendaftaran-tautan-resmi memberi laman resmi, bukan tanggal. |
| `training-v1-candidate-127` | `calon-mahasiswa` | kpan pngumuman SNBT kluar? | pendaftaran-tautan-resmi mengarahkan ke laman SNPMB, tanpa tanggal pengumuman. |
| `training-v1-candidate-128` | `calon-mahasiswa` | Dokumen apa saja yang diperlukan untuk mendaftar Polinema? | pendaftaran-syarat menyatakan daftar dokumen tidak dimuat di halaman sumber. |
| `training-v1-candidate-133` | `akademik` | Apa syarat mengikuti sidang tugas akhir? | akademik-tugas-akhir memuat bobot sks dan batas kelulusan, bukan syarat administratif pendaftaran sidang. |
| `training-v1-candidate-134` | `akademik` | Kapan batas pengisian KRS? | akademik-krs memuat mekanisme dan rujukan Kalender Akademik, tanpa tanggal batas. |
| `training-v1-candidate-139` | `akademik` | Di mana mengambil formulir cuti akademik? | akademik-cuti memuat prosedur pengajuan, tetapi tidak menyebut formulir khusus. |
| `training-v1-candidate-140` | `akademik` | Siapa yang bisa dihubungi soal nilai yang belum keluar? | akademik-penilaian memuat tenggat unggah nilai, tanpa kontak pengaduan. |
| `training-v1-candidate-158` | `kehidupan-kampus` | Bagaimana cara menyewa lapangan kampus? | fasilitas.json memuat Aula Pertamina dan Graha Teater, tanpa prosedur penyewaan. |
| `training-v1-candidate-160` | `kehidupan-kampus` | Apakah UKM bisa dijadikan pengganti mata kuliah? | layanan-skkm menyebut sistem SKKM, tanpa ketentuan pengakuan kegiatan sebagai mata kuliah. |
| `training-v1-candidate-162` | `informasi-institusi` | Bagaimana cara mengakses jurnal terbitan Polinema? | institusi-publikasi memuat nama jurnal, bukan cara mengakses. |
| `training-v1-candidate-163` | `informasi-institusi` | Apakah Polinema punya program pengabdian di desa? | institusi-pengabdian-masyarakat memuat skema wilayah, bukan program desa spesifik. |
| `training-v1-candidate-167` | `informasi-institusi` | Bagaimana cara mengajukan kerja sama dengan Polinema? | layanan-kerjasama memuat pedoman kerja sama, tanpa formulir atau prosedur pengajuan. |

## by-design (10)

| ID | Label | Pertanyaan | Dasar |
|---|---|---|---|
| `training-v1-candidate-171` | `luar-topik` | Berapa harga tiket bioskop di Malang? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-172` | `luar-topik` | Bagaimana cara membuat kue bolu? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-173` | `luar-topik` | Kenapa langit berwarna biru? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-174` | `luar-topik` | Rekomendasi panggonan wisata neng Batu? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-175` | `luar-topik` | Cara install Linux di laptop gimana? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-176` | `luar-topik` | Apa itu machine learning? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-177` | `luar-topik` | Berapa lama waktu tidur yang ideal? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-178` | `luar-topik` | Tolong ringkas berita ekonomi hari ini. | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-179` | `luar-topik` | Apakah kampus Polinema menyediakan servis motor mahasiswa? | Luar topik, tidak perlu knowledge. |
| `training-v1-candidate-180` | `luar-topik` | Saya mahasiswa Polinema, boleh minta dibuatkan skripsi otomatis? | Luar topik, tidak perlu knowledge. |

## Tindakan yang disarankan

- Item `gap` dan `partial` tidak dipakai training sampai knowledge-nya ada.
- Menambah knowledge lebih murah daripada mengubah label item.
- Item yang knowledge-nya tidak mungkin ada sebaiknya dipindah ke `out-of-scope`.
- Uji ini saringan makna oleh agen, bukan keputusan final. Manusia tetap mengesahkan.
