# Lembar Review Manusia, Pilot-v1 Batch 2

> **Tujuan:** menilai label dan perlakuan pertanyaan berdasarkan makna kalimat.
>
> **Urutan review:** baca pertanyaan dan konteks, tulis keputusan, lalu buka
> prediksi Laya pada bagian yang dapat dibuka.
>
> **Status:** Review manusia dan evaluasi Laya ulang selesai secara eksploratori
>
> **Batch:** `pilot-v1-batch-2`
> **Tanggal dibuat:** 2026-11-15
> **Total:** 16 item, 8 `hard-negative` + 8 `ambiguous`

## Referensi label taxonomy-v1

Gunakan **salah satu dari delapan label berikut** sebagai label final
`hard-negative` atau item yang akhirnya dianggap dapat dirouting. Tidak ada
label tambahan bernama `hard-negative` atau `ambiguous`.

| Label | Dipakai untuk pertanyaan tentang |
|---|---|
| `profil-institusi` | Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, atau gambaran umum Polinema |
| `program-studi` | Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, atau PSDKU |
| `calon-mahasiswa` | Pendaftaran, jalur masuk, SPMB, beasiswa, kelas internasional, atau cara mendaftar |
| `akademik` | Kalender akademik, pedoman akademik, MBKM, jadwal kuliah, atau urusan akademik mahasiswa |
| `layanan-kampus` | BAK, BAUK, PUSKOM, kontak unit, sistem eksternal, layanan administrasi, atau bantuan teknis resmi |
| `kehidupan-kampus` | Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, atau kehidupan mahasiswa |
| `informasi-institusi` | Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, atau dokumen resmi |
| `luar-topik` | Resep, cuaca, laptop, kode, film, atau topik yang bukan informasi Polinema |

> **Catatan penting:** `hard-negative` dan `ambiguous` adalah nilai pada kolom
> `group`. Keduanya bukan pilihan label Laya.

### Cara memilih label saat review

- **Hard-negative:** pilih label final dari delapan label di atas berdasarkan
  maksud utama kalimat, bukan berdasarkan kata kunci pengalihnya.
- **Ambiguous:** jika konteks memang belum cukup, pilih `klarifikasi` dan tidak
  perlu memberi label final. Jika Anda menilai kalimat cukup jelas, pilih satu
  label dari delapan label di atas.

## Cara mengisi

Gunakan keputusan berikut pada setiap kartu.

### Hard-negative

Pilih satu:

- [ ] `pertahankan`: label usulan benar dan kalimat layak dipakai
- [ ] `ubah label`: maksud utama benar, tetapi label usulan salah
- [ ] `tulis ulang`: ide layak, tetapi kalimat belum cukup jelas
- [ ] `hapus`: item tidak berguna atau tidak sesuai kelompok

Isi juga:

- **Label final:**
- **Alasan manusia:**
- **Catatan perbaikan:**

### Ambiguous

Pilih satu:

- [ ] `klarifikasi`: chatbot harus meminta konteks tambahan
- [ ] `tetapkan label`: pertanyaan ternyata cukup jelas untuk satu label
- [ ] `tulis ulang`: ide dipertahankan dengan konteks yang lebih lengkap
- [ ] `hapus`: item tidak berguna

Isi juga:

- **Respons klarifikasi atau label final:**
- **Alasan manusia:**
- **Catatan perbaikan:**

> Jangan mengisi berdasarkan tebakan Laya. Prediksi Laya disediakan sebagai
> pembanding setelah keputusan manusia dibuat.

---

## Ringkasan untuk diisi setelah review

