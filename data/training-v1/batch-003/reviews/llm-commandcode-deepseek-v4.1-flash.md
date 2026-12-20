# Review LLM commandcode/deepseek/deepseek-v4.1-flash, Batch 003

> Reviewer: `commandcode/deepseek/deepseek-v4.1-flash`
>
> Tanggal review: 2026-12-20
>
> Jenis: `cross-provider cross-family LLM review`, bukan self-check
>
> Status: rekomendasi reviewer LLM, keputusan manusia tetap diperlukan

## Deklarasi identitas dan bias

| Hal | Nilai |
|---|---|
| Generator batch | `xkiro/openai/gpt-6.2-sol` |
| Reviewer ini | `commandcode/deepseek/deepseek-v4.1-flash` |
| `generator_is_reviewer` | false |
| Review lain yang dibaca | `xkiro/openai/gpt-6.2-sol`, self-check 2026-12-20 |
| Provider dan keluarga | berbeda dari generator |

Reviewer bukan generator, berbeda provider, dan berbeda keluarga model. Review ini bukan self-check, tetapi tetap usulan model dan bukan persetujuan manusia. Kesalahan sistematis yang tidak terlihat dari teks tetap bisa lolos. Semua item dinilai ulang dari `data.json` dan `knowledge/`; self-check hanya dibaca sebagai pembanding.

## Ringkasan

- Total item: 80
- Terima: 76
- Usul ubah label: 4
- Usul tulis ulang: 0
- Usul ubah group: 0
- Usul hapus: 0
- Ditandai perlu keputusan: 0
- Batas tipis dicatat: 3

## Temuan utama

### training-v1-candidate-219 (program-studi -> calon-mahasiswa)

Teks: "Untuk mengikuti Kelas Internasional, persyaratan bahasa Inggris dan wawancaranya seperti apa?"

Pertanyaan menanyakan persyaratan masuk Kelas Internasional, termasuk area calon-mahasiswa (pendaftaran dan jalur masuk). Knowledge pendaftaran-kelas-internasional juga ber-routing calon-mahasiswa. Label dan pengalih tampak terbalik: usul label calon-mahasiswa dengan pengalih program-studi.

### training-v1-candidate-239 (akademik -> program-studi)

Teks: "Program studi apa yang menaungi kelas kerja sama GMF AeroAsia?"

Pertanyaan menanyakan program studi yang menaungi kelas GMF AeroAsia; area program-studi lebih tepat menurut definisi label. Knowledge akademik-kelas-kerjasama juga memuat program-studi di routingTopics. Usul pengalih akademik.

### training-v1-candidate-249 (layanan-kampus -> kehidupan-kampus)

Teks: "Poliklinik Polinema melayani mahasiswa saja atau juga staf dan dosen?"

Pertanyaan tentang cakupan layanan Poliklinik masuk area kehidupan-kampus melalui sub-tema kesehatan, dan knowledge kehidupan-kesehatan ber-routing kehidupan-kampus. Usul pengalih layanan-kampus.

### training-v1-candidate-268 (informasi-institusi -> layanan-kampus)

Teks: "Kantor SPI Polinema berada di gedung mana?"

Pertanyaan tentang lokasi kantor unit (kontak unit) lebih cocok ke layanan-kampus, sejalan dengan pertanyaan lokasi kantor Puskom dan BAUK. Knowledge institusi-spi mendukung kedua label.

## Catatan batas tipis

- `training-v1-candidate-209`: "Apa bedanya akreditasi institusi Polinema dengan akreditasi program studi?". Item partial: subject dibahas, tetapi perbandingan akreditasi institusi dan program studi tidak lengkap di knowledge. Label profil-institusi masih masuk akal untuk hard-negative; batas dengan program-studi tipis dan perlu keputusan manusia.
- `training-v1-candidate-247`: "Email Puskom Polinema?". Teks pendek "Email Puskom Polinema?" berlabel formal; secara gaya lebih dekat telegraphic. Substansi dan label layanan-kampus tetap tepat.
- `training-v1-candidate-259`: "SKKM merupakan singkatan dari apa?". Batas kehidupan-kampus dan layanan-kampus tipis karena knowledge layanan-skkm ber-routing keduanya. Label kehidupan-kampus dengan pengalih layanan-kampus masih wajar untuk hard-negative.

## Batas pemeriksaan

