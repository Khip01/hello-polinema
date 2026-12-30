# Review LLM commandcode/deepseek/deepseek-v4.1-flash, Batch 007

> Reviewer: `commandcode/deepseek/deepseek-v4.1-flash`
>
> Tanggal review: 2026-12-30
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
| Review lain yang dibaca | `commandcode/moonshotai/Kimi-K3.1-Pro`, self-check 2026-12-30 |
| Keluarga model | berbeda dari generator (DeepSeek dan Kimi/Moonshot AI) |

Reviewer bukan generator dan berbeda keluarga model, meskipun keduanya diakses melalui gateway CommandCode yang sama. Review ini bukan self-check, tetapi tetap usulan model dan bukan persetujuan manusia. Kesalahan sistematis yang tidak terlihat dari teks tetap bisa lolos. Semua item dinilai ulang dari `data.json` dan `knowledge/`; self-check hanya dibaca sebagai pembanding.

## Ringkasan

- Total item: 80
- Terima: 80
- Usul ubah label: 0
- Usul tulis ulang: 0
- Usul ubah group: 0
- Usul hapus: 0
- Ditandai perlu keputusan: 0
- Batas tipis dicatat: 5

## Temuan utama

Tidak ada usul rewrite, perubahan label, perubahan group, penghapusan, atau outlier. Seluruh 80 item diterima dengan label, group, dan teks yang sama. Lima item dicatat sebagai batas tipis untuk keputusan manusia.

## Catatan batas tipis

- `training-v1-candidate-540`: "Lulusan Kelas GMF Polinema dapat langsung bekerja sebagai teknisi di perusahaan apa saja?" Pertanyaan menanyakan perusahaan tujuan kerja lulusan Kelas GMF dan berada di batas program-studi dengan layanan karier. Label program-studi didukung akademik-kelas-kerjasama yang routingTopics-nya mencakup program-studi; pengalih layanan-kampus tetap wajar. Perlu keputusan manusia.
- `training-v1-candidate-550`: "Skema partly funded International Bachelor Program Polinema menanggung biaya kuliah selama berapa semester?" Pertanyaan menanyakan cakupan biaya skema partly funded International Bachelor Program. Label calon-mahasiswa didukung layanan-web-international-bachelor yang routingTopics-nya mencakup calon-mahasiswa; pengalih layanan-kampus wajar karena menyangkut pembiayaan. Perlu keputusan manusia.
- `training-v1-candidate-590`: "Unit kerja sama internasional apa yang bertugas menerima kunjungan tamu asing di Polinema?" Pertanyaan menanyakan unit kerja sama internasional yang menerima kunjungan tamu asing. Label informasi-institusi didukung institusi-kui yang routingTopics-nya mencakup informasi-institusi; pengalih layanan-kampus wajar karena beririsan dengan layanan tamu UPT Humas. Perlu keputusan manusia.
- `training-v1-candidate-599`: "Berapa tarif sewa Graha Polinema untuk acara pernikahan pada akhir pekan?" Pertanyaan menyerupai fasilitas atau layanan kampus, tetapi knowledge kehidupan-fasilitas hanya menyebut Graha Teater dan tidak memuat tarif sewa atau acara pernikahan. Status luar-topik hard-negative by-design masih wajar; frasa Graha Polinema perlu ditinjau peneliti karena berbatasan dengan kehidupan-kampus atau layanan-kampus.
- `training-v1-candidate-600`: "Apakah UKM Paduan Suara Polinema membuka pendaftaran anggota pada bulan ini?" Pertanyaan menyerupai kehidupan-kampus, tetapi knowledge kehidupan-ukm hanya mendaftar UKM dan tidak memuat jadwal rekrutmen atau UKM Paduan Suara. Status luar-topik hard-negative by-design masih wajar; frasa bulan ini membuat item dinamis dan perlu ditinjau peneliti.

## Perbedaan dengan self-check

Self-check Kimi menerima 80 item dan mencatat batas tipis 540, 550, serta 590. Review silang menerima seluruh item, setuju pada tiga batas tipis tersebut, dan menambahkan catatan batas tipis untuk 599 dan 600. Tidak ada perbedaan keputusan yang mengubah data.

## Batas pemeriksaan

Diperiksa: label dan group terhadap definisi delapan area, dukungan knowledge pada `content` dan `summary`, hard-negative dan `confusable_with`, gaya bahasa, kemiripan makna dalam batch dan terhadap pool, pilot, serta evaluation set.

Tidak diperiksa: prediksi Laya, kelayakan split, dan kualitas jawaban generatif. Data tidak diubah oleh review ini.

## Keputusan per item