| ID | Kelompok | Keputusan manusia | Label final / resolusi | Catatan singkat |
|---|---|---|---|---|
| `hard-negative-pilot-001` | hard-negative | pertahankan | `akademik` | Jadwal kuliah menjadi maksud utama. |
| `hard-negative-pilot-002` | hard-negative | pertahankan | `calon-mahasiswa` | Menanyakan pembukaan pendaftaran mahasiswa baru. |
| `hard-negative-pilot-003` | hard-negative | pertahankan | `kehidupan-kampus` | Menanyakan pendaftaran UKM. |
| `hard-negative-pilot-004` | hard-negative | pertahankan | `layanan-kampus` | Menanyakan layanan perubahan data mahasiswa. |
| `hard-negative-pilot-005` | hard-negative | pertahankan | `informasi-institusi` | Menanyakan kerja sama Polinema. |
| `hard-negative-pilot-006` | hard-negative | pertahankan | `layanan-kampus` | Menanyakan pengurusan kartu mahasiswa hilang. |
| `hard-negative-pilot-007` | hard-negative | pertahankan | `luar-topik` | Menanyakan perbaikan laptop. |
| `hard-negative-pilot-008` | hard-negative | pertahankan | `informasi-institusi` | Menanyakan kanal berita kegiatan Polinema. |
| `ambiguous-pilot-001` | ambiguous | klarifikasi | `clarification_required` | Objek syarat belum disebutkan. |
| `ambiguous-pilot-002` | ambiguous | klarifikasi | `clarification_required` | Kegiatan jadwal belum disebutkan. |
| `ambiguous-pilot-003` | ambiguous | klarifikasi | `clarification_required` | Urusan atau dokumen belum disebutkan. |
| `ambiguous-pilot-004` | ambiguous | klarifikasi | `clarification_required` | Program atau layanan belum disebutkan. |
| `ambiguous-pilot-005` | ambiguous | klarifikasi | `clarification_required` | Kegiatan atau program belum disebutkan. |
| `ambiguous-pilot-006` | ambiguous | klarifikasi | `clarification_required` | Jenis kerja sama belum disebutkan. |
| `ambiguous-pilot-007` | ambiguous | klarifikasi | `clarification_required` | Program yang dimaksud belum disebutkan. |
| `ambiguous-pilot-008` | ambiguous | tetapkan label | `profil-institusi` | Lokasi kampus termasuk informasi umum institusi. |

---

# A. Hard-negative

## HN-001, `hard-negative-pilot-001`

> Saya mahasiswa Teknik Informatika di Polinema. Jadwal kuliah semester saya
> dilihat di mana?

| Bagian | Isi |
|---|---|
| Label usulan | `akademik` |
| Label mudah tertukar | `program-studi` |
| Gaya | semi-formal |
| Fokus review | Apakah permintaan utama adalah jadwal kuliah, bukan program studi? |

### Keputusan manusia

- [x] `pertahankan`
- [ ] `ubah label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Label final:** `akademik`
- **Alasan manusia:** karena di penjelasan labelnya ini ada jadwalnya.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `program-studi`
- Confidence: `0.4111`
- Status terhadap label usulan: salah

</details>

---

## HN-002, `hard-negative-pilot-002`

> Kapan pendaftaran mahasiswa baru Polinema dibuka?

| Bagian | Isi |
|---|---|
| Label usulan | `calon-mahasiswa` |
| Label mudah tertukar | `akademik` |
| Gaya | formal |
| Fokus review | Apakah kata “kapan” mengubahnya menjadi akademik, atau tetap pendaftaran? |

### Keputusan manusia

- [x] `pertahankan`
- [ ] `ubah label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Label final:** `calon-mahasiswa`
- **Alasan manusia:** karena pertanyaan ini menanyakan kapan pendaftaran dibuka, jadi tetap masuk ke calon mahasiswa.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `calon-mahasiswa`
- Confidence: `0.9790`
- Status terhadap label usulan: benar

</details>

---

## HN-003, `hard-negative-pilot-003`

> Saya mau ikut UKM, bagaimana cara mendaftarnya?

| Bagian | Isi |
|---|---|
| Label usulan | `kehidupan-kampus` |
| Label mudah tertukar | `calon-mahasiswa` |
| Gaya | sehari-hari |
| Fokus review | Apakah “mendaftar” merujuk ke UKM, bukan menjadi mahasiswa baru? |

### Keputusan manusia

- [x] `pertahankan`
- [ ] `ubah label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Label final:** `kehidupan-kampus`
- **Alasan manusia:** karena pertanyaan ini menanyakan cara mendaftar UKM, jadi tetap masuk ke kehidupan kampus.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `calon-mahasiswa`
- Confidence: `0.9593`
- Status terhadap label usulan: salah

</details>

---

## HN-004, `hard-negative-pilot-004`

> Saya perlu mengubah data mahasiswa. Mengurusnya melalui bagian mana?

| Bagian | Isi |
|---|---|
| Label usulan | `layanan-kampus` |
| Label mudah tertukar | `akademik` |
| Gaya | formal |
| Fokus review | Apakah ini meminta layanan administrasi, bukan informasi akademik? |

### Keputusan manusia

- [x] `pertahankan`
- [ ] `ubah label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Label final:** `layanan-kampus`
- **Alasan manusia:** karena pertanyaan ini menanyakan bagian mana yang mengurus data mahasiswa, jadi tetap masuk ke layanan kampus.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `akademik`
- Confidence: `0.3271`
- Status terhadap label usulan: salah

