# Review LLM commandcode/deepseek/deepseek-v4.1-flash, Batch 004

> Reviewer: `commandcode/deepseek/deepseek-v4.1-flash`
>
> Tanggal review: 2026-12-25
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
| Review lain yang dibaca | `commandcode/moonshotai/Kimi-K3.1-Pro`, self-check 2026-12-25 |
| Keluarga model | berbeda dari generator (DeepSeek dan Kimi/Moonshot AI) |

Reviewer bukan generator dan berbeda keluarga model, meskipun keduanya diakses melalui gateway CommandCode yang sama. Review ini bukan self-check, tetapi tetap usulan model dan bukan persetujuan manusia. Kesalahan sistematis yang tidak terlihat dari teks tetap bisa lolos. Semua item dinilai ulang dari `data.json` dan `knowledge/`; self-check hanya dibaca sebagai pembanding.

## Ringkasan

- Total item: 80
- Terima: 73
- Usul ubah label: 7
- Usul tulis ulang: 0
- Usul ubah group: 0
- Usul hapus: 0
- Ditandai perlu keputusan: 0
- Batas tipis dicatat: 4

## Temuan utama

### training-v1-candidate-299 (program-studi -> akademik)

Teks: "Mahasiswa Kelas PLN menerima uang saku pada kegiatan akademik apa?"

Pertanyaan menanyakan kegiatan akademik tempat mahasiswa Kelas PLN menerima uang saku. Knowledge akademik-kelas-kerjasama ber-routing akademik dan program-studi. Fokus pertanyaan pada kegiatan akademik, sehingga usul label akademik dengan pengalih program-studi. Usul: label `akademik`; pengalih `program-studi`.

### training-v1-candidate-302 (calon-mahasiswa -> akademik)

Teks: "Capaian pembelajaran dari pendidikan nonformal dapat diakui melalui jalur apa di Polinema?"

Pertanyaan menanyakan pengakuan capaian pembelajaran dari pendidikan nonformal melalui RPL. Knowledge akademik-jalur-program ber-routing akademik dan calon-mahasiswa; sesuai preseden batch-002 item 113, RPL lebih dekat ke akademik daripada jalur masuk calon mahasiswa. Usul: label `akademik`.

### training-v1-candidate-307 (calon-mahasiswa -> program-studi)

Teks: "Prodi apa yang tersedia untuk Double Degree dengan Shenyang Aerospace University?"

Pertanyaan secara eksplisit menanyakan prodi yang tersedia untuk Double Degree. Definisi program-studi mencakup program studi, dan knowledge pendaftaran-double-degree ber-routing keduanya. Sejalan dengan keputusan batch-003 item 239, informasi tentang prodi diarahkan ke program-studi. Usul: label `program-studi`.

### training-v1-candidate-309 (calon-mahasiswa -> layanan-kampus)

Teks: "Sekretariat beasiswa Polinema berada di bawah subbagian apa?"

Pertanyaan menanyakan subbagian tempat sekretariat beasiswa berada, yaitu struktur dan kontak layanan. Knowledge pendaftaran-beasiswa ber-routing keduanya; fokus administrasi unit lebih dekat ke layanan-kampus, sejalan dengan batch-002 item 143. Usul label layanan-kampus dengan pengalih calon-mahasiswa. Usul: label `layanan-kampus`; pengalih `calon-mahasiswa`.

### training-v1-candidate-319 (akademik -> informasi-institusi)

Teks: "Dukungan perizinan dinas ke luar negeri bagi sivitas diberikan oleh unit apa?"

Pertanyaan menanyakan unit yang memberi dukungan perizinan dinas luar negeri bagi sivitas. Knowledge institusi-kui ber-routing informasi-institusi dan akademik; tugas KUI merupakan layanan kerja sama internasional, dan pasangan item 350 memakai knowledge sama dengan label informasi-institusi. Usul label informasi-institusi dengan pengalih akademik. Usul: label `informasi-institusi`; pengalih `akademik`.

### training-v1-candidate-320 (akademik -> layanan-kampus)

Teks: "Pengisian dokumen SKPI lewat sistem apa?"

Pertanyaan menanyakan sistem pengisian dokumen SKPI. Knowledge layanan-bak-akademik ber-routing layanan-kampus dan akademik; layanan akademik daring melalui SIAKAD adalah layanan kampus, sejalan dengan item 241 dan 250 batch-003. Usul label layanan-kampus dengan pengalih akademik. Usul: label `layanan-kampus`; pengalih `akademik`.

### training-v1-candidate-339 (kehidupan-kampus -> layanan-kampus)

