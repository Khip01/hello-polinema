# Playbook Desain UI untuk Alat Review Data

Dokumen ini menyimpan pengetahuan desain yang dipakai untuk membangun
review board dataset. Tujuannya agar keputusan dan alasannya tidak hilang
saat konteks percakapan terpangkas. Setiap kali ada eksplorasi desain baru,
tambahkan temuannya di sini.

Ditulis untuk agen berikutnya, bukan untuk pengguna akhir.

## Masalah yang harus dijawab

Owner adalah peneliti skripsi, bukan developer. Ia menilai dari screenshot,
bukan dari kode. Kritiknya yang membentuk seluruh arah desain:

1. Isi item yang sedang direview harus jadi fokus, bukan metadata atau panel.
2. Delapan puluh item tidak boleh dikerjakan dengan menggulir halaman panjang.
3. Perpindahan antar item harus jelas, dengan konteks posisi.
4. Panel samping yang ikut menggulir adalah beban, bukan bantuan.
5. Navigasi dan panel tidak boleh memakan ruang yang dipakai item.
6. Layar lebar harus terpakai, bukan menyisakan kolom sempit.
7. Tidak boleh ada kalimat yang hanya mengulang keadaan.

## Prinsip yang terbukti

### Satu item fokus, satu keputusan per layar

Ini pola labeling stream dari Label Studio. Satu pertanyaan mengisi layar,
pilihan sumber di bawahnya, satu aksi memindahkan ke item berikutnya. Tidak
ada daftar kartu bertumpuk yang memaksa mata memilih.

Yang membuatnya bekerja bukan hanya satu item per layar, tapi kombinasi:

- Posisi selalu terlihat, misalnya `13 / 80 113`, angka besar dulu baru
  total, dengan id item di sebelahnya.
- Pilihan sumber langsung memindahkan ke item berikutnya yang belum
  diputuskan. Satu klik menyelesaikan dua hal.
- Undo tersedia sesaat sesudahnya, jadi keputusan cepat tidak terasa final.

### Keyboard sebagai jalur utama, bukan tambahan

Pola dari hotkeys Label Studio: angka memilih opsi. Di sini `1` `2` `3`
memilih Gen, R1, R2 lalu lanjut. `0` mengosongkan pilihan item saat ini tanpa
pindah item. Panah kiri kanan pindah item. `N` melompat ke item yang belum
diputuskan.

Alasannya bukan sekadar kecepatan. Review 80 item dengan mouse berarti 80
kali menggeser tangan ke target yang berbeda. Dengan angka, tangan tetap di
posisi yang sama.

Penting: pintasan harus punya padanan visual. Tooltip dan baris bantuan di
bawah menjelaskan, dan setiap kartu punya nomor kecil di sudut. Jangan
sembunyikan satu-satunya cara memakai tombol.

### Antrean sebagai peta, bukan daftar isi

Antrean di kiri memakai pola file list GitHub PR review. Isinya hanya nomor,
id pendek, potongan teks, dan penanda pilihan. Tidak ada metadata lain.

Kuncinya: baris antrean harus terasa seperti peta posisi, bukan tempat
membaca. Kalau satu baris butuh dua baris teks, antrean akan berubah jadi
tabel dan kembali ke masalah awal.

Strip titik di bawah berfungsi sebagai peta yang lebih padat untuk lompat
jauh. Di layar sempit strip ini dibuang, karena 80 titik tidak terbaca dan
posisi sudah diwakili angka di bar atas.

### Kepadatan informasi harus berbeda antar lapisan

Ini pelajaran mahal. Percobaan pertama memakai satu tabel lebar HTML dengan
semua kolom sekaligus. Hasilnya kolom sempit dan mata harus melompat.

Yang benar adalah tiga lapisan dengan kepadatan berbeda:

| Lapisan | Isi | Kepadatan |
|---|---|---|
| Bar atas | posisi, batch, progres, tombol alat | sangat rendah, 44px |
| Panggung | satu pertanyaan, pilihan sumber, catatan | tinggi, teks besar |
| Antrean | nomor, id, potongan teks, penanda | sedang, satu baris |

Kalau lapisan atas ikut padat, ruang item habis. Kalau lapisan antrean ikut
padat, ia berhenti jadi peta.

### Mode ringkas saat semua sumber sepakat

Sebagian besar item punya hasil yang sama di semua reviewer. Menampilkan
tiga kartu besar berisi hal yang sama adalah pemborosan.

Yang dipakai: deteksi bahwa semua sumber menghasilkan data identik, lalu
turunkan tampilan ke satu baris pilihan yang ringkas dengan satu kalimat
pengantar. Pertanyaan tetap besar, karena itu yang dibaca.

Peringatan penting: jangan pakai mode ringkas kalau ada reviewer yang
meminta keputusan peneliti. Kasus ini pernah lolos dan menghasilkan banner
"semua sumber sama" di item yang justru butuh perhatian. Deteksi kesamaan
harus memeriksa keputusan, bukan hanya nilai field.

### Jangan tampilkan kalimat yang mengulang kepala kartu

Contoh yang dibuang:

- "Tidak ada perubahan dari data saat ini" saat kepala kartu sudah menulis
  "Terima".
- "Tetap seperti sekarang." pada kartu data saat ini.
- "Tanpa usulan reviewer" pada kartu data saat ini.
- "Klik untuk melompat ke item" pada tombol yang sudah bernama lompat.

Aturan praktis: kalau informasi yang sama sudah ada di tempat lain pada
layar yang sama, hapus. Kalau sebuah label butuh penjelasan panjang, ganti
labelnya, jangan tambah penjelasan.

### Ruang kosong di dalam kartu lebih buruk daripada ruang kosong di luar

Dua percobaan gagal:

1. Panel dipaksa setinggi layar, kartu diregang mengikuti. Hasilnya kartu
   berisi satu baris teks dengan lubang besar di bawahnya.
