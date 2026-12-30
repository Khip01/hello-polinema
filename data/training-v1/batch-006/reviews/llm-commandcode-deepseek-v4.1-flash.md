# Review LLM commandcode/deepseek/deepseek-v4.1-flash, Batch 006

> Reviewer: `commandcode/deepseek/deepseek-v4.1-flash`
>
> Tanggal review: 2026-12-28 · Diperbarui: 2026-12-29 setelah catatan peneliti
>
> Jenis: `cross-family LLM review`, bukan self-check
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

## Deklarasi identitas dan bias

| Hal | Nilai |
|---|---|
| Generator batch | `commandcode/moonshotai/Kimi-K3.1-Pro` |
| Reviewer ini | `commandcode/deepseek/deepseek-v4.1-flash` |
| `generator_is_reviewer` | false |
| Review lain yang dibaca | `commandcode/moonshotai/Kimi-K3.1-Pro`, self-check 2026-12-28 |
| Keluarga model | berbeda dari generator (DeepSeek dan Kimi/Moonshot AI) |

Reviewer bukan generator dan berbeda keluarga model, meskipun keduanya diakses melalui gateway CommandCode yang sama. Review ini bukan self-check, tetapi tetap usulan model dan bukan persetujuan manusia. Kesalahan sistematis yang tidak terlihat dari teks tetap bisa lolos. Semua item dinilai ulang dari `data.json` dan `knowledge/`; self-check hanya dibaca sebagai pembanding.

## Ringkasan

- Total item: 80
- Terima: 78
- Usul ubah label: 1
- Usul tulis ulang: 1
- Usul ubah group: 0
- Usul hapus: 0
- Ditandai perlu keputusan: 0
- Batas tipis dicatat: 6

## Temuan utama

### training-v1-candidate-453 (tulis ulang)

Teks: "Beban maksimal Program Sarjana Terapan Polinema setara berapa SKS?"

Teks awal menanyakan beban maksimal Program Sarjana Terapan dalam SKS. Knowledge program-studi-sarjana-terapan menyebut 5.776 jam atau maksimal 160 SKS, sedangkan knowledge akademik-sks menyebut Sarjana Terapan 144 sampai 150 SKS; sumber jawaban menjadi ambigu. Usul rewrite diperbarui 2026-12-29 setelah catatan peneliti: hindari frasa "menurut halaman" karena konteks pengguna adalah chat dengan chatbot, lalu gunakan pertanyaan lain yang didukung knowledge program-studi-sarjana-terapan. Usul: "Program Sarjana Terapan Polinema setara dengan program apa di universitas atau institut teknologi?"; label dan group dipertahankan.

Usul teks: "Program Sarjana Terapan Polinema setara dengan program apa di universitas atau institut teknologi?"

### training-v1-candidate-469 (calon-mahasiswa -> akademik)

Teks: "Jalur RPL Polinema dapat mengakui capaian dari pengalaman kerja serta pendidikan dalam tiga bentuk apa?"

Pertanyaan menanyakan capaian yang diakui melalui jalur RPL. Knowledge akademik-jalur-program ber-routing akademik dan calon-mahasiswa. Preseden batch-002 item 113, batch-003 item 240, dan batch-004 item 302 menempatkan RPL pada label akademik dengan pengalih calon-mahasiswa. Usul label akademik dan pengalih calon-mahasiswa; group hard-negative dipertahankan.

Usul: label `akademik`; pengalih `calon-mahasiswa`.

## Catatan batas tipis

