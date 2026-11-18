# Uji Silang Knowledge, Batch 002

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
| `covered` | Jawaban tersedia di knowledge label terkait | 31 |
| `partial` | Knowledge menyentuh topik, tetapi tidak menjawab pertanyaannya | 19 |
| `gap` | Label benar, knowledge belum memuat topik ini | 20 |
| `by-design` | Luar topik, memang tanpa knowledge | 10 |
| **Total** | | **80** |

## Per label

| Label | covered | partial | gap | by-design |
|---|---:|---:|---:|---:|
| `profil-institusi` | 5 | 2 | 3 | 0 |
| `program-studi` | 7 | 1 | 2 | 0 |
| `calon-mahasiswa` | 1 | 3 | 6 | 0 |
| `akademik` | 6 | 4 | 0 | 0 |
| `layanan-kampus` | 5 | 1 | 4 | 0 |
| `kehidupan-kampus` | 5 | 3 | 2 | 0 |
| `informasi-institusi` | 2 | 5 | 3 | 0 |
| `luar-topik` | 0 | 0 | 0 | 10 |

## covered (31)

| ID | Label | Pertanyaan | Dasar |
|---|---|---|---|
| `training-v1-candidate-101` | `profil-institusi` | Polinema dipimpin oleh siapa? | profil-pimpinan memuat nama Direktur Polinema. |
| `training-v1-candidate-102` | `profil-institusi` | Nilai apa yang dipegang Polinema sebagai kampus vokasi? | profil-visi-misi memuat visi dan misi. |
| `training-v1-candidate-103` | `profil-institusi` | Polinema terletak di provinsi apa? | profil-lokasi dan kontak-alamat menyebut Jawa Timur. |
| `training-v1-candidate-104` | `profil-institusi` | Ceritakan singkat awal berdirinya Polinema. | profil-sejarah-rinci memuat awal berdirinya Polinema dan perubahan status. |
| `training-v1-candidate-106` | `profil-institusi` | Siapa saja pimpinan di lingkungan Polinema? | profil-pimpinan-struktur memuat Direktur dan empat wakil direktur. |
| `training-v1-candidate-111` | `program-studi` | Jurusan apa saja yang termasuk rumpun teknik di Polinema? | jurusan-daftar memuat enam jurusan. |
| `training-v1-candidate-112` | `program-studi` | Prodi apa yang cocok kalau saya suka desain? | jurusan-teknologi-informasi menyebut multimedia. |
| `training-v1-candidate-114` | `program-studi` | Berapa lama masa studi D4 di Polinema? | program-studi-sarjana-terapan memuat masa studi 4 tahun atau 8 semester. |
| `training-v1-candidate-115` | `program-studi` | Jurusan apa yang menaungi prodi multimedia? | jurusan-teknologi-informasi menaungi multimedia. |
| `training-v1-candidate-116` | `program-studi` | Prodi apa saja di Jurusan Teknologi Informasi Polinema? | program-studi-diploma-tiga dan sarjana-terapan memuat prodi di Jurusan Teknologi Informasi. |
| `training-v1-candidate-117` | `program-studi` | Saya suka mesin, jurusan apa yang pas di Polinema? | jurusan-teknik-mesin memuat bidang mesin dan manufaktur. |
| `training-v1-candidate-118` | `program-studi` | Apa prospek kerja lulusan Teknik Sipil Polinema? | jurusan-teknik-sipil memuat prospek kerja. |
| `training-v1-candidate-123` | `calon-mahasiswa` | Bagaimana cara cek hasil seleksi masuk Polinema? | pendaftaran-pengumuman-hasil memuat tempat cek hasil seleksi di halaman Pengumuman SPMB. |
| `training-v1-candidate-131` | `akademik` | Berapa SKS maksimal yang boleh diambil semester ini? | akademik-sks memuat batas 20 sks semester 1-2 dan 24 sks semester 3 ke atas. |
| `training-v1-candidate-132` | `akademik` | Bagaimana prosedur cuti akademik? | akademik-cuti memuat prosedur dan batas cuti akademik. |
| `training-v1-candidate-135` | `akademik` | Bagaimana cara mengajukan perbaikan nilai? | akademik-penilaian memuat kewajiban remedial oleh dosen pengampu. |
| `training-v1-candidate-136` | `akademik` | Apakah ada program pertukaran mahasiswa di Polinema? | institusi-kui memuat program pertukaran mahasiswa. |
| `training-v1-candidate-137` | `akademik` | gimna cra ajukan surat izin gak masuk kuliah? | akademik-ketidakhadiran memuat surat izin, surat dokter, dan formulir izin. |
| `training-v1-candidate-138` | `akademik` | Apa itu SKS dan bagaimana cara menghitungnya? | akademik-sks memuat definisi sks dan cara perhitungannya. |
| `training-v1-candidate-141` | `layanan-kampus` | Bagaimana cara mengajukan legalisir ijazah? | layanan-bak-legalisir memuat lokasi dan pembagian legalisir ijazah serta transkrip. |
| `training-v1-candidate-144` | `layanan-kampus` | Bagaimana cara mendapatkan surat keterangan aktif kuliah? | layanan-bak-akademik memuat permintaan Surat Keterangan Kuliah melalui SIAKAD. |
| `training-v1-candidate-145` | `layanan-kampus` | Di mana mengurus bebas tanggungan? | layanan-bak-bantuan memuat Surat Bebas Tanggungan melalui helpakademik. |
| `training-v1-candidate-147` | `layanan-kampus` | Nomor telepon BAK berapa? | layanan-bak-kontak memuat telepon 0341-404 424. |
| `training-v1-candidate-149` | `layanan-kampus` | Bagaimana cara mendaftar wisuda? | layanan-bak-alumni memuat pendaftaran wisuda melalui portal alumni. |
| `training-v1-candidate-151` | `kehidupan-kampus` | Apakah ada kantin di dalam kampus? | kantin.json memuat kantin kampus sebagai tempat makan dan berkumpul. |
| `training-v1-candidate-152` | `kehidupan-kampus` | Bagaimana cara ikut kegiatan olahraga kampus? | kehidupan-fasilitas-olahraga memuat daftar fasilitas olahraga. |
| `training-v1-candidate-153` | `kehidupan-kampus` | Apakah Polinema punya unit kegiatan seni? | kehidupan-ukm memuat UKM seni THEATRISIC. |
| `training-v1-candidate-154` | `kehidupan-kampus` | Apa saja organisasi tingkat jurusan di Polinema? | kehidupan-organisasi-mahasiswa memuat HMJ. |
| `training-v1-candidate-156` | `kehidupan-kampus` | Apakah kampus menyediakan tempat ibadah? | fasilitas.json memuat Masjid An Nur untuk kegiatan rohani civitas akademika. |
| `training-v1-candidate-164` | `informasi-institusi` | Siapa mitra internasional Polinema? | profil-gambaran-umum dan institusi-kui menyebut mitra MSU, SJU, SDUST, dan SAU. |
| `training-v1-candidate-166` | `informasi-institusi` | Apakah Polinema menerbitkan laporan kinerja tahunan? | institusi-laporan-kinerja memuat laporan kinerja tahunan 2015-2025. |