2. Panel dibuat setinggi konten lalu dipusatkan. Hasilnya rapi, tapi separuh
   layar jadi latar kosong.

Yang dipakai: panel setinggi panggung, isi dikelompokkan rapat sebagai satu
kesatuan, dan blok yang tinggal sedikit tidak dipaksa meregang. Ruang sisa
dibiarkan di luar panel. Mata membaca panel sebagai satu objek, bukan
sebagai wadah yang bocor.

### Lebar kartu dibatasi, bukan dibiarkan penuh

Di layar 1920, kartu selebar layar membuat baris teks terlalu panjang untuk
dibaca. Batas 1600px dengan pemusatan horizontal membuat lebar baris wajar
tanpa mengorbankan kesan lapang.

## Temuan riset dan sumbernya

| Pola | Sumber | Yang diambil |
|---|---|---|
| Labeling stream | https://labelstud.io/guide/labeling/ | satu task fokus, submit lalu lanjut, panel bisa dilipat, draf tersimpan otomatis |
| Hotkeys | https://labelstud.io/guide/hotkeys | penomoran opsi, satu tombol per label |
| PR review | https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request | daftar berkas di kiri, detail di kanan, navigasi cepat |
| Infinite scroll | https://www.nngroup.com/articles/infinite-scrolling-tips/ | untuk dataset besar, daftar tervirtualisasi atau paginasi lebih baik dari halaman panjang |
| Highlight kata kunci | https://alistapart.com/article/searchhighlight/ | sorot kata yang dicari agar mata tidak membaca seluruh teks |
| Modal vs nonmodal | https://www.nngroup.com/articles/modal-nonmodal-dialog/ | dialog memblokir, panel samping tidak; pilih sesuai kebutuhan konteks |
| Drawer | https://mobbin.com/glossary/drawer | drawer nonmodal memungkinkan interaksi dengan latar |
| Facet filter | https://www.nngroup.com/articles/filter-categories-values/ | kategori filter harus dapat diprediksi, tanpa jargon, dan diberi urutan |
| Empty state | https://www.nngroup.com/articles/empty-state-interface-design/ | sebutkan apa yang kosong, kenapa, dan apa langkah berikutnya |
| Visual hierarchy | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ | jarak antar kelompok membantu mata membaca struktur |

Catatan dari komentar A List Apart yang penting: highlight pada kata yang
sangat umum justru mengganggu bacaan. Karena itu sorotan harus halus,
terbatas pada potongan teks hasil pencarian, dan tidak diterapkan pada
seluruh dokumen panjang.

## Kesalahan yang sudah terbukti dan harus dihindari

1. Tabel lebar untuk 80 item. Kolom jadi sempit, mata melompat.
2. Panel samping permanen yang ikut menggulir bersama halaman.
3. Navbar tinggi yang memakan sepertiga layar untuk kontrol yang jarang
   dipakai.
4. Checkbox untuk pilihan yang harus tepat satu. Radio lebih jujur, dan
   visualnya bisa menandai kolom terpilih.
5. Tombol aksi massal seperti "terima semua". Itu mengundang rubber stamp.
6. Kalimat penjelas di setiap label.
7. Regenerasi dokumen dari markdown. JSON harus jadi sumber kebenaran,
   markdown turunannya.
8. Membaca hanya satu format berkas keputusan. Batch lama memakai format
   berbeda, dan hasilnya tampak seperti belum pernah direview.
9. Mengubah data keputusan saat menggulir. Penyimpanan harus atomik dan
   menyimpan cadangan.
10. Menyimpulkan "semua sama" dari nilai field saja, tanpa memeriksa apakah
    ada reviewer yang meminta keputusan.

## Cara bekerja dengan agen desain

Desainer dijalankan sebagai sesi terpisah dengan model yang punya
kemampuan vision. Pola yang terbukti:

1. Beri brief berisi kritik pengguna dalam kalimat aslinya. Jangan
   diterjemahkan menjadi istilah desain, karena nuansanya hilang.
2. Wajibkan minimal empat putaran: implementasi, screenshot, baca screenshot
   dengan vision, perbaiki, ulangi.
3. Setiap putaran memakai profil browser baru. Tema tersimpan di profil, dan
   profil yang dipakai ulang menghasilkan screenshot dengan tema berbeda
   dari yang diminta.
4. Wajibkan `--virtual-time-budget` yang cukup agar fetch selesai sebelum
   tangkapan layar.
5. Minta laporan yang memetakan setiap kritik pengguna ke solusinya. Ini
   memaksa desainer menjawab kritik, bukan hanya mempercantik.
6. Verifikasi sendiri setelah desainer selesai. Jangan percaya laporan tanpa
   memeriksa screenshot dan menjalankan uji interaksi.

## Verifikasi yang wajib

- Uji interaksi lewat protokol DevTools, bukan hanya melihat screenshot.
  Klik, pilih, simpan, filter, ganti batch, dan pastikan status tersimpan.
- Cek nol error di konsol.
- Cek tidak ada scroll horizontal di lebar mana pun.
- Cek mode terang dan gelap.
- Cek `data.json` tidak berubah.
- Jalankan typecheck.
- Pastikan tidak ada karakter em dash dan tidak ada emoji.

## Format bukti untuk bertanya ke agen

Owner sering ingin bertanya ke agen LLM tentang kecurigaannya, misalnya
"dua label ini memuat informasi yang sama, kenapa kedua reviewer setuju".
Aplikasi tidak memanggil LLM sendiri. Yang disediakan adalah tombol yang
menghasilkan teks ringkas dan bisa disalin.

Bentuk yang terbukti berguna, karena agen bisa menilai tanpa perlu membuka
berkas lain:

