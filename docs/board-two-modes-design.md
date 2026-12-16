# Desain Dua Mode Board Review

## Ringkasan

Board review punya dua mode dengan tujuan berbeda. Keduanya dibaca manusia
peneliti, jadi mode harus terlihat jelas tanpa perlu menjelaskan.

| Mode | Nama | Untuk siapa | Bisa ubah data |
|---|---|---|---|
| Mode review | `Review` | Peneliti yang sedang memutuskan | Ya |
| Mode data | `Data` | Peneliti yang sedang membaca hasil jadi | Tidak |

Mode `Data` menampilkan isi final `data.json` per batch: pertanyaan, label,
group, gaya, pengalih, dan knowledge yang menjawab. Mode ini read-only, jadi
kartu sumber, kolom catatan, dan tombol simpan tidak muncul sama sekali.

## Nama mode

`Review` dan `Data` dipilih karena:

- `Review` menjelaskan apa yang sedang terjadi: ada usulan reviewer yang
  perlu dipilih.
- `Data` menjelaskan apa yang sedang dilihat: isi final yang sudah jadi,
  seperti `data.json`.
- Keduanya satu kata, dalam bahasa yang sama, dan tidak menyiratkan
  hierarki.

Alternatif yang ditolak:

- `Kandidat` dan `Final`. Menarik secara data, tapi `Final` tidak benar
  karena batch-002 masih berstatus `candidate_pending_quality_review` dan
  belum dibekukan.
- `Aktif` dan `Arsip`. `Arsip` menyiratkan nilai yang lebih rendah, padahal
  mode `Data` justru lebih berguna untuk memeriksa hasil akhir.
- `Review` dan `Ringkas`. `Ringkas` salah, karena mode ini justru menampilkan
  lebih banyak, bukan lebih sedikit.

## Sumber riset

| Sumber | Yang diambil |
|---|---|
| Nielsen Norman Group, "Modes in User Interfaces" | Mode switch harus punya minimal dua penanda visual. Warna saja tidak cukup. Komponen yang hanya ada di satu mode sebaiknya dibedakan secara struktural, bukan dinonaktifkan saja |
| W3C WCAG 2.1, SC 1.4.1 Use of Color | Warna tidak boleh satu-satunya pembawa informasi. Warna dengan beda terang-gelap minimal 3:1 boleh dihitung sebagai pembeda tambahan |
| Material Design 3, Segmented button | Segmented button untuk memilih dua sampai lima opsi. Single select, satu aktif pada satu waktu |
| W3C ARIA Authoring Practices, Keyboard Interface | Roving tabindex untuk daftar, supaya satu Tab stop untuk seluruh daftar |
| Carbon Design System, Banner | Banner bersifat persistent dan nonmodal. Satu banner saja per halaman |
| Vercel Geist, JSON View | Tree JSON yang bisa dibuka-tutup, dengan pencarian dan navigasi keyboard |
| W3C WCAG 2.1, SC 1.4.11 Non-text Contrast | Batas kontras non-teks 3:1 untuk batas komponen dan indicator |

## Temuan yang membentuk desain

**Mode switch bisa menimbulkan mode slip.** Menurut NN/G, kesalahan paling
berbahaya adalah user tidak tahu mode aktif mana. Rekomendasi mereka: minimal dua
penanda visual sekaligus.

Dari situ lahir aturan:

1. Pindah mode mengubah **aksen warna** seluruh aplikasi. Mode `Review`
   memakai aksen biru, mode `Data` memakai aksen hijau. Hijau dipilih karena
   warna itu sudah dipakai di board untuk "terdukung" dan "terima", jadi
   maknanya konsisten dengan isi yang ditampilkan.
2. Pindah mode mengubah **pita mode** di bawah topbar. Pita ini bukan
   dekorasi, dia menyatakan mode aktif secara tekstual.