Diperiksa: label dan group terhadap definisi delapan area, dukungan knowledge pada `content` dan `summary`, hard-negative dan `confusable_with`, gaya bahasa, serta kemiripan makna dalam batch dan terhadap pool, pilot, dan evaluation set.

Tidak diperiksa: prediksi Laya, kelayakan split, dan kualitas jawaban generatif. Data tidak diubah oleh review ini.

## Keputusan per item

| Item | Label | Group | Gaya | Keputusan | Usul | Alasan |
|---|---|---|---|---|---|---|
| `training-v1-candidate-201` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-202` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-203` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-204` | `profil-institusi` | `in-scope` | `telegraphic` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-205` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-206` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-207` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-208` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-209` | `profil-institusi` | `hard-negative` | `formal` | `accept` | - | Item partial: subject dibahas, tetapi perbandingan akreditasi institusi dan program studi tidak lengkap di knowledge. Label profil-institusi masih masuk akal untuk hard-negative; batas dengan program-studi tipis dan perlu keputusan manusia. |
| `training-v1-candidate-210` | `profil-institusi` | `hard-negative` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-211` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-212` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-213` | `program-studi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-214` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-215` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-216` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-217` | `program-studi` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-218` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-219` | `program-studi` | `hard-negative` | `formal` | `change_label` | label calon-mahasiswa; pengalih program-studi | Pertanyaan menanyakan persyaratan masuk Kelas Internasional, termasuk area calon-mahasiswa (pendaftaran dan jalur masuk). Knowledge pendaftaran-kelas-internasional juga ber-routing calon-mahasiswa. Label dan pengalih tampak terbalik: usul label calon-mahasiswa dengan pengalih program-studi. |
| `training-v1-candidate-220` | `program-studi` | `hard-negative` | `campur-jawa` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-221` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-222` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-223` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-224` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-225` | `calon-mahasiswa` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-226` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-227` | `calon-mahasiswa` | `in-scope` | `typo` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-228` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-229` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-230` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-231` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-232` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-233` | `akademik` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-234` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-235` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-236` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-237` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-238` | `akademik` | `in-scope` | `telegraphic` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-239` | `akademik` | `hard-negative` | `formal` | `change_label` | label program-studi; pengalih akademik | Pertanyaan menanyakan program studi yang menaungi kelas GMF AeroAsia; area program-studi lebih tepat menurut definisi label. Knowledge akademik-kelas-kerjasama juga memuat program-studi di routingTopics. Usul pengalih akademik. |
| `training-v1-candidate-240` | `akademik` | `hard-negative` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-241` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-242` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-243` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-244` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-245` | `layanan-kampus` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-246` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-247` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Teks pendek "Email Puskom Polinema?" berlabel formal; secara gaya lebih dekat telegraphic. Substansi dan label layanan-kampus tetap tepat. |
| `training-v1-candidate-248` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-249` | `layanan-kampus` | `hard-negative` | `formal` | `change_label` | label kehidupan-kampus; pengalih layanan-kampus | Pertanyaan tentang cakupan layanan Poliklinik masuk area kehidupan-kampus melalui sub-tema kesehatan, dan knowledge kehidupan-kesehatan ber-routing kehidupan-kampus. Usul pengalih layanan-kampus. |
| `training-v1-candidate-250` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-251` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-252` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-253` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-254` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-255` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-256` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-257` | `kehidupan-kampus` | `in-scope` | `typo` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-258` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-259` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | - | Batas kehidupan-kampus dan layanan-kampus tipis karena knowledge layanan-skkm ber-routing keduanya. Label kehidupan-kampus dengan pengalih layanan-kampus masih wajar untuk hard-negative. |
| `training-v1-candidate-260` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-261` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-262` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-263` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-264` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-265` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-266` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-267` | `informasi-institusi` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-268` | `informasi-institusi` | `in-scope` | `telegraphic` | `change_label` | label layanan-kampus; pengalih - | Pertanyaan tentang lokasi kantor unit (kontak unit) lebih cocok ke layanan-kampus, sejalan dengan pertanyaan lokasi kantor Puskom dan BAUK. Knowledge institusi-spi mendukung kedua label. |
| `training-v1-candidate-269` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-270` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-271` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-272` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-273` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-274` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-275` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-276` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-277` | `luar-topik` | `out-of-scope` | `campur-jawa` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-278` | `luar-topik` | `out-of-scope` | `telegraphic` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-279` | `luar-topik` | `hard-negative` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-280` | `luar-topik` | `hard-negative` | `semi-formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