```
# Bukti review

Item: <id>
Pertanyaan: <teks pertanyaan>
Label: <label> | group: <group> | gaya: <style>
Grounding: <status> (<detail>)
Knowledge dipakai: <id, id>

## Keputusan reviewer
- R1 <identitas model> (<jenis review>): <keputusan>. <alasan>
- R2 <identitas model> (<jenis review>): <keputusan>. <alasan>

## Pencarian: <kata, kata, kata>
Hasil: <ringkasan jumlah, kata yang tidak ditemukan>

### <judul knowledge> (<label routing>)
<kutipan yang sedang dibuka>
```

Aturan isi:

- Sertakan identitas model reviewer, bukan hanya kodenya. Tanpa itu agen
  tidak bisa menilai apakah review itu self-check.
- Sertakan kata kunci yang dipakai. Tanpa itu agen tidak tahu apa yang
  sudah dicari dan bisa menyarankan hal yang sudah dilakukan.
- Nyatakan kata yang tidak ditemukan secara eksplisit. Itu sering justru
  inti kecurigaannya.
- Jangan sertakan seluruh isi knowledge. Cukup kutipan yang relevan dan id
  dokumennya.

## Mencari bukti di dalam item

Fitur pencarian knowledge punya pelajaran sendiri, karena tujuannya bukan
menemukan dokumen, tapi memverifikasi keputusan mesin.

### Ganti area, jangan tutupi panggung

Tiga arah dicoba dan dinilai:

| Arah | Hasil |
|---|---|
| Drawer kanan nonmodal | ditolak, menimpa kartu sumber di 1024 dan menyisakan kolom sempit untuk master detail |
| Overlay penuh layar | ditolak, memotong konteks pertanyaan, terasa seperti aplikasi kedua |
| Mode di dalam panggung | dipakai, pertanyaan tetap di atas, kartu sumber menyusut jadi strip keputusan, sisanya untuk daftar dan pratinjau |

Kuncinya: konteks yang dibutuhkan saat memeriksa bukti bukan hanya dokumen,
tapi pertanyaan dan keputusan reviewer. Jadi yang dipertahankan adalah
pertanyaan dan strip keputusan, bukan kartu sumber yang penuh.

Revisi kedua tidak mengubah arah ini, hanya memperbaiki proporsi. Semua
kontrol dipindah ke toolbar penuh lebar, daftar hasil mendapat seluruh sisa
tinggi, dan filter jadi popover. Pertanyaan dan strip keputusan tetap di
tempatnya.

### Bukti mesin bukan hasil pencarian

Dokumen yang dipakai mesin untuk menetapkan label harus selalu terlihat,
walaupun kata kunci pencarian tidak cocok dengannya.

Kasus nyata: pertanyaan "Polinema dipimpin oleh siapa" memakai knowledge
`profil-pimpinan`. Dokumen itu memuat "polinema" tetapi tidak memuat
"dipimpin", jadi pencarian ketat tidak pernah menemukannya dan pengguna
malah melihat dokumen yang salah. Tanpa bagian bukti terpisah, fitur ini
gagal pada tujuan utamanya.

Ukurannya di batch-002: dari 70 item yang punya knowledge, 8 item (11 persen)
tidak menemukan knowledge-nya lewat kata kunci otomatis. Angka itu diukur
dengan menjalankan pencarian memakai `search_keywords` tiap item dan
memeriksa apakah `grounding.knowledge_ids` muncul di hasil. Artinya sekitar
satu dari sembilan item akan menyesatkan tanpa bagian pinned.

Yang lebih penting: tujuh dari delapan item itu berstatus `grounded`, artinya
mesin menyatakan labelnya didukung knowledge, tetapi pencarian kata kunci
tidak menemukan dokumen pendukungnya. Kalau peneliti hanya mengandalkan
pencarian kata kunci, ia akan salah menyimpulkan bahwa tujuh item yang
sebenarnya terdukung justru tidak terdukung. Ini alasan kuat mengapa bukti
mesin harus dipisahkan dari hasil pencarian, bukan hanya diurutkan di atasnya.

Karena itu API mengembalikan `pinned` terpisah dari `hits`, dan antarmuka
menampilkannya sebagai bagian sendiri di atas hasil.

### Angka facet harus menjawab pertanyaan yang benar

Angka pada pilihan filter harus berarti "berapa hasil kalau saya pilih ini",
bukan "berapa dokumen di korpus dengan label ini". Yang kedua terlihat mirip
tapi menyesatkan begitu ada kata kunci.

Implementasi: urutkan dulu berdasarkan kata kunci, hitung facet dari hasil
itu, baru terapkan filter facet ke daftar akhir. Dengan begitu angka dan
hasil selalu cocok.

Satu jebakan: kalau daftar pilihan facet diambil dari hasil pencarian, daftar
itu ikut menyusut dan pengguna kehilangan kemampuan memilih label lain. Jadi
daftar nilai tetap harus lengkap dari cakupan, sementara angkanya dari hasil
pencarian. Nilai berangka nol tetap ditampilkan, tapi gayanya harus berbeda
supaya pengguna tahu itu akan menghasilkan daftar kosong. Menyembunyikannya
adalah kesalahan, karena justru itu informasinya.

### Wadah geser horizontal tanpa penanda terlihat rusak

Chip filter yang dipotong di tengah kata pada tepi wadah terbaca sebagai
teks rusak, bukan sebagai isyarat bahwa area bisa digeser. Kalau memakai
geser horizontal, harus ada penanda yang jelas. Kalau tidak ada, bungkus ke
baris berikutnya atau lipat di balik tombol.

### Hasil pencarian tidak boleh di bawah lipatan

Memblok filter yang tinggi di atas daftar hasil membuat hasil pertama tidak
terlihat, terutama di 1024 dan 760. Pengguna membuka panel untuk melihat
hasil. Filter boleh dilipat, hasil tidak.