- `training-v1-candidate-451`: "Laporan Akhir mahasiswa Program Diploma III Polinema dikerjakan pada semester berapa?" Pertanyaan menanyakan semester Laporan Akhir pada Program Diploma III. Batas program-studi dan akademik tipis; knowledge program-studi-diploma-tiga ber-routing program-studi, akademik, dan calon-mahasiswa. Label program-studi dipertahankan karena fokusnya struktur kurikulum jenjang. Self-check Kimi juga mencatat batas tipis ini; perlu keputusan manusia.
- `training-v1-candidate-452`: "Program alih jenjang dari Diploma III ke Diploma IV di Polinema berlangsung berapa semester ya?" Pertanyaan menanyakan lama alih jenjang D3 ke D4 dalam semester. Batas program-studi dan calon-mahasiswa tipis; knowledge program-studi-diploma-tiga ber-routing ketiganya. Label program-studi konsisten dengan batch-005 item 388 yang menanyakan total jam alih jenjang. Topiknya beririsan dengan item 388, tetapi faktanya berbeda (semester versus jam); perlu keputusan manusia.
- `training-v1-candidate-459`: "lulusan Kelas GMF dpt srtifikat apa slain ijazah D3?" Pertanyaan menanyakan sertifikat lulusan Kelas GMF selain ijazah D3. Batas program-studi dan akademik tipis; knowledge akademik-kelas-kerjasama ber-routing keduanya. Label program-studi dipertahankan karena Kelas GMF merupakan kelas kerja sama di program studi, sejalan dengan batch-003 item 239.
- `training-v1-candidate-490`: "Akun Instagram Satgas PPKPT yang tercatat pada kanal resmi Polinema adalah apa?" Pertanyaan menanyakan akun Instagram Satgas PPKPT pada kanal resmi. Knowledge kontak-media-sosial ber-routing layanan-kampus; label layanan-kampus cocok karena fokusnya kanal/akun resmi layanan. Batas dengan kehidupan-kampus tipis karena subjek Satgas; perlu keputusan manusia.
- `training-v1-candidate-500`: "Lomba robotika dalam kegiatan kemahasiswaan Polinema dikategorikan pada bidang apa?" Pertanyaan menanyakan bidang kegiatan kemahasiswaan untuk lomba robotika. Knowledge kehidupan-ukm menjawab bidang pendidikan dan penalaran; label kehidupan-kampus dan usul pengalih akademik masih wajar untuk hard-negative. Frasa kegiatan kemahasiswaan membuat sinyal kehidupan-kampus kuat, sehingga batas hard-negative tipis; perlu keputusan manusia.
- `training-v1-candidate-509`: "Kantor Jaminan Mutu Polinema berada di gedung dan lantai berapa?" Pertanyaan menanyakan lokasi kantor KJM. Knowledge institusi-jaminan-mutu hanya ber-routing informasi-institusi; label informasi-institusi dipertahankan karena subjeknya KJM. Batas dengan layanan-kampus tipis karena pertanyaan lokasi layanan; pengalih layanan-kampus wajar. Self-check Kimi juga mencatat batas tipis ini; perlu keputusan manusia.

## Perbedaan dengan self-check

Self-check Kimi mengusulkan rewrite untuk 453, menerima 469, dan mencatat batas tipis 451 serta 509. Review silang setuju pada rewrite 453, mengusulkan 469 pindah ke `akademik` dengan pengalih `calon-mahasiswa` mengikuti preseden batch-002 item 113, batch-003 item 240, dan batch-004 item 302, serta mencatat batas tipis tambahan 452, 459, 490, dan 500. Peneliti perlu memutuskan item tersebut di board.

## Batas pemeriksaan

Diperiksa: label dan group terhadap definisi delapan area, dukungan knowledge pada `content` dan `summary`, hard-negative dan `confusable_with`, gaya bahasa, kemiripan makna dalam batch dan terhadap pool, pilot, serta evaluation set.

Tidak diperiksa: prediksi Laya, kelayakan split, dan kualitas jawaban generatif. Data tidak diubah oleh review ini.

## Keputusan per item

