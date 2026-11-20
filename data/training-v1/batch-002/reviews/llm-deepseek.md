# Self-check LLM, Batch 002

> Reviewer: `openagentic/deepseek-v4.1-flash-free`
>
> Tanggal: 2026-11-18
>
> Jenis: `same-model self-check`, bukan review silang

> **Catatan rekonsiliasi 2026-11-20:** Self-check ini mempertahankan teks yang
> diperiksa pada saat dijalankan. Sebanyak 26 item kemudian diganti dalam uji
> knowledge, sehingga usulan dan catatan batas pada item yang berubah tidak
> otomatis berlaku untuk teks aktual. Review manusia harus membaca teks aktual
> di `data.json`; dokumen ini hanya rekaman historis self-check.

## Batas pemeriksaan

Batch 002 dibuat oleh model yang sama dengan reviewer ini. Hasilnya hanya
pemeriksaan konsistensi internal, bukan pemeriksaan silang antarvarian dan
bukan validasi independen. Kesalahan sistematis yang sama pada generator dan
reviewer tidak akan terdeteksi. Keputusan akhir tetap manusia.

Pemeriksaan mencakup kesesuaian label dengan definisi delapan label,
kelayakan group, kewajaran gaya bahasa, dan kejelasan kalimat.

## Ringkasan

| Hasil | Jumlah |
|---|---:|
| Terima | 78 |
| Usul tulis ulang | 2 |
| Usul ubah group | 0 |
| Usul ubah label | 0 |
| Usul hapus | 0 |
| Ditandai batas tipis | 3 |

## Usul tulis ulang

| ID | Teks sekarang | Usul | Alasan |
|---|---|---|---|
| `training-v1-candidate-102` | Apa nilai yang dipegang Polinema sebagai kampus vokasi? | Nilai apa yang dipegang Polinema sebagai kampus vokasi? | Frasa "nilai yang dipegang" kurang lazim; bentuk "nilai apa" lebih wajar tanpa mengubah maksud. |
| `training-v1-candidate-116` | Prodi sistem informasi Polinema ada? | Prodi apa saja di Jurusan Teknologi Informasi Polinema? | Pertanyaan "Prodi sistem informasi Polinema ada?" berisiko menyebut prodi yang belum tentu ada. Diganti ke rumpun jurusan yang pasti ada. |

## Item dengan batas label tipis

Item ini tidak diubah. Hanya ditandai agar diperiksa manusia.

- `training-v1-candidate-109`: Batas label tipis: "letak gedung rektorat" bisa dibaca sebagai fasilitas (kehidupan-kampus), bukan profil institusi. Perlu konfirmasi manusia.
- `training-v1-candidate-130`: Pengalih lemah: KIP Kuliah adalah beasiswa (calon-mahasiswa), sedangkan kata "mengurus" menarik ke layanan-kampus. Perlu konfirmasi manusia.
- `training-v1-candidate-142`: Batas label tipis: melaporkan kehilangan barang menyentuh keamanan kampus (kehidupan-kampus), bukan hanya layanan administrasi.

## Catatan distribusi

| Gaya | Item |
|---|---:|
| `formal` | 56 |
| `semi-formal` | 10 |
| `sehari-hari` | 6 |
| `telegraphic` | 4 |
| `campur-jawa` | 2 |
| `typo` | 2 |

Kelompok: 56 `in-scope`, 8 `out-of-scope`, 16 `hard-negative`.

Gaya `formal` mendominasi. Batch berikutnya sebaiknya menambah porsi
`sehari-hari`, `typo`, dan `campur-jawa` agar model tidak hanya belajar bahasa baku.

## Tindak lanjut

Peneliti menyetujui dua usul tulis ulang pada 2026-11-18. Teks item `102` dan
`116` di `batch-002/data.json` sudah diperbarui. Tiga item bertanda batas label
tipis tidak diubah dan tetap menunggu keputusan manusia.

## Keterbatasan

- Reviewer sama dengan generator, sehingga korelasi kesalahan tinggi.
- Kemiripan makna tidak diuji, hanya kemiripan leksikal.
- Keputusan akhir tetap manusia.