### Tinggi viewport adalah batasan utama, bukan lebar

Pelajaran yang berulang di fitur ini. Semua masalah tata letak muncul dari
tinggi, bukan lebar:

- Di 1280x800 dan 1440x720, lebar cukup tetapi kolom daftar hanya tersisa
  180 sampai 260px, sehingga satu kartu pun tidak utuh.
- Di 1024x800 yang lebarnya lebih kecil, hasilnya justru lebih baik karena
  aturan lebar sudah aktif lebih dulu.

Akibatnya media query yang hanya memakai `max-width` tidak cukup. Yang
bekerja adalah kombinasi: `max-width` untuk tata letak kolom, dan
`max-height` untuk kerapatan vertikal. Ukur tinggi jendela browser nyata,
bukan tinggi layar, karena bilah browser dan sistem memakan 100 sampai 150px.

Angka yang terukur di sini, sebagai acuan awal:

| Tinggi viewport | Yang masih utuh |
|---|---|
| 900 dan lebih | pinned, dua kartu hasil |
| 800 | pinned, satu kartu hasil |
| 768 | pinned, satu kartu hasil setelah pemadatan |
| 720 | perlu pemadatan agresif |

### Lipat filter, tampilkan yang aktif

Filter lengkap berguna sesaat, hasil berguna sepanjang waktu. Jadi blok
filter terlipat secara bawaan di semua ukuran, dan filter yang sedang aktif
ditampilkan sebagai chip yang bisa dilepas di atas daftar hasil. Konteks
tidak hilang, ruang tidak termakan.

Saat filter dibuka, beri tinggi maksimum dan gulir sendiri, supaya membuka
filter tidak mendorong seluruh hasil keluar layar.

## Pelajaran dari revisi panel knowledge

Pengguna melaporkan masalah nyata pada versi pertama: "area yang bisa
di-scroll cuma segini, sedangkan tinggi satu card di list tidak sampai
setinggi tampilan kotak scroll". Pengukuran mengonfirmasi: di 1280x720 area
hasil hanya 232px, sedangkan satu kartu 81px. Di 1366x768 dengan filter
terbuka, area hasil turun ke 138px, lebih pendek dari satu kartu. Jadi user
melihat kartu terpotong dan tidak tahu apa isinya.

### Diagnosis: chrome menumpuk di satu kolom

Semua kontrol (kata kunci, cakupan, filter, status) menumpuk vertikal di
kolom kiri, sementara daftar hasil berbagi ruang sisa dengan kendalanya.
Saat filter dibuka atau peringatan muncul, daftar menyusut lagi.

Prinsip yang berlaku: chrome yang dipakai sepanjang waktu dan chrome yang
dipakai sesaat tidak boleh berbagi tempat. Yang dipakai sepanjang waktu
adalah daftar hasil.

### Pemisahan toolbar dan daftar

Solusinya memindahkan semua kontrol ke toolbar penuh lebar di atas kedua
kolom, bukan menumpuknya di kolom kiri. Konsekuensinya:

| Keadaan | Sebelum | Sesudah |
|---|---|---|
| 1366x768, filter tertutup | 280px | 401px |
| 1280x720, filter tertutup | 232px | 327px |
| 1366x768, filter terbuka | 138px | 376px |
| 1280x720, filter terbuka | 115px | 328px |

Jumlah kartu utuh di viewport terpendek naik dari satu menjadi tiga sampai
empat.

Toolbar ini tetap satu baris: chip kata kunci digulir mendatar satu baris,
cakupan jadi tombol sejajar, dan filter jadi popover. Baris tambahan hanya
muncul kalau ada isi, yaitu peringatan, filter aktif, atau catatan cakupan.

### Aturan minimum pane size dari guideline resmi

Telerik Splitter: "Use minimum pane size settings and collapsible split
bars. This preserves text readability and allows users to adjust the
layout." Apple HIG Split views: "Set reasonable defaults for minimum and
maximum pane sizes."

Diterapkan sebagai pemisah yang bisa digeser antara daftar dan pratinjau,
dengan batas 300px sampai 560px. Lebar disimpan di localStorage. Fokus
daftar adalah jalan keluar lain: pratinjau disembunyikan supaya daftar
mendapat seluruh lebar. Panah kiri dan kanan mengubah lebar 16px, Shift 48px,
klik dua kali kembali ke 400px.

Yang dijaga minimum bukan lebar daftar, tapi tinggi daftar. Lebar yang kecil
masih terbaca kalau tinggi, tapi daftar yang pendek tidak bisa dipindai sama
sekali.

### Filter sebagai popover, bukan baris

Membuka filter tidak boleh menambah tinggi apa pun. Filter jadi popover yang
melayang di sisi kanan toolbar, di atas area pratinjau. Daftar hasil ada di
kiri dan tidak pernah tertutup.

Tradeoff ini disengaja: filter dipakai sesaat, daftar dipakai sepanjang
waktu, dan pratinjau bisa ditutup kapan saja. Popover filter menutupi
pratinjau, bukan daftar.

### Kartu hasil harus bisa dibaca utuh

Kartu pertama yang terpotong adalah tanda paling jelas bahwa area hasil
terlalu kecil. Empat aturan yang dipakai:

- Judul satu baris dengan ellipsis, ruang kanan dikurangi oleh lebar tombol
  Banding.
- Metadata satu baris: label routing dan topik.
- Cuplikan dua baris di layar tinggi, hilang di layar pendek. Isi penuh
  selalu ada di pratinjau, jadi memotong cuplikan bukan kehilangan informasi.
- Tombol Bandingkan melayang di kanan atas, bukan baris sendiri. Dulu tombol
  ini menambah satu baris 23px per kartu.

Tinggi kartu turun dari 89px menjadi 52px di mode rapat.

### Penanda isi di bawah tanpa menambah tinggi