## partial (19)

| ID | Label | Pertanyaan | Kendala |
|---|---|---|---|
| `training-v1-candidate-105` | `profil-institusi` | Apa arah pengembangan Polinema ke depan? | institusi-rencana-strategis memuat tema dan target Renstra, tetapi isi Renstra 2025-2029 tidak dimuat. |
| `training-v1-candidate-108` | `profil-institusi` | Apa yang membedakan Polinema dari politeknik lain? | profil-gambaran-umum memuat skala institusi, bukan perbandingan dengan politeknik lain. |
| `training-v1-candidate-120` | `program-studi` | Kapan jadwal pendaftaran prodi D4 dibuka? | pendaftaran-tautan-resmi memberi laman resmi, bukan tanggal. |
| `training-v1-candidate-121` | `calon-mahasiswa` | Apa syarat nilai rapor untuk SNBP Polinema? | pendaftaran-syarat memuat dokumen, bukan ambang nilai rapor. |
| `training-v1-candidate-127` | `calon-mahasiswa` | kpan pngumuman SNBT kluar? | pendaftaran-tautan-resmi mengarahkan ke laman SNPMB, tanpa tanggal pengumuman. |
| `training-v1-candidate-130` | `calon-mahasiswa` | Bagaimana cara mengurus KIP Kuliah setelah diterima? | pendaftaran-beasiswa memuat daftar beasiswa, tetapi tidak menyebut KIP Kuliah. |
| `training-v1-candidate-133` | `akademik` | Apa syarat mengikuti sidang tugas akhir? | akademik-tugas-akhir memuat bobot sks dan batas kelulusan, bukan syarat administratif pendaftaran sidang. |
| `training-v1-candidate-134` | `akademik` | Kapan batas pengisian KRS? | akademik-krs memuat mekanisme dan rujukan Kalender Akademik, tanpa tanggal batas. |
| `training-v1-candidate-139` | `akademik` | Di mana mengambil formulir cuti akademik? | akademik-cuti memuat prosedur pengajuan, tetapi tidak menyebut formulir khusus. |
| `training-v1-candidate-140` | `akademik` | Siapa yang bisa dihubungi soal nilai yang belum keluar? | akademik-penilaian memuat tenggat unggah nilai, tanpa kontak pengaduan. |
| `training-v1-candidate-146` | `layanan-kampus` | Saya lupa password portal mahasiswa, harus ke mana? | layanan-puskom memuat dukungan teknis TI, bukan prosedur reset password. |
| `training-v1-candidate-155` | `kehidupan-kampus` | Bagaimana suasana kegiatan mahasiswa saat orientasi? | organisasi-mahasiswa memuat kegiatan kemahasiswaan, tanpa kegiatan orientasi. |
| `training-v1-candidate-158` | `kehidupan-kampus` | Bagaimana cara menyewa lapangan kampus? | fasilitas.json memuat Aula Pertamina dan Graha Teater, tanpa prosedur penyewaan. |
| `training-v1-candidate-160` | `kehidupan-kampus` | Apakah UKM bisa dijadikan pengganti mata kuliah? | layanan-skkm menyebut sistem SKKM, tanpa ketentuan pengakuan kegiatan sebagai mata kuliah. |
| `training-v1-candidate-161` | `informasi-institusi` | Apa saja pusat penelitian yang dimiliki Polinema? | institusi-penelitian memuat UPT-P2M, bukan daftar pusat penelitian. |
| `training-v1-candidate-162` | `informasi-institusi` | Bagaimana cara mengakses jurnal terbitan Polinema? | institusi-publikasi memuat nama jurnal, bukan cara mengakses. |
| `training-v1-candidate-163` | `informasi-institusi` | Apakah Polinema punya program pengabdian di desa? | institusi-pengabdian-masyarakat memuat skema wilayah, bukan program desa spesifik. |
| `training-v1-candidate-167` | `informasi-institusi` | Bagaimana cara mengajukan kerja sama dengan Polinema? | layanan-kerjasama memuat pedoman kerja sama, tanpa formulir atau prosedur pengajuan. |
| `training-v1-candidate-168` | `informasi-institusi` | Apa saja inovasi yang dihasilkan Polinema? | institusi-rencana-strategis memuat program pengembangan kelembagaan, bukan daftar inovasi. |