| Item | Label | Group | Gaya | Keputusan | Usul | Alasan |
|---|---|---|---|---|---|---|
| `training-v1-candidate-521` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-522` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-523` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-524` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-525` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-526` | `profil-institusi` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-527` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-528` | `profil-institusi` | `in-scope` | `telegraphic` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-529` | `profil-institusi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-530` | `profil-institusi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-531` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-532` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-533` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-534` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-535` | `program-studi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-536` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-537` | `program-studi` | `in-scope` | `typo` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-538` | `program-studi` | `in-scope` | `campur-jawa` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-539` | `program-studi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-540` | `program-studi` | `hard-negative` | `formal` | `accept` | - | Pertanyaan menanyakan perusahaan tujuan kerja lulusan Kelas GMF dan berada di batas program-studi dengan layanan karier. Label program-studi didukung akademik-kelas-kerjasama yang routingTopics-nya mencakup program-studi; pengalih layanan-kampus tetap wajar. Perlu keputusan manusia. |
| `training-v1-candidate-541` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-542` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-543` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-544` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-545` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-546` | `calon-mahasiswa` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-547` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-548` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-549` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-550` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | - | Pertanyaan menanyakan cakupan biaya skema partly funded International Bachelor Program. Label calon-mahasiswa didukung layanan-web-international-bachelor yang routingTopics-nya mencakup calon-mahasiswa; pengalih layanan-kampus wajar karena menyangkut pembiayaan. Perlu keputusan manusia. |
| `training-v1-candidate-551` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-552` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-553` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-554` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-555` | `akademik` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-556` | `akademik` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-557` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-558` | `akademik` | `in-scope` | `telegraphic` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-559` | `akademik` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-560` | `akademik` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-561` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-562` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-563` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-564` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-565` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-566` | `layanan-kampus` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-567` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-568` | `layanan-kampus` | `in-scope` | `telegraphic` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-569` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-570` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-571` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-572` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-573` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-574` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-575` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-576` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-577` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-578` | `kehidupan-kampus` | `in-scope` | `campur-jawa` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-579` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-580` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-581` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-582` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-583` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-584` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-585` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-586` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-587` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-588` | `informasi-institusi` | `in-scope` | `telegraphic` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-589` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-590` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | - | Pertanyaan menanyakan unit kerja sama internasional yang menerima kunjungan tamu asing. Label informasi-institusi didukung institusi-kui yang routingTopics-nya mencakup informasi-institusi; pengalih layanan-kampus wajar karena beririsan dengan layanan tamu UPT Humas. Perlu keputusan manusia. |
| `training-v1-candidate-591` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Pertanyaan umum di luar konteks Polinema dan tidak memerlukan knowledge; label luar-topik dan group out-of-scope konsisten. |
| `training-v1-candidate-592` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Pertanyaan umum di luar konteks Polinema dan tidak memerlukan knowledge; label luar-topik dan group out-of-scope konsisten. |
| `training-v1-candidate-593` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Pertanyaan umum di luar konteks Polinema dan tidak memerlukan knowledge; label luar-topik dan group out-of-scope konsisten. |
| `training-v1-candidate-594` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Pertanyaan umum di luar konteks Polinema dan tidak memerlukan knowledge; label luar-topik dan group out-of-scope konsisten. |
| `training-v1-candidate-595` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | - | Pertanyaan umum di luar konteks Polinema dan tidak memerlukan knowledge; label luar-topik dan group out-of-scope konsisten. |
| `training-v1-candidate-596` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | - | Pertanyaan umum di luar konteks Polinema dan tidak memerlukan knowledge; label luar-topik dan group out-of-scope konsisten. |
| `training-v1-candidate-597` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Pertanyaan umum di luar konteks Polinema dan tidak memerlukan knowledge; label luar-topik dan group out-of-scope konsisten. |
| `training-v1-candidate-598` | `luar-topik` | `out-of-scope` | `typo` | `accept` | - | Pertanyaan umum di luar konteks Polinema dan tidak memerlukan knowledge; label luar-topik dan group out-of-scope konsisten. |
| `training-v1-candidate-599` | `luar-topik` | `hard-negative` | `formal` | `accept` | - | Pertanyaan menyerupai fasilitas atau layanan kampus, tetapi knowledge kehidupan-fasilitas hanya menyebut Graha Teater dan tidak memuat tarif sewa atau acara pernikahan. Status luar-topik hard-negative by-design masih wajar; frasa Graha Polinema perlu ditinjau peneliti karena berbatasan dengan kehidupan-kampus atau layanan-kampus. |
| `training-v1-candidate-600` | `luar-topik` | `hard-negative` | `formal` | `accept` | - | Pertanyaan menyerupai kehidupan-kampus, tetapi knowledge kehidupan-ukm hanya mendaftar UKM dan tidak memuat jadwal rekrutmen atau UKM Paduan Suara. Status luar-topik hard-negative by-design masih wajar; frasa bulan ini membuat item dinamis dan perlu ditinjau peneliti. |