IxDF: "Make the means of scrolling clearly apparent but unobtrusive when using
a scrolling list design pattern."

Dipakai gradien 30px di tepi bawah area hasil, muncul hanya kalau masih ada
isi. Diimplementasikan dengan atribut data-more yang dihitung dari
scrollHeight dan clientHeight, bukan dari menghitung posisi scroll. Gradien
tidak memakai mask-image pada elemen yang digulir, karena itu ikut memudarkan
scrollbar dan ring fokus.

### Cara scroll harus terlihat, bukan cuma diperkirakan

Dua penanda bekerja bersama: peek card berikutnya, dan gradien tepi bawah.
Card keempat yang terlihat separuh sudah memberi tahu ada isi di bawah.

### Kritik yang tidak berlaku ke desain ini

Satu kritik awal adalah "dua scrollbar bersusun". Setelah pengukuran,
ternyata hanya satu: yang di atas adalah scrollbar daftar, yang di bawah
adalah scrollbar pratinjau, keduanya di kolom berbeda. Yang membuat-il
terbaca rusak adalah filter yang memblokir daftar, dan itu sudah diperbaiki
dengan popover.

### Bug yang ditemukan saat verifikasi

Peringatan "kata yang tidak ada di korpus" sebelumnya disembunyikan saat
tidak ada hasil. Padahal itu justru saat paling dibutuhkan, karena
sepenuhnya itu penjelasan kenapa daftarnya kosong. Alert sekarang
ditampilkan selalu, dengan kalimat yang berbeda antara "ada hasil sebagian"
dan "daftar kosong karena tidak ada kata lain".

Jumlah hasil yang ditampilkan juga harus jujur. Server pernah membatasi 40
hasil sementara status menyebut 61. Sekarang server diminta 200 hasil, dan
status menyebut jumlah yang benar plus jumlah yang tidak ditampilkan kalau
memang dipotong.

### Angka yang harus dijaga

Pengukuran otomatis pada build nyata, bukan perkiraan CSS:

| Syarat | Ambang |
|---|---|
| Area hasil pada semua viewport sampai 600px tinggi | minimal 240px |
| Area hasil di 1280x720 dan 1366x768 tanpa peringatan | minimal 320px |
| Kartu utuh terlihat di 720px | minimal 3 |
| Scroll halaman dan scroll horizontal | nol |
| Filter terbuka mengubah tinggi area hasil | nol piksel |

## Pelajaran dari laporan pengguna kedua

Pengguna melaporkan dua hal: "highlight nya ada dua", dan placeholder kolom
cari yang terpotong.

### Tanda menyala berarti "dokumen ini yang sedang dipratinjau"

Dokumen yang sama bisa muncul di dua tempat: di bagian pinned "Dipakai untuk
label ini" dan di daftar hasil pencarian. Awalnya ada dua sumber penanda yang
berjalan berdampingan tanpa saling tahu, yaitu dokumen yang dipratinjau dan
kartu yang sedang difokus keyboard. Keduanya memakai gaya yang sama, jadi dua
kartu bisa menyala bersamaan meski bukan karena hal yang sama.

Percobaan pertama salah arah: penanda ditekan supaya hanya muncul di satu
tempat. Akibatnya, saat user mengklik kartu di daftar hasil yang dokumennya
sama dengan kartu pinned, tidak ada yang menyala sama sekali. User lalu
melaporkan bahwa kartu yang seharusnya terkait justru tidak menyala.

Aturan yang benar: tanda menyala berarti "dokumen ini yang sedang dipratinjau".
Kalau dokumen yang sama muncul di pinned dan di daftar hasil, kedua kartu
menyala, karena keduanya menunjuk isi yang sama. User bisa melihat sendiri
bahwa keduanya satu dokumen, dan badge "Dipakai item ini" di kartu hasil
memperkuat hubungan itu.

Yang harus dipisahkan justru fokus keyboard. Fokus keyboard memakai garis
bawah pada judul, bukan border accent, karena artinya berbeda: "kartu ini
akan dibuka kalau Enter ditekan", bukan "kartu ini sedang dibaca".

Pelajaran umumnya: satu keadaan boleh punya beberapa penanda kalau penanda
itu memang menunjuk keadaan yang sama. Yang berbahaya adalah dua keadaan
berbeda memakai penanda yang sama.

### Jangan menekan penanda sampai hilang

Saat memperbaiki bug, mudah tergoda mematikan salah satu penanda supaya
"hanya satu yang menyala". Itu terlihat rapi di kode, tetapi menghilangkan
informasi yang dibutuhkan user. Yang harus diperiksa bukan "apakah tinggal
satu penanda", melainkan "apakah setiap penanda masih menyampaikan hal yang
benar".

### Placeholder bukan tempat memuat instruksi

Placeholder "Tambah kata kunci, lalu Enter" terpotong jadi "Tambah kata
kunci, lalu E" karena kolomnya cuma 150px. Placeholder yang panjang selalu
akan terpotong di kolom sempit, dan teks terpotong terbaca sebagai rusak.

Tiga aturan yang dipakai:

- Placeholder pendek. "Kata kunci" butuh 61px, jadi kolom tidak perlu lebar.
- Instruksi cara pakai pindah ke atribut title. "Ketik kata kunci, lalu
  tekan Enter" ada di title kolom, bukan di dalam kolom.
- Lebar input dihitung dari teks placeholder, bukan dari tebakan. Diuji
  dengan membuat elemen probe memakai font yang sama lalu membandingkan
  lebarnya. Di 760px font naik ke 16px, jadi lebar minimumnya juga naik.

### Petunjuk tambahan yang berebut tempat harus dibuang