## gap (20)

| ID | Label | Pertanyaan | Kendala |
|---|---|---|---|
| `training-v1-candidate-107` | `profil-institusi` | Apa arti singkatan Polinema? | Belum ada knowledge arti singkatan nama. |
| `training-v1-candidate-109` | `profil-institusi` | Di mana letak gedung rektorat Polinema? | profil-lokasi memuat alamat kampus, bukan letak gedung rektorat. |
| `training-v1-candidate-110` | `profil-institusi` | Bagaimana akreditasi program studi Teknik Elektro Polinema? | profil-akreditasi menyatakan tidak memuat peringkat per prodi. |
| `training-v1-candidate-113` | `program-studi` | Apakah ada program studi yang bisa diikuti sambil bekerja? | Tidak ada knowledge kelas karyawan atau kuliah sambil bekerja. |
| `training-v1-candidate-119` | `program-studi` | Berapa biaya kuliah per semester prodi D4? | pendaftaran-biaya menyatakan tidak mencakup biaya kuliah per semester. |
| `training-v1-candidate-122` | `calon-mahasiswa` | Apakah Polinema menerima lulusan SMK? | Tidak ada knowledge penerimaan lulusan SMK. |
| `training-v1-candidate-124` | `calon-mahasiswa` | Apakah ada tes fisik saat masuk Polinema? | Tidak ada knowledge tes fisik. |
| `training-v1-candidate-125` | `calon-mahasiswa` | Berapa kuota tiap jalur masuk Polinema? | pendaftaran-jalur menyatakan tidak memuat kuota. |
| `training-v1-candidate-126` | `calon-mahasiswa` | Saya lulus tahun lalu, masih bisa daftar Polinema? | Tidak ada knowledge kelayakan lulusan tahun sebelumnya. |
| `training-v1-candidate-128` | `calon-mahasiswa` | Apa dokumen tambahan untuk jalur prestasi? | Tidak ada knowledge jalur prestasi dan dokumen tambahannya. |
| `training-v1-candidate-129` | `calon-mahasiswa` | Apakah Polinema menyediakan asrama untuk mahasiswa baru? | Tidak ada knowledge asrama. |
| `training-v1-candidate-142` | `layanan-kampus` | Ke mana melaporkan kehilangan barang di kampus? | kehidupan-keamanan memuat Stapam, bukan prosedur pelaporan kehilangan. |
| `training-v1-candidate-143` | `layanan-kampus` | Apa jam layanan BAK? | kontak tidak memuat jam layanan BAK. |
| `training-v1-candidate-148` | `layanan-kampus` | Bagaimana prosedur pengajuan izin kegiatan mahasiswa? | Tidak ada knowledge izin kegiatan mahasiswa. |
| `training-v1-candidate-150` | `layanan-kampus` | Apakah ada layanan antar jemput kampus? | Tidak ada knowledge layanan antar jemput. |
| `training-v1-candidate-157` | `kehidupan-kampus` | Ana komunitas programming neng Polinema? | Tidak ada knowledge komunitas programming. |
| `training-v1-candidate-159` | `kehidupan-kampus` | Berapa biaya pendaftaran UKM? | kehidupan-ukm dan layanan-skkm tidak memuat biaya pendaftaran UKM. |
| `training-v1-candidate-165` | `informasi-institusi` | Di mana melihat daftar kerja sama industri? | institusi-kerjasama menyatakan tidak memuat daftar mitra. |
| `training-v1-candidate-169` | `informasi-institusi` | Siapa dosen yang meneliti bidang kecerdasan buatan? | institusi-penelitian menyatakan tidak memuat nama peneliti. |
| `training-v1-candidate-170` | `informasi-institusi` | Apakah mahasiswa bisa ikut penelitian dosen? | Tidak ada knowledge keterlibatan mahasiswa dalam penelitian. |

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