Teks: "Alamat sekretariat SKKM di jalan apa?"

Pertanyaan menanyakan alamat sekretariat SKKM, yaitu kontak dan lokasi unit. Knowledge layanan-skkm ber-routing layanan-kampus dan kehidupan-kampus; sejalan dengan batch-003 item 268 yang memindahkan pertanyaan lokasi kantor ke layanan-kampus. Usul label layanan-kampus dengan pengalih kehidupan-kampus. Usul: label `layanan-kampus`; pengalih `kehidupan-kampus`.

## Catatan batas tipis

- `training-v1-candidate-289`: "Lembaga mana yang memberi akreditasi UNGGUL untuk D-III Teknik Kimia Polinema?" Pertanyaan menyebut akreditasi prodi D-III Teknik Kimia; label profil-institusi masih mengikuti definisi area akreditasi dan preseden batch-002 item 110 yang memakai knowledge sama. Batas dengan program-studi tipis dan perlu keputusan manusia.
- `training-v1-candidate-290`: "Renstra Polinema 2020 sampai 2024 mengalami revisi pada tanggal apa saja ya?" Pertanyaan tentang revisi Renstra; knowledge institusi-rencana-strategis ber-routing keduanya. Label profil-institusi dengan pengalih informasi-institusi masih wajar untuk hard-negative; batas tipis.
- `training-v1-candidate-310`: "lulusan D3 alih jnjang ke D4 nambah brp SKS?" Pertanyaan alih jenjang D3 ke D4 menanyakan tambahan SKS. Batas calon-mahasiswa dan akademik tipis, knowledge program-studi-diploma-tiga ber-routing keduanya; label calon-mahasiswa dengan pengalih akademik masih wajar untuk hard-negative.
- `training-v1-candidate-340`: "Pelatihan peningkatan karier untuk alumni Polinema disediakan oleh unit apa?" Pertanyaan tentang pelatihan karier alumni yang disediakan JPC. Knowledge kehidupan-jpc ber-routing kehidupan-kampus dan layanan-kampus; batas tipis, label kehidupan-kampus dengan pengalih layanan-kampus masih wajar untuk hard-negative.

## Batas pemeriksaan

Diperiksa: label dan group terhadap definisi delapan area, dukungan knowledge pada `content` dan `summary`, hard-negative dan `confusable_with`, gaya bahasa, kemiripan makna dalam batch dan terhadap pool, pilot, serta evaluation set.

Tidak diperiksa: prediksi Laya, kelayakan split, dan kualitas jawaban generatif. Data tidak diubah oleh review ini.

## Keputusan per item