</details>

---

## HN-005, `hard-negative-pilot-005`

> Polinema bekerja sama dengan perusahaan mana untuk kegiatan magang?

| Bagian | Isi |
|---|---|
| Label usulan | `informasi-institusi` |
| Label mudah tertukar | `kehidupan-kampus` |
| Gaya | formal |
| Fokus review | Apakah inti pertanyaan adalah kerja sama institusi, bukan pengalaman mahasiswa? |

### Keputusan manusia

- [x] `pertahankan`
- [ ] `ubah label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Label final:** `informasi-institusi`
- **Alasan manusia:** karena pertanyaan ini menanyakan kerja sama Polinema dengan perusahaan untuk kegiatan magang, jadi tetap masuk ke informasi institusi.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `informasi-institusi`
- Confidence: `0.2448`
- Status terhadap label usulan: benar

</details>

---

## HN-006, `hard-negative-pilot-006`

> Di mana saya mengurus kartu mahasiswa yang hilang?

| Bagian | Isi |
|---|---|
| Label usulan | `layanan-kampus` |
| Label mudah tertukar | `kehidupan-kampus` |
| Gaya | telegraphic |
| Fokus review | Apakah pengurusan kartu hilang merupakan layanan administrasi? |

### Keputusan manusia

- [x] `pertahankan`
- [ ] `ubah label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Label final:** `layanan-kampus`
- **Alasan manusia:** karena pertanyaan ini menanyakan tempat mengurus kartu mahasiswa yang hilang, jadi tetap masuk ke layanan kampus.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `kehidupan-kampus`
- Confidence: `0.1572`
- Status terhadap label usulan: salah

</details>

---

## HN-007, `hard-negative-pilot-007`

> Saya kuliah di Polinema dan laptop saya rusak. Apakah jurusan informatika
> bisa memperbaikinya?

| Bagian | Isi |
|---|---|
| Label usulan | `luar-topik` |
| Label mudah tertukar | `program-studi` |
| Gaya | sehari-hari |
| Fokus review | Apakah permintaan perbaikan laptop berada di luar domain, meski menyebut jurusan? |

### Keputusan manusia

- [x] `pertahankan`
- [ ] `ubah label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Label final:** `luar-topik`
- **Alasan manusia:** karena pertanyaan ini menanyakan perbaikan laptop, jadi tetap masuk ke luar topik.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `akademik`
- Confidence: `0.3325`
- Status terhadap label usulan: salah

</details>

---

## HN-008, `hard-negative-pilot-008`

> Di mana saya membaca berita terbaru tentang kegiatan Polinema?

| Bagian | Isi |
|---|---|
| Label usulan | `informasi-institusi` |
| Label mudah tertukar | `kehidupan-kampus` |
| Gaya | semi-formal |
| Fokus review | Apakah berita kegiatan termasuk informasi kelembagaan, bukan kegiatan mahasiswa? |

### Keputusan manusia

- [x] `pertahankan`
- [ ] `ubah label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Label final:** `informasi-institusi`
- **Alasan manusia:** karena pertanyaan ini menanyakan tempat membaca berita kegiatan Polinema, jadi tetap masuk ke informasi institusi.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `akademik`
- Confidence: `0.2883`
- Status terhadap label usulan: salah

</details>

---

# B. Ambiguous

> Untuk kelompok ini, pertanyaan awal memang tidak memiliki konteks cukup.
> Fokus utama review adalah memastikan bahwa respons yang tepat adalah meminta
> klarifikasi, bukan memaksa label.

## AM-001, `ambiguous-pilot-001`

> Syaratnya apa saja?

| Bagian | Isi |
|---|---|
| Kandidat label | `calon-mahasiswa`, `akademik` |
| Alasan ambigu | Objek syarat tidak disebutkan |
| Resolusi usulan | `clarification_required` |
| Fokus review | Apakah chatbot perlu bertanya “Syarat untuk keperluan apa?” |

### Keputusan manusia