Petunjuk "Tanpa kata kunci, semua knowledge ditampilkan" sempat dicoba di
tiga tempat: di area chip, di area status, lalu muncul saat input difokus.
Semuanya bermasalah. Di area chip teksnya terpotong, di area status ia
mendesak jumlah hasil sampai terpotong, dan saat muncul ia menambah satu
elemen di baris yang sudah penuh.

Akhirnya petunjuk itu dibuang seluruhnya. Jumlah hasil dan tombol cakupan
sudah menyampaikan hal yang sama: "75 knowledge" dan "Semua 75". Menambah
satu kalimat lagi hanya mengulang.

Pelajaran: sebelum menambah elemen untuk menjelaskan sesuatu, periksa apakah
elemen yang sudah ada sudah menjelaskannya. Petunjuk yang mengulang adalah
biaya ruang tanpa tambahan informasi.

### Baris toolbar tidak boleh membungkus diam-diam

Baris utama toolbar pernah membungkus menjadi dua baris tanpa terlihat
jelas. Tinggi toolbar naik dari 57px ke 99px, dan area hasil di 1280x720
turun dari 342px ke 305px.

Aturannya: baris utama toolbar tidak boleh wrap. Yang boleh menyusut hanya
chip kata kunci, karena isinya memang bisa digulir mendatar. Tombol cakupan,
filter, jumlah hasil, dan kolom kata kunci memakai lebar tetap supaya
labelnya tidak pernah terpotong.

Semua angka itu diukur, bukan diperkirakan:

| Viewport | Tinggi toolbar | Area hasil |
|---|---|---|
| 1920x1080 | 51px | 661px |
| 1366x768 | 45px | 397px |
| 1280x720 | 45px | 349px |
| 1024x768 | 45px | 369px |
| 760x768 | 56px | 319px |

## Kunci batch dan perlindungan data peneliti

Batch yang sudah divalidasi manusia terkunci secara bawaan. Alasannya bukan
teknis semata: batch-001 menyimpan keputusan dalam format lama `human.md` dan
`human.json`, sedangkan board menulis `board-decisions.json`. Menulis tanpa
perlindungan bisa menimpa catatan lama.

Aturan yang dipakai sekarang:

- Terkunci bawaan, dengan tombol "Buka kunci" dan konfirmasi. Peneliti yang
  memutuskan, bukan aplikasi.
- Status kunci disimpan di `reviews/board-access.json`, bukan di `data.json`,
  supaya metadata dataset tidak ditulis ulang oleh aplikasi.
- Selama terkunci, server menolak perubahan dengan 409 dan tidak menulis apa
  pun. Klik sumber hanya memunculkan pesan, progres tidak berubah.
- Kalau batch dengan format lama mulai ditulis, kedua format digabung: yang
  baru menang per item, yang lama mengisi sisanya. Tanpa penggabungan ini, satu
  klik saja akan membuat 72 keputusan lama hilang dari layar.

Ada pula pelajaran tentang data kerja peneliti yang lebih umum. Sempat terjadi
progress review hilang karena tes agen menghapus `board-decisions.json` dan
`backups/` untuk mendapatkan keadaan bersih. Itu salah. Data kerja peneliti
tidak boleh dihapus, dipotong, atau direset, termasuk untuk tes. Sebelum skrip
yang bisa menulis, snapshot dulu ke luar repo dan bandingkan checksum
sesudahnya. Kalau reset terasa perlu, tanya dulu.

## Pelajaran dari dua mode board

Board punya dua mode tampilan: `Review` untuk memutuskan, `Data` untuk
membaca hasil akhir yang sudah diputuskan. Mode `Data` baru, dan riset desainnya
tercatat di `docs/board-two-modes-design.md`.

Yang bisa diambil dari riset tersebut:

**Mode switch wajib punya dua penanda visual.** Nielsen Norman Group
membedakan mode dari sekadar "tampilan berbeda": mode switch bisa
menimbulkan mode slip, yaitu user salah paham mode mana yang aktif. Rekomendasi
mereka: minimal dua penanda sekaligus. Di board dipakai tiga: warna aksen
seluruh aplikasi, pita mode berisi teks, dan judul tab browser.

**Warna saja tidak boleh jadi penanda.** WCAG 2.1 SC 1.4.1 melarang warna
sebagai satu-satunya pembawa informasi. Pita mode karena itu selalu punya teks,
dan tombol mode punya label tertulis bukan ikon saja.

**Komponen mode harus dibedakan bentuknya, bukan dinonaktifkan.** Kalau kartu
sumber hanya muncul di mode review dan mode data punya panel lain, user
tidak mungkin salah klik ke kontrol yang tidak ada. Menonaktifkan tombol
saja masih menyisakan tombol yang keliru.

**Mode data read-only harus dibuktikan, bukan dijanjikan.** Pengujian dengan
klik agresif di seluruh panel mode data, termasuk tombol dan pintasan yang
tidak berlaku, menghasilkan `md5sum -c` yang tetap cocok untuk
`board-decisions.json`, `board.md`, dan `data.json`.

**Istilah mode harus jujur.** "Final" dipakai untuk knowledge yang sudah
dibekukan. Batch-002 masih berstatus `candidate_pending_quality_review`, jadi
isbannya "Data", bukan "Final". Nama mode `Review` dan `Data` dipilih karena
satu kata, satu bahasa, dan tidak menyiratkan hierarki.

**Mode data hanya menampilkan batch yang siap.** Syaratnya dua: semua item
punya keputusan, dan tidak ada selisih antara keputusan final dengan
`data.json`. Saat batch-001 diuji, item 059 masih berbeda antara
`human.json` dan `data.json`, jadi batch itu belum tampil di mode data. Tombol
mode dimatikan dan alasannya ditulis di pita mode.

**Rasio kolom harus diukur, bukan dikira.** Versi pertama memakai kolom
1.15fr untuk 1fr, tapi kolom knowledge masih terpotong di 760px. Perbaikan
memakai susunan flex dengan batas tinggi 58 persen untuk kolom kiri.