| Item | Label | Group | Gaya | Keputusan | Usul | Alasan |
|---|---|---|---|---|---|---|
| `training-v1-candidate-441` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-442` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-443` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-444` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-445` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-446` | `profil-institusi` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-447` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-448` | `profil-institusi` | `in-scope` | `telegraphic` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-449` | `profil-institusi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-450` | `profil-institusi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-451` | `program-studi` | `in-scope` | `formal` | `accept` | - | Pertanyaan menanyakan semester Laporan Akhir pada Program Diploma III. Batas program-studi dan akademik tipis; knowledge program-studi-diploma-tiga ber-routing program-studi, akademik, dan calon-mahasiswa. Label program-studi dipertahankan karena fokusnya struktur kurikulum jenjang. Self-check Kimi juga mencatat batas tipis ini; perlu keputusan manusia. |
| `training-v1-candidate-452` | `program-studi` | `in-scope` | `semi-formal` | `accept` | - | Pertanyaan menanyakan lama alih jenjang D3 ke D4 dalam semester. Batas program-studi dan calon-mahasiswa tipis; knowledge program-studi-diploma-tiga ber-routing ketiganya. Label program-studi konsisten dengan batch-005 item 388 yang menanyakan total jam alih jenjang. Topiknya beririsan dengan item 388, tetapi faktanya berbeda (semester versus jam); perlu keputusan manusia. |
| `training-v1-candidate-453` | `program-studi` | `in-scope` | `formal` | `rewrite` | tulis ulang teks; lihat temuan | Teks awal menanyakan beban maksimal Program Sarjana Terapan dalam SKS. Knowledge program-studi-sarjana-terapan menyebut 5.776 jam atau maksimal 160 SKS, sedangkan knowledge akademik-sks menyebut Sarjana Terapan 144 sampai 150 SKS; sumber jawaban menjadi ambigu. Usul rewrite diperbarui 2026-12-29 setelah catatan peneliti: hindari frasa "menurut halaman" karena konteks pengguna adalah chat dengan chatbot, lalu gunakan pertanyaan lain yang didukung knowledge program-studi-sarjana-terapan. Usul: "Program Sarjana Terapan Polinema setara dengan program apa di universitas atau institut teknologi?"; label dan group dipertahankan. |
| `training-v1-candidate-454` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-455` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-456` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-457` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-458` | `program-studi` | `in-scope` | `campur-jawa` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-459` | `program-studi` | `hard-negative` | `typo` | `accept` | - | Pertanyaan menanyakan sertifikat lulusan Kelas GMF selain ijazah D3. Batas program-studi dan akademik tipis; knowledge akademik-kelas-kerjasama ber-routing keduanya. Label program-studi dipertahankan karena Kelas GMF merupakan kelas kerja sama di program studi, sejalan dengan batch-003 item 239. |
| `training-v1-candidate-460` | `program-studi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-461` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-462` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-463` | `calon-mahasiswa` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-464` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-465` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-466` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-467` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-468` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-469` | `calon-mahasiswa` | `hard-negative` | `formal` | `change_label` | label akademik; pengalih calon-mahasiswa | Pertanyaan menanyakan capaian yang diakui melalui jalur RPL. Knowledge akademik-jalur-program ber-routing akademik dan calon-mahasiswa. Preseden batch-002 item 113, batch-003 item 240, dan batch-004 item 302 menempatkan RPL pada label akademik dengan pengalih calon-mahasiswa. Usul label akademik dan pengalih calon-mahasiswa; group hard-negative dipertahankan. |
| `training-v1-candidate-470` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-471` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-472` | `akademik` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-473` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-474` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-475` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-476` | `akademik` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-477` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-478` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-479` | `akademik` | `hard-negative` | `telegraphic` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-480` | `akademik` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-481` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-482` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-483` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-484` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-485` | `layanan-kampus` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-486` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-487` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-488` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-489` | `layanan-kampus` | `hard-negative` | `telegraphic` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-490` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | - | Pertanyaan menanyakan akun Instagram Satgas PPKPT pada kanal resmi. Knowledge kontak-media-sosial ber-routing layanan-kampus; label layanan-kampus cocok karena fokusnya kanal/akun resmi layanan. Batas dengan kehidupan-kampus tipis karena subjek Satgas; perlu keputusan manusia. |
| `training-v1-candidate-491` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-492` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-493` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-494` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-495` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-496` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-497` | `kehidupan-kampus` | `in-scope` | `campur-jawa` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-498` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-499` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-500` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | - | Pertanyaan menanyakan bidang kegiatan kemahasiswaan untuk lomba robotika. Knowledge kehidupan-ukm menjawab bidang pendidikan dan penalaran; label kehidupan-kampus dan usul pengalih akademik masih wajar untuk hard-negative. Frasa kegiatan kemahasiswaan membuat sinyal kehidupan-kampus kuat, sehingga batas hard-negative tipis; perlu keputusan manusia. |
| `training-v1-candidate-501` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-502` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-503` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-504` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-505` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-506` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-507` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-508` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-509` | `informasi-institusi` | `hard-negative` | `telegraphic` | `accept` | - | Pertanyaan menanyakan lokasi kantor KJM. Knowledge institusi-jaminan-mutu hanya ber-routing informasi-institusi; label informasi-institusi dipertahankan karena subjeknya KJM. Batas dengan layanan-kampus tipis karena pertanyaan lokasi layanan; pengalih layanan-kampus wajar. Self-check Kimi juga mencatat batas tipis ini; perlu keputusan manusia. |
| `training-v1-candidate-510` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-511` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-512` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-513` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-514` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-515` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-516` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-517` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-518` | `luar-topik` | `out-of-scope` | `typo` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-519` | `luar-topik` | `hard-negative` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; confusable_with layak dan berbeda dari label utama. |
| `training-v1-candidate-520` | `luar-topik` | `hard-negative` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; confusable_with layak dan berbeda dari label utama. |
