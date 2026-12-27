# Review LLM commandcode/deepseek/deepseek-v4.1-flash, Batch 005

> Reviewer: `commandcode/deepseek/deepseek-v4.1-flash`
>
> Tanggal review: 2026-12-27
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
| Review lain yang dibaca | `commandcode/moonshotai/Kimi-K3.1-Pro`, self-check 2026-12-27 |
| Keluarga model | berbeda dari generator (DeepSeek dan Kimi/Moonshot AI) |

Reviewer bukan generator dan berbeda keluarga model, meskipun keduanya diakses melalui gateway CommandCode yang sama. Review ini bukan self-check, tetapi tetap usulan model dan bukan persetujuan manusia. Kesalahan sistematis yang tidak terlihat dari teks tetap bisa lolos. Semua item dinilai ulang dari `data.json` dan `knowledge/`; self-check hanya dibaca sebagai pembanding.

## Ringkasan

- Total item: 80
- Terima: 79
- Usul ubah label: 1
- Usul tulis ulang: 0
- Usul ubah group: 0
- Usul hapus: 0
- Ditandai perlu keputusan: 0
- Batas tipis dicatat: 4

## Temuan utama

### training-v1-candidate-389 (calon-mahasiswa -> layanan-kampus)

Teks: "Beasiswa Online Polinema dapat diakses melalui alamat situs apa?"

Pertanyaan menanyakan alamat situs layanan Beasiswa Online. Knowledge pendaftaran-beasiswa ber-routing calon-mahasiswa dan layanan-kampus. Fokus akses sistem dan situs layanan lebih dekat ke layanan-kampus, sejalan dengan batch-002 item 143 dan batch-004 item 309. Usul label layanan-kampus dengan pengalih calon-mahasiswa. Usul: label `layanan-kampus`; pengalih `calon-mahasiswa`.

## Catatan batas tipis

- `training-v1-candidate-388`: "Alih jenjang dari D3 ke D4 total jam belajarnya berapa sih?" Pertanyaan menanyakan total jam belajar alih jenjang D3 ke D4. Batas calon-mahasiswa, akademik, dan program-studi tipis; knowledge program-studi-diploma-tiga ber-routing ketiganya. Saya mempertahankan calon-mahasiswa karena fokusnya alih jenjang, sejalan dengan batch-003 item 228 dan batch-004 item 310. Self-check Kimi mengusulkan program-studi; perlu keputusan manusia.
- `training-v1-candidate-390`: "Selain Reguler, Kelas Internasional, dan Fast Track, jalur program pendidikan apa yang tersedia?" Pertanyaan menanyakan daftar jalur program pendidikan yang tersedia. Batas calon-mahasiswa dan akademik tipis; knowledge akademik-jalur-program ber-routing keduanya. Label calon-mahasiswa dengan pengalih akademik masih wajar untuk hard-negative karena fokusnya jalur masuk.
- `training-v1-candidate-417`: "Selain informasi lowongan kerja, JPC menyediakan basis data tentang apa?" Pertanyaan menanyakan basis data calon tenaga kerja yang disediakan JPC. Batas kehidupan-kampus dan layanan-kampus tipis; knowledge kehidupan-jpc ber-routing keduanya. Saya mempertahankan kehidupan-kampus karena fokusnya aktivitas JPC, sejalan dengan batch-004 item 335 dan 340. Self-check Kimi mengusulkan layanan-kampus; perlu keputusan manusia.
- `training-v1-candidate-438`: "beda hujan sm grims apa?" Teks typo "grims" tetap dapat dipahami sebagai gerimis, tetapi gaya typo membuat maksudnya kurang jelas. Label luar-topik dan group out-of-scope sudah sesuai.

## Perbedaan dengan self-check

Self-check Kimi mengusulkan dua perubahan label: 388 ke `program-studi` dan 417 ke `layanan-kampus`. Review silang mempertahankan 388 di `calon-mahasiswa` dan 417 di `kehidupan-kampus` dengan catatan batas tipis. Peneliti perlu memutuskan keduanya di board.

## Batas pemeriksaan

Diperiksa: label dan group terhadap definisi delapan area, dukungan knowledge pada `content` dan `summary`, hard-negative dan `confusable_with`, gaya bahasa, kemiripan makna dalam batch dan terhadap pool, pilot, serta evaluation set.

Tidak diperiksa: prediksi Laya, kelayakan split, dan kualitas jawaban generatif. Data tidak diubah oleh review ini.

## Keputusan per item