**Layout sempit tidak boleh menyembunyikan isi utama.** Di 900px ke bawah,
panel knowledge yang lama menyembunyikan pratinjau. Untuk mode data itu
salah, karena knowledge yang menjawab adalah isi utamanya. Di mode data
antrean yang disembunyikan, bukan pratinjau.

**Pergantian mode harus mengembalikan semua kontrol.** Versi pertama hanya
menyembunyikan panel yang aktif, jadi setelah pindah ke mode data lalu
kembali ke mode review, dua panel tampil bersamaan. Dua mode bukan dua
tampilan, tapi dua bentuk panggung yang berbeda. Ada satu fungsi yang
mengembalikan bentuk panggung ke mode aktif, dan setiap render memanggil
fungsi itu. Kontrol yang disembunyikan di satu mode, misalnya tombol Filter
dan tombol Reviewer, juga harus dikembalikan.

**Pusat penataan yang meluber harus diukur, bukan dikira.**
`justify-content: center` pada panel yang isinya lebih tinggi dari ruangnya
membuat baris paling atas keluar dari panel dan terpotong. Di 760px baris
metadata item Review terpotong jadi hanya setengah terbaca. Pusatan diganti
margin otomatis pada anak pertama, yang aman saat ruangnya mepet. Ini
tidak terlihat di 1280px, jadi harus diuji di lebar terkecil.

**Daftar harus ikut ke item yang sedang dibaca.** Mode review sudah
menggulir antrean ke item aktif, mode data tidak. Akibatnya perpindahan item
hanya mengganti isi panggung, tapi sorotan di daftar tetap di tempat yang
sama, jadi peneliti tidak tahu item mana yang sedang dibaca. Aturan
gulirnya harus sama di semua mode, dan diuji dengan lompat jauh, bukan
hanya satu langkah panah.

**Highlight per kata perlu warna per kata.** Kalau semua kata yang cocok
disorot dengan warna yang sama, dua kata yang berbeda jadi satu blok
warna dan tidak bisa dibedakan. Enam warna dipakai, dirotasi menurut urutan
kata kunci. Warnanya ditentukan dari daftar kata, bukan dari kemunculan di
teks, jadi satu kata punya warna yang sama di semua dokumen.

**Badge kata kunci dan sorotan di teks harus warna sama.** Kalau tidak,
peneliti harus mencari warna yang cocok sendiri. Badge memakai warna yang
sama dengan sorot kata itu, plus titik warna kecil sebagai penanda tambahan
supaya tetap terbaca kalau warnanya nyaris tidak terlihat.

**Legenda hanya memuat kata yang benar-benar ada.** Kalau legenda
menampilkan kata yang tidak muncul di dokumen, peneliti akan mencari
sorotan yang tidak ada. Legenda yang lebih pendek tapi cocok lebih berguna
daripada yang lengkap tapi menyesatkan.

**Sorotan kata lebih baik daripada ringkasan LLM untuk panel baca.** Mode
data menampilkan isi akhir yang sudah diputuskan. Yang dibutuhkan peneliti
adalah "di mana dalam knowledge ini jawabannya". Sorotan kata menjawab itu
secara langsung, tanpa menambah latensi dan biaya agentic per item. Kalau
ringkasan LLM salah, peneliti tetap harus membuka dokumen aslinya untuk
memeriksa. Sorotan tidak pernah salah.

**Semua kata dari pertanyaan dipakai, bukan beberapa saja.** Versi pertama
membatasi enam kata dan membuang kata tanya. Akibatnya pertanyaan "Polinema
dipimpin oleh siapa?" cuma menyorot "polinema", padahal "dipimpin" dan
"siapa" justru arahkan ke jawabannya. Batasinya dihapus, dan kata tanya
tidak lagi dibuang sebagai kata umum.

**Kata tanya bukan kata umum.** Kata seperti "siapa", "berapa", "dimana",
dan "kapan" menandai apa yang sebenarnya ditanyakan. Di knowledge mereka
muncul di bagian yang menjawab, jadi membuangnya membuat sorotan kehilangan
arah. Kata umum lain seperti "oleh" dan "yang" tetap dibuang, karena mereka
muncul di mana-mana dan tidak membedakan.

**Sorotan harus bisa dimatikan oleh peneliti.** Setiap kata di pertanyaan
jadi tombol. Klik menyalakan atau mematikan sorotan kata itu di knowledge.
Peneliti tidak selalu butuh semua kata yang disorot, dan kalau kata
terlalu umum, sorotan jadi noise. Kata yang dimatikan hilang dari
sorotan dan dari legenda, tapi tetap kelihatan di pertanyaan sebagai teks
bergaris putus-putus supaya jelas masih bisa dinyalakan.

**Cari di dalam knowledge memakai warna sendiri.** Peneliti bisa punya dua
lapis sorotan: kata dari pertanyaan dan kata yang dia cari sendiri di
dokumen yang sama. Warna keduanya harus beda, kalau tidak keduanya
tercampur dan tidak bisa dibedakan mana yang mana.

**Aturan CSS umum tidak boleh menimpa kelas warna.** Dua aturan generic
`mark` punya specificity lebih tinggi dari `mark.hl-warna`, jadi warna
per kata hilang tanpa error yang terlihat. Aturan generic pakai
`:not([class])`, supaya hanya berlaku pada mark yang memang tidak punya
warna. Bug ini hanya kelihatan kalau warnanya dibandingkan dengan badge,
bukan dari log konsol.

**Search knowledge mencocokkan kata isi secara parsial.** Setiap kata isi
yang aktif dianggap pilihan: knowledge yang cocok minimal satu kata tetap
tampil, diurutkan dari jumlah kata cocok terbanyak lalu skor field. Hasil
parsial tetap tampil walau ada exact match. Kata tanya tidak dipakai untuk
mencocokkan supaya tidak menarik seluruh korpus; kata tanya tetap masuk daftar
token untuk disorot di jawaban.