3. Konten panggung **berbeda bentuk**, bukan hanya beda isi. Mode `Review`
   punya kartu sumber dan kolom catatan. Mode `Data` punya panel data dan
   panel knowledge. Tidak ada tombol yang_enabled di mode yang salah.
4. Judul dokumen browser berubah, jadi tab browser dan screenshot jelas
   menunjukkan mode aktif.

**Warna saja tidak boleh jadi penanda.** Makanya pita mode punya teks, dan
tombol mode punya label yang ditulis, bukan cuma ikon.

## Bentuk mode Data

Mode `Data` menjawab pertanyaan: "batch ini sudah jadi apa?"

Layout dua kolom, mengikuti pola master-detail yang dipakai panel knowledge
yang sudah ada:

```text
+---------------------------------------------------+
| Pita mode: Data siap dibaca. Tidak ada yang bisa    |
| diubah di mode ini.                                |
+---------------------------------------------------+
| Pertanyaan, label, group, gaya, pengalih           |  kiri
| (dibaca dari data.json, bukan dari reviewer)        |
|                                                    |
| Knowledge yang menjawab: judul, ringkasan, isi      |
+---------------------------------------------------+
| Pratinjau knowledge lengkap, bisa dibandingkan     |  kanan
| dengan knowledge lain                               |
+---------------------------------------------------+
```

Kolom kiri berisi:

- Pertanyaan dalam huruf besar, sama seperti mode `Review`, supaya mata
  langsung ke subjek.
- Baris fakta: label, group, gaya, mudah tertukar, ID item.
- Judul knowledge yang menjawab beserta ringkasannya.
- Tombol `Cek knowledge` yang membuka panel knowledge yang sudah ada, dengan
  kata kunci dari pertanyaan.

Kolom kanan berisi pratinjau knowledge penuh, dengan isi, sumber, dan tanggal
pemeriksaan. Dua dokumen bisa dibandingkan seperti di mode `Review`.

Yang **tidak** ada di mode `Data`:

- Kartu sumber Gen, R1, R2
- Kolom catatan
- Baris progres dan tombol `Lanjut yang belum`
- Filter "sumber dipilih" dan tab "Belum"
- Tombol buka kunci

Mode ini murni baca. Kalau ada klik, hasilnya hanya membuka sesuatu, tidak
pernah menulis.

## Aturan batch yang belum siap

Mode `Data` hanya menampilkan batch yang keputusannya sudah final dan sudah
sinkron dengan `data.json`. Kalau belum, batch itu tidak muncul di pilihan
mode `Data`.

Alasannya: mode `Data` menampilkan `data.json` sebagai hasil final. Kalau
keputusan peneliti belum diterapkan ke `data.json`, yang tampil bukan hasil
final, tapi data mentah yang belum pernah disetujui.

Dua syarat harus terpenuhi:

1. Semua item punya keputusan.
2. Tidak ada selisih antara keputusan final dan `data.json`.

### Rekonsiliasi batch-001

Batch-001 punya riwayat review yang terbelah di beberapa format. Semuanya
harus digabung, tidak boleh salah satu menggantikan yang lain.

| Sumber | Isi | Jumlah |
|---|---|---|
| `reviews/human.md` | kolom keputusan pada lembar review lama | 71 item |
| `reviews/human.json` | 9 keputusan yang dicatat peneliti pada 2026-11-18 | 9 item |
| `reviews/board-decisions.json` | keputusan yang dikumpulkan lewat board | 9 item |

Tujuh puluh satu item punya keputusan di `human.md`, dan sembilan item sisanya
sudah diputuskan peneliti lewat board. Jadi totalnya 80 dari 80, dan item
`059` sudah `accept` dengan catatan duplikat.

Kesembilan item itu persis sama dengan sembilan baris yang masih ditandai
`Belum` di `human.md`, yaitu `009`, `013`, `029`, `034`, `059`, `063`, `065`,
`066`, dan `067`. Alasannya sama untuk semua: teks item diganti setelah
review 2026-11-18, jadi butuh review ulang. Review ulang itu sudah dilakukan
dan tercatat di `board-decisions.json`.