| Item | Label | Group | Gaya | Keputusan | Usul | Alasan |
|---|---|---|---|---|---|---|
| `training-v1-candidate-281` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-282` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-283` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-284` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-285` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-286` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-287` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-288` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-289` | `profil-institusi` | `hard-negative` | `formal` | `accept` | - | Pertanyaan menyebut akreditasi prodi D-III Teknik Kimia; label profil-institusi masih mengikuti definisi area akreditasi dan preseden batch-002 item 110 yang memakai knowledge sama. Batas dengan program-studi tipis dan perlu keputusan manusia. |
| `training-v1-candidate-290` | `profil-institusi` | `hard-negative` | `semi-formal` | `accept` | - | Pertanyaan tentang revisi Renstra; knowledge institusi-rencana-strategis ber-routing keduanya. Label profil-institusi dengan pengalih informasi-institusi masih wajar untuk hard-negative; batas tipis. |
| `training-v1-candidate-291` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-292` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-293` | `program-studi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-294` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-295` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-296` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-297` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-298` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-299` | `program-studi` | `hard-negative` | `formal` | `change_label` | label akademik; pengalih program-studi | Pertanyaan menanyakan kegiatan akademik tempat mahasiswa Kelas PLN menerima uang saku. Knowledge akademik-kelas-kerjasama ber-routing akademik dan program-studi. Fokus pertanyaan pada kegiatan akademik, sehingga usul label akademik dengan pengalih program-studi. |
| `training-v1-candidate-300` | `program-studi` | `hard-negative` | `sehari-hari` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-301` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-302` | `calon-mahasiswa` | `in-scope` | `formal` | `change_label` | label akademik | Pertanyaan menanyakan pengakuan capaian pembelajaran dari pendidikan nonformal melalui RPL. Knowledge akademik-jalur-program ber-routing akademik dan calon-mahasiswa; sesuai preseden batch-002 item 113, RPL lebih dekat ke akademik daripada jalur masuk calon mahasiswa. |
| `training-v1-candidate-303` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-304` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-305` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-306` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-307` | `calon-mahasiswa` | `in-scope` | `formal` | `change_label` | label program-studi | Pertanyaan secara eksplisit menanyakan prodi yang tersedia untuk Double Degree. Definisi program-studi mencakup program studi, dan knowledge pendaftaran-double-degree ber-routing keduanya. Sejalan dengan keputusan batch-003 item 239, informasi tentang prodi diarahkan ke program-studi. |
| `training-v1-candidate-308` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-309` | `calon-mahasiswa` | `hard-negative` | `formal` | `change_label` | label layanan-kampus; pengalih calon-mahasiswa | Pertanyaan menanyakan subbagian tempat sekretariat beasiswa berada, yaitu struktur dan kontak layanan. Knowledge pendaftaran-beasiswa ber-routing keduanya; fokus administrasi unit lebih dekat ke layanan-kampus, sejalan dengan batch-002 item 143. Usul label layanan-kampus dengan pengalih calon-mahasiswa. |
| `training-v1-candidate-310` | `calon-mahasiswa` | `hard-negative` | `typo` | `accept` | - | Pertanyaan alih jenjang D3 ke D4 menanyakan tambahan SKS. Batas calon-mahasiswa dan akademik tipis, knowledge program-studi-diploma-tiga ber-routing keduanya; label calon-mahasiswa dengan pengalih akademik masih wajar untuk hard-negative. |
| `training-v1-candidate-311` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-312` | `akademik` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-313` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-314` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-315` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-316` | `akademik` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-317` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-318` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-319` | `akademik` | `hard-negative` | `formal` | `change_label` | label informasi-institusi; pengalih akademik | Pertanyaan menanyakan unit yang memberi dukungan perizinan dinas luar negeri bagi sivitas. Knowledge institusi-kui ber-routing informasi-institusi dan akademik; tugas KUI merupakan layanan kerja sama internasional, dan pasangan item 350 memakai knowledge sama dengan label informasi-institusi. Usul label informasi-institusi dengan pengalih akademik. |
| `training-v1-candidate-320` | `akademik` | `hard-negative` | `telegraphic` | `change_label` | label layanan-kampus; pengalih akademik | Pertanyaan menanyakan sistem pengisian dokumen SKPI. Knowledge layanan-bak-akademik ber-routing layanan-kampus dan akademik; layanan akademik daring melalui SIAKAD adalah layanan kampus, sejalan dengan item 241 dan 250 batch-003. Usul label layanan-kampus dengan pengalih akademik. |
| `training-v1-candidate-321` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-322` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-323` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-324` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-325` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-326` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-327` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-328` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-329` | `layanan-kampus` | `hard-negative` | `sehari-hari` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-330` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-331` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-332` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-333` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-334` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-335` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-336` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-337` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-338` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-339` | `kehidupan-kampus` | `hard-negative` | `telegraphic` | `change_label` | label layanan-kampus; pengalih kehidupan-kampus | Pertanyaan menanyakan alamat sekretariat SKKM, yaitu kontak dan lokasi unit. Knowledge layanan-skkm ber-routing layanan-kampus dan kehidupan-kampus; sejalan dengan batch-003 item 268 yang memindahkan pertanyaan lokasi kantor ke layanan-kampus. Usul label layanan-kampus dengan pengalih kehidupan-kampus. |
| `training-v1-candidate-340` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | - | Pertanyaan tentang pelatihan karier alumni yang disediakan JPC. Knowledge kehidupan-jpc ber-routing kehidupan-kampus dan layanan-kampus; batas tipis, label kehidupan-kampus dengan pengalih layanan-kampus masih wajar untuk hard-negative. |
| `training-v1-candidate-341` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-342` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-343` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-344` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-345` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-346` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-347` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-348` | `informasi-institusi` | `in-scope` | `campur-jawa` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-349` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-350` | `informasi-institusi` | `hard-negative` | `semi-formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-351` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-352` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-353` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-354` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-355` | `luar-topik` | `out-of-scope` | `telegraphic` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-356` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-357` | `luar-topik` | `out-of-scope` | `typo` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-358` | `luar-topik` | `out-of-scope` | `campur-jawa` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-359` | `luar-topik` | `hard-negative` | `telegraphic` | `accept` | - | Luar topik by-design, tidak perlu knowledge; confusable_with layak dan berbeda dari label utama. |
| `training-v1-candidate-360` | `luar-topik` | `hard-negative` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; confusable_with layak dan berbeda dari label utama. |