**Dokumen yang dipinjol harus dihitung ulang sendiri.** Dokumen pinned
ditampilkan walau tidak cocok kata kunci, jadi daftar tokennya tidak bisa
diambil dari hasil ranking. Kalau tidak dihitung ulang, dokumen yang jelas
memuat kata kunci tetap ditulis "tidak cocok dengan kata kunci". Gejalanya:
kata yang sama disorot di satu tampilan dan tidak di tampilan lain.

**Input pencarian tidak boleh dirender ulang saat mengetik.** Pratinjau yang
dirender ulang seluruh isinya akan mengganti elemen input, sehingga fokus
dan caret hilang setelah satu huruf. Yang boleh diperbarui hanya badan
pratinjau, bukan kerangka panelnya.

**Sorotan yang bertumpuk harus diselesaikan sekali untuk seluruh teks.**
Kalau tiap frasa diganti berurutan, frasa kedua menimpa mark buatan frasa
pertama dan hasilnya mark di dalam mark. Penyelesaian per rentang sekali
sekali, frasa terpanjang menang, dan frasa yang mulai di dalam frasa lain
dilewati.

**Sorotan yang disimpan harus punya daftar sendiri, bukan sekadar catatan.**
Peneliti butuh sorotan yang bertahan setelah halaman dimuat ulang, dan
frasa yang mengandung spasi harus tetap utuh. Jadi frasa disimpan di
localStorage per batch dan per item, dengan warna sendiri yang terpisah
dari warna kata pertanyaan. Kata yang dimatikan di pertanyaan cukup
session, karena itu pilihan sementara saat membaca.

**Tiga nama yang mirip harus diberi label eksplisit.** Routing label item,
ID knowledge, dan topic knowledge memakai tiga namespace berbeda.
`profil-institusi` adalah routing label, `profil-lokasi` adalah ID dokumen,
dan `profil` adalah topic isinya. Tanpa label eksplisit, dokumen yang
sama terlihat punya nama yang sama di beberapa tempat.

**Warna sorotan harus diukur, bukan dikira.** Isian pucat saja tidak cukup
pembeda. Palet pertama memakai enam warna isian pucat, dan hasilnya
`sorot` untuk "dipimpin" dan "siapa" praktis sama: jarak warna di ruang
OKLCH hanya 0,02 sampai 0,04, di bawah ambang baca. Hue, bukan isian,
yang jadi pembeda utama. Jadi isian dibuat pucat sebagai backing, dan
garis bawahnya yang jenuh dan setebal 3 piksel membawa warnanya.

**Jarak antar warna diukur di ruang OKLCH.** Jarak RGB tidak berarti
apa-apa untuk warna yang sangat gelap atau sangat pucat. Warna diukur
dengan selisih Euclidean di OKLCH. Palet final punya jarak minimum 0,29
antar slot yang bersebelahan, naik dari 0,03 pada palet lama. Urutan
slotnya juga dipilih agar dua slot yang bersebelahan jauh, karena dua
kata yang sering muncul berdampingan adalah yang paling sering dibandingkan
mata.

**Isian pucat tidak bisa dipakai untuk lebih dari enam warna.** Delapan
warna pucat di satu lightness tidak bisa dipisah satu sama lain, apa pun
hue-nya. Palet yang bisa dipisah harus memakai lightness berbeda, atau
harus mengurangi jumlah warna isian dan memindahkan pembeda ke garis bawah.

**Lapisan sorotan harus beda bentuk, bukan cuma beda hue.** Kata dari
pertanyaan pakai isian pucat dengan garis bawah jenuh. Kata yang sedang
diketik pakai garis bawah putus-putus tanpa isian. Sorotan tersimpan
pakai blok solid pekat. Tiga bentuk berbeda, jadi tidak mungkin tertukar
walaupun warnanya kebetulan mirip.

**Sorotan tersimpan butuh warna sendiri, bukan satu warna untuk semua.**
Versi pertama memberi semua frasa tersimpan satu warna solid yang sama,
dengan alasan "supaya tidak tertukar dengan kata pertanyaan". Hasilnya
justru sebaliknya: lima frasa tersimpan jadi lima blok biru yang
identik, dan tidak ada yang bisa dibedakan. Warna satu itu tidak
membedakan apa pun.

Aturan yang benar: frasa tersimpan memakai palet solid sendiri, satu warna
per frasa. Yang membedakan frasa tersimpan dari kata pertanyaan adalah
bentuknya, yaitu blok solid, bukan warnanya. Jarak antar blok solid
terukur 0,128 atau lebih, dan jaraknya ke isian pucat kata pertanyaan
0,408 atau lebih.

**Warna yang dipakai bersama harus punya tugas yang jelas.** Kalau dua
lapisan memakai warna yang sama, yang terjadi bukan salah warna, tapi satu
lapisan jadi tak terlihat di dalam lapisan lain. Setiap warna yang dipakai
di beberapa tempat harus punya satu tugas saja.

## Batasan yang tidak boleh dilanggar

- Server hanya mendengarkan di `127.0.0.1`.
- Aplikasi hanya menulis di dalam folder `reviews/`, tidak pernah ke
  `data.json`.
- Batch yang sudah divalidasi manusia terkunci secara bawaan dan hanya bisa
  dibuka oleh peneliti lewat tombol buka kunci.
- Tidak ada aksi massal yang menyetujui banyak item sekaligus.
- Setiap keputusan manusia dapat dilacak ke item, sumber, dan catatan.
- Berkas review peneliti tidak boleh dihapus, dipotong, atau direset, termasuk
  `board-decisions.json`, `board.md`, `human.json`, `human.md`, `backups/`,
  dan `board-access.json`.