Kalau review ulang belum dilakukan, item `059` akan terlihat selisih:
`human.json` berisi "Lulusan SMK bisa memilih jalur masuk Polinema yang
mana?", sedangkan `data.json` berisi "Jalur masuk mana yang memakai hasil
UTBK?". Teks yang dipakai di `data.json` sekarang sudah sesuai dengan
keputusan peneliti, dan `knowledge/pendaftaran/jalur-masuk.json` memuat
SNBT berbasis UTBK, jadi item ini tetap terdukung knowledge.

Jadi **kedua batch sudah siap** untuk mode `Data`: batch-001 dan batch-002,
masing-masing 80 dari 80, tanpa selisih.

Perubahan ini juga memperbarui metadata `data.json` batch-002, yang sebelumnya
masih `candidate_pending_quality_review` padahal review-nya sudah selesai.
Sekarang keduanya `candidate_quality_reviewed_pending_freeze` dengan
`validated_by_human: true`. Isi item tidak berubah, hanya metadata.

Konsekuensi yang perlu disepakati: `data.json` tidak boleh diubah tanpa
persetujuan peneliti. Kalau ada selisih, perbaikannya lewat proses review,
bukan lewat penulisan langsung.

### Cara menentukan keputusan mana yang dipakai

`src/lib/human-decisions.ts` menggabungkan tiga sumber dengan aturan ini:

1. `board-decisions.json` menang per item, karena itu keputusan yang paling
   baru dan paling dekat dengan peneliti.
2. `human.json` mengisi item yang belum ada di board.
3. `human.md` mengisi sisanya, dan juga menandai item yang belum diputuskan.

Semua sumber digabung. Kalau salah satu diganti, keputusan yang sudah ada
di sumber lain tidak boleh hilang dari layar.

Item yang ditandai `Belum` di `human.md` tetap dihitung sebagai belum
diputuskan kalau memang belum ada keputusannya di sumber lain. Kalau sudah
ada di `board-decisions.json`, item itu dihitung sudah diputuskan.

## Pembeda visual

| Unsur | Mode `Review` | Mode `Data` |
|---|---|---|
| Aksen | Biru `#0b5fa5` | Hijau `#14663e` |
| Pita mode | Biru | Hijau |
| Judul browser | `Review dataset, batch-002` | `Data final, batch-002` |
| Isi panggung | Kartu sumber + catatan | Fakta + knowledge |
| Antrean | Ada, dengan status pilihan | Ada, lebih tipis, tanpa status pilihan |
| Progress "belum" | Ada | Tidak ada |
| Panel knowledge | Tombol `Cek knowledge` | knowledge terbuka sebagai default |

Hijau dan biru dipilih karena keduanya sudah ada di palet board. Hijau sudah
dipakai untuk badge "terdukung" dan "dipilih", jadi maknanya tidak bentrok.

## Aturan responsif

Mode `Data` mengikuti aturan yang sudah dipakai board:

| Lebar | Bentuk |
|---|---|
| Lebih dari 1120px | Dua kolom, pratinjau di kanan |
| 900 sampai 1120px | Dua kolom, pratinjau lebih sempit |
| Kurang dari 900px | Satu kolom, daftar dan pratinjau bergantian lewat tab |
| Kurang dari 760px | Satu kolom, tombol dan input lebih besar, tinggi minimum 44px |

Tidak ada scroll halaman di mode mana pun. Tinggi aplikasi dikunci ke viewport,
seperti mode `Review` sekarang.

## Keyboard

| Tombol | Fungsi |
|---|---|
| `M` | Pindah mode |
| `1` sampai `3` | Pilih sumber, hanya di mode `Review` |
| `N` | Lanjut ke item yang belum diputuskan, hanya di mode `Review` |
| `C` | Buka panel knowledge, di kedua mode |
| `PgUp` `PgDn` atau `k` `j` | Pindah item |
| `?` | Bantuan |