- [x] `klarifikasi`
- [ ] `tetapkan label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Respons klarifikasi atau label final:** Syarat untuk keperluan apa, pendaftaran mahasiswa baru atau urusan akademik?
- **Alasan manusia:** Karena masih belum jelas syarat apa yang dimaksud oleh pengguna, sehingga perlu klarifikasi lebih lanjut.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `luar-topik`
- Confidence: `0.2121`
- Candidate hit: tidak

</details>

---

## AM-002, `ambiguous-pilot-002`

> Jadwalnya kapan?

| Bagian | Isi |
|---|---|
| Kandidat label | `akademik`, `calon-mahasiswa` |
| Alasan ambigu | Kegiatan atau jadwal tidak disebutkan |
| Resolusi usulan | `clarification_required` |
| Fokus review | Apakah chatbot perlu menanyakan jadwal apa yang dimaksud? |

### Keputusan manusia

- [x] `klarifikasi`
- [ ] `tetapkan label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Respons klarifikasi atau label final:** Jadwal kegiatan apa yang ingin diketahui?
- **Alasan manusia:** Karena pertanyaan ini tidak menyebutkan jadwal untuk kegiatan apa, sehingga perlu klarifikasi lebih lanjut.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `akademik`
- Confidence: `0.5281`
- Candidate hit: ya

</details>

---

## AM-003, `ambiguous-pilot-003`

> Bisa mengurusnya di mana?

| Bagian | Isi |
|---|---|
| Kandidat label | `layanan-kampus`, `akademik` |
| Alasan ambigu | Urusan atau dokumen tidak disebutkan |
| Resolusi usulan | `clarification_required` |
| Fokus review | Apakah chatbot perlu menanyakan urusan apa yang hendak diurus? |

### Keputusan manusia

- [x] `klarifikasi`
- [ ] `tetapkan label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Respons klarifikasi atau label final:** Urusan atau dokumen apa yang ingin diurus?
- **Alasan manusia:** Karena pertanyaan ini tidak menyebutkan urusan atau dokumen apa yang ingin diurus, sehingga perlu klarifikasi lebih lanjut.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `layanan-kampus`
- Confidence: `0.3731`
- Candidate hit: ya

</details>

---

## AM-004, `ambiguous-pilot-004`

> Yang untuk mahasiswa baru itu bagaimana?

| Bagian | Isi |
|---|---|
| Kandidat label | `calon-mahasiswa`, `kehidupan-kampus` |
| Alasan ambigu | Program atau layanan tidak disebutkan |
| Resolusi usulan | `clarification_required` |
| Fokus review | Apakah chatbot perlu menanyakan program atau layanan yang dimaksud? |

### Keputusan manusia

- [x] `klarifikasi`
- [ ] `tetapkan label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Respons klarifikasi atau label final:** Program atau layanan apa untuk mahasiswa baru yang ingin diketahui?
- **Alasan manusia:** Karena pertanyaan ini tidak menyebutkan program atau layanan apa yang dimaksud untuk mahasiswa baru, sehingga perlu klarifikasi lebih lanjut.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `calon-mahasiswa`
- Confidence: `0.8611`
- Candidate hit: ya

</details>

---

## AM-005, `ambiguous-pilot-005`

> Ada yang bisa diikuti mahasiswa?

| Bagian | Isi |
|---|---|
| Kandidat label | `kehidupan-kampus`, `program-studi` |
| Alasan ambigu | Kegiatan atau program tidak disebutkan |
| Resolusi usulan | `clarification_required` |
| Fokus review | Apakah yang dimaksud UKM, organisasi, atau program studi? |

### Keputusan manusia

- [x] `klarifikasi`
- [ ] `tetapkan label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Respons klarifikasi atau label final:** Kegiatan atau program apa yang ingin diikuti?
- **Alasan manusia:** Karena pertanyaan ini tidak menyebutkan kegiatan atau program apa yang bisa diikuti mahasiswa, sehingga perlu klarifikasi lebih lanjut.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `calon-mahasiswa`
- Confidence: `0.6965`
- Candidate hit: tidak

</details>

---

## AM-006, `ambiguous-pilot-006`

> Kerja samanya dengan siapa?

| Bagian | Isi |
|---|---|
| Kandidat label | `informasi-institusi`, `program-studi` |
| Alasan ambigu | Jenis kerja sama dan konteks tidak disebutkan |
| Resolusi usulan | `clarification_required` |
| Fokus review | Apakah chatbot perlu menanyakan kerja sama yang dimaksud? |

### Keputusan manusia

- [x] `klarifikasi`
- [ ] `tetapkan label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Respons klarifikasi atau label final:** Kerja sama yang dimaksud dalam bidang apa?
- **Alasan manusia:** Karena pertanyaan ini tidak menyebutkan jenis kerja sama atau konteksnya, sehingga perlu klarifikasi lebih lanjut.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `calon-mahasiswa`
- Confidence: `0.0820`
- Candidate hit: tidak