| Item | Label | Group | Gaya | Keputusan | Usul | Alasan |
|---|---|---|---|---|---|---|
| `training-v1-candidate-361` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-362` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-363` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-364` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-365` | `profil-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-366` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-367` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-368` | `profil-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-369` | `profil-institusi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-370` | `profil-institusi` | `hard-negative` | `sehari-hari` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-371` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-372` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-373` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-374` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-375` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-376` | `program-studi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-377` | `program-studi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-378` | `program-studi` | `in-scope` | `campur-jawa` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-379` | `program-studi` | `hard-negative` | `typo` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-380` | `program-studi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-381` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-382` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-383` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-384` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-385` | `calon-mahasiswa` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-386` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-387` | `calon-mahasiswa` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-388` | `calon-mahasiswa` | `in-scope` | `sehari-hari` | `accept` | - | Pertanyaan menanyakan total jam belajar alih jenjang D3 ke D4. Batas calon-mahasiswa, akademik, dan program-studi tipis; knowledge program-studi-diploma-tiga ber-routing ketiganya. Saya mempertahankan calon-mahasiswa karena fokusnya alih jenjang, sejalan dengan batch-003 item 228 dan batch-004 item 310. Self-check Kimi mengusulkan program-studi; perlu keputusan manusia. |
| `training-v1-candidate-389` | `calon-mahasiswa` | `hard-negative` | `formal` | `change_label` | label layanan-kampus; pengalih calon-mahasiswa | Pertanyaan menanyakan alamat situs layanan Beasiswa Online. Knowledge pendaftaran-beasiswa ber-routing calon-mahasiswa dan layanan-kampus. Fokus akses sistem dan situs layanan lebih dekat ke layanan-kampus, sejalan dengan batch-002 item 143 dan batch-004 item 309. Usul label layanan-kampus dengan pengalih calon-mahasiswa. |
| `training-v1-candidate-390` | `calon-mahasiswa` | `hard-negative` | `formal` | `accept` | - | Pertanyaan menanyakan daftar jalur program pendidikan yang tersedia. Batas calon-mahasiswa dan akademik tipis; knowledge akademik-jalur-program ber-routing keduanya. Label calon-mahasiswa dengan pengalih akademik masih wajar untuk hard-negative karena fokusnya jalur masuk. |
| `training-v1-candidate-391` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-392` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-393` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-394` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-395` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-396` | `akademik` | `in-scope` | `telegraphic` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-397` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-398` | `akademik` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-399` | `akademik` | `hard-negative` | `semi-formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-400` | `akademik` | `hard-negative` | `telegraphic` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-401` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-402` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-403` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-404` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-405` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-406` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-407` | `layanan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-408` | `layanan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-409` | `layanan-kampus` | `hard-negative` | `sehari-hari` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-410` | `layanan-kampus` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-411` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-412` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-413` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-414` | `kehidupan-kampus` | `in-scope` | `sehari-hari` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-415` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-416` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-417` | `kehidupan-kampus` | `in-scope` | `formal` | `accept` | - | Pertanyaan menanyakan basis data calon tenaga kerja yang disediakan JPC. Batas kehidupan-kampus dan layanan-kampus tipis; knowledge kehidupan-jpc ber-routing keduanya. Saya mempertahankan kehidupan-kampus karena fokusnya aktivitas JPC, sejalan dengan batch-004 item 335 dan 340. Self-check Kimi mengusulkan layanan-kampus; perlu keputusan manusia. |
| `training-v1-candidate-418` | `kehidupan-kampus` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-419` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-420` | `kehidupan-kampus` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-421` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-422` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-423` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-424` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-425` | `informasi-institusi` | `in-scope` | `semi-formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-426` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-427` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-428` | `informasi-institusi` | `in-scope` | `formal` | `accept` | - | Label, group, gaya, dan teks sesuai definisi area; knowledge yang dirujuk mendukung item ini. |
| `training-v1-candidate-429` | `informasi-institusi` | `hard-negative` | `telegraphic` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-430` | `informasi-institusi` | `hard-negative` | `formal` | `accept` | - | Label utama didukung knowledge; group hard-negative dan confusable_with yang berbeda konsisten dengan batas area routing. |
| `training-v1-candidate-431` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-432` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-433` | `luar-topik` | `out-of-scope` | `formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-434` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-435` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-436` | `luar-topik` | `out-of-scope` | `sehari-hari` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-437` | `luar-topik` | `out-of-scope` | `semi-formal` | `accept` | - | Luar topik by-design, tidak perlu knowledge; label dan group sesuai. |
| `training-v1-candidate-438` | `luar-topik` | `out-of-scope` | `typo` | `accept` | - | Teks typo "grims" tetap dapat dipahami sebagai gerimis, tetapi gaya typo membuat maksudnya kurang jelas. Label luar-topik dan group out-of-scope sudah sesuai. |
| `training-v1-candidate-439` | `luar-topik` | `hard-negative` | `telegraphic` | `accept` | - | Luar topik by-design, tidak perlu knowledge; confusable_with layak dan berbeda dari label utama. |
| `training-v1-candidate-440` | `luar-topik` | `hard-negative` | `campur-jawa` | `accept` | - | Luar topik by-design, tidak perlu knowledge; confusable_with layak dan berbeda dari label utama. |