Pintasan yang tidak berlaku di mode aktif harus dinonaktifkan, bukan
dijalankan diam-diam. Kalau `N` ditekan di mode `Data`, tidak ada yang
terjadi, dan bantuan menyebutnya.

## Aksesibilitas

- Pita mode memakai `role="status"` supaya pembaca layar mengumumkan
  perpindahan mode.
- Kontrol mode pakai `role="radiogroup"` dengan `aria-checked`, sesuai pola
  segmented button Material.
- Pita mode bukan satu-satunya penanda. Warna, teks pita, dan judul browser
  membedakan mode secara redundan.
- Fokus keyboard pada daftar memakai pola roving tabindex: satu `tabindex="0"`
  pada baris aktif, sisanya `-1`.
- Semua kontrol punya `title` yang menjelaskan apa akibatnya.
- Kontras aksen terhadap teks exceeds 4.5:1 di kedua tema terang dan gelap.

## Yang perlu diuji setelah dibangun

1. Beralih mode 20 kali tanpa salah paham mode aktif.
2. Mode `Data` di 1920x1080, 1366x768, 1280x720, 1024x768, dan 760x768.
3. Mode `Data` dengan tema gelap.
4. Keyboard penuh tanpa mouse.
5. Mode `Data` tidak menulis apa pun ke `reviews/`.
6. Batch-001 dan batch-002 sama-sama muncul di mode `Data`.
7. Kembali ke mode `Review` dari mode `Data`: hanya satu panel isi yang
   boleh tampil, dan semua kontrol review harus kembali.

## Temuan saat dibangun

**Panel lama harus disembunyikan, bukan hanya panel baru yang
ditampilkan.** Versi pertama pada tiap render hanya menyembunyikan panel
yang sedang tidak dipakai. Akibatnya, setelah ke mode `Data` lalu kembali
ke mode `Review`, kedua panel tampil bersamaan dan layar terbaca seperti
dua mode sekaligus. Yang benar: satu fungsi yang mengembalikan bentuk
panggung sesuai mode aktif, dipanggil di awal setiap render.

**Kontrol yang disembunyikan di satu mode harus dikembalikan di mode
lain.** Tombol Filter, tombol Reviewer, dan bar progres disembunyikan di
mode `Data`. Kalau tidak dikembalikan, mode `Review` jadi kehilangan
alat yang biasa dipakai.

**Saringan mode `Data` tidak boleh bocor ke mode `Review`.** Kata kunci
pencarian dan pilihan label di mode `Data` dikosongkan saat mode diganti,
supaya yang terbaca di kotak saringan sama dengan yang sedang difilter.

**Pusat penataan yang meluber harus diukur.** `justify-content: center`
pada panel yang isinya lebih tinggi dari ruangnya membuat baris paling atas
keluar dari panel dan terpotong. Di 760px baris metadata item `Review`
terpotong jadi hanya setengah terbaca. Pusatan diganti margin otomatis
pada anak pertama.

## Risiko

**Mode `Data` bisa disalahartikan sebagai data training.** Batch-002 masih
berstatus `candidate_pending_quality_review`. Jadi label di mode `Data` adalah
label yang sudah disetujui peneliti, bukan label dataset final yang dibekukan.
Pita mode harus menyebut ini.

**Menyembunyikan mode `Review` untuk batch yang belum siap bisa membingungkan.**
Jadi mode `Data` hanya menampilkan batch yang siap, dan pilihan mode
menjelaskan kenapa sebuah batch tidak muncul.

**Dua mode dengan warna berbeda bisa terasa seperti dua aplikasi.**
Karena itu pita mode selalu ada, dan isinya menyatakan mode aktif dalam
bahasa yang jelas.