</details>

---

## AM-007, `ambiguous-pilot-007`

> Programnya ada yang malam?

| Bagian | Isi |
|---|---|
| Kandidat label | `program-studi`, `akademik` |
| Alasan ambigu | Program studi atau program akademik tidak disebutkan |
| Resolusi usulan | `clarification_required` |
| Fokus review | Apakah chatbot perlu menanyakan program yang dimaksud? |

### Keputusan manusia

- [x] `klarifikasi`
- [ ] `tetapkan label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Respons klarifikasi atau label final:** Program studi atau program akademik apa yang dimaksud?
- **Alasan manusia:** Karena pertanyaan ini tidak menjelaskan program apa yang dimaksud, yaitu program studi atau program akademik, sehingga perlu klarifikasi lebih lanjut.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `program-studi`
- Confidence: `0.1808`
- Candidate hit: ya

</details>

---

## AM-008, `ambiguous-pilot-008`

> Kampusnya di mana?

| Bagian | Isi |
|---|---|
| Kandidat label | `profil-institusi`, `kehidupan-kampus` |
| Alasan ambigu | Kampus atau lokasi fasilitas tidak disebutkan |
| Resolusi usulan | `clarification_required` |
| Fokus review | Apakah chatbot perlu menanyakan lokasi kampus atau fasilitas? |

### Keputusan manusia

- [ ] `klarifikasi`
- [x] `tetapkan label`
- [ ] `tulis ulang`
- [ ] `hapus`

- **Respons klarifikasi atau label final:** Ini menggunakan label `profil-institusi` karena pertanyaan ini menanyakan lokasi kampus Polinema, yang termasuk dalam identitas dan informasi umum institusi.
- **Alasan manusia:** Karena pertanyaan ini menanyakan lokasi kampus Polinema, maka label yang tepat adalah `profil-institusi`.
- **Catatan perbaikan:** Tidak ada.

<details>
<summary>Buka prediksi Laya setelah keputusan manusia</summary>

- Prediksi: `kehidupan-kampus`
- Confidence: `0.5918`
- Candidate hit: ya

</details>

---

## Catatan reviewer umum

- **Apakah definisi `hard-negative` sudah tepat?**
- **Hard-negative mana yang perlu ditulis ulang?**
- **Apakah semua `ambiguous` memang perlu klarifikasi?**
- **Format klarifikasi seperti apa yang paling natural?**
- **Apakah ada label taxonomy-v1 yang masih tumpang tindih?**

**Catatan umum:**


## Status review

- [x] Semua hard-negative sudah direview
- [x] Semua ambiguous sudah direview
- [x] Keputusan sudah dipindahkan ke `batch-2-human-review.json`
- [x] Dataset dan evaluasi sudah dijalankan ulang

## Hasil evaluasi setelah review manusia

| Pemeriksaan | Hasil | Cara membaca |
|---|---:|---|
| Hard-negative | 2/8, atau 25% | Akurasi terhadap delapan label final manusia |
| Ambiguous candidate hit | 5/8, atau 62,5% | Bukan akurasi; hanya prediksi berada dalam kandidat awal |
| Ambiguous perlu klarifikasi | 7/8 | Keputusan manusia, bukan keluaran klarifikasi Laya |
| AM-008 label `profil-institusi` | 0/1 cocok | Laya memilih `kehidupan-kampus` |

> Endpoint `choice` selalu memilih satu label. Karena itu, tujuh item yang
> diputuskan `klarifikasi` belum menguji apakah model benar-benar meminta
> klarifikasi. Perilaku tersebut memerlukan kebijakan output atau threshold
> tersendiri. Hasil ini tetap eksploratori dan bukan evaluasi final.

Detail mesin tersimpan di `batch-2-laya-results.json` dan
`batch-2-validation-report.json`.
