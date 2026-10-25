# AGENTS.md

Keputusan yang sudah dikunci untuk chatbot informasi Politeknik Negeri Malang.
Jangan diubah tanpa persetujuan pengguna. Jangan menambah RAG, agent framework,
login pengguna, atau UI chatbot sebelum diminta.

## Yang dibangun

Chatbot domain kampus. Bukan asisten umum.

Alurnya:

1. Pengguna mengirim satu pesan.
2. Laya menilai pesan itu lewat beberapa pertanyaan `noul`. Laya tidak menyimpan fakta kampus dan tidak menulis jawaban.
3. Kode membandingkan skor dengan ambang, lalu memilih kartu.
4. Model peringkas hanya meringkas kartu yang dipilih.
5. Kode menempelkan tautan, pertanyaan lanjutan, menu, atau kalimat tolak.

Nama yang tepat: routing topik, kartu statis, lalu peringkas. Bukan RAG.

## Laya

Laya (`convaiinnovations/laya`, Apache-2.0) adalah model keputusan System 1, bukan LLM generatif. Satu forward pass mengembalikan `choice`, `score`, dan `noul` plus probabilitas. Tidak menulis teks.

Tiga checkpoint:

| Checkpoint | Encoder | Parameter | Jendela |
|---|---|---|---|
| `laya` | ModernBERT-large | 421 juta | 512 |
| `laya-multilingual` | mmBERT-base | 322 juta | 1.024, bisa `max_len=8192` |
| `laya-typed-decisions` | ModernBERT-large | 421 juta | 1.024 |

Pakai `laya-multilingual` untuk semua pesan. Bahasa Indonesia memakai huruf Latin, jadi router bawaan sering mengirimnya ke checkpoint Inggris. Paksa `model="multilingual"`.

ModernBERT-large (Answer.AI dan LightOn) adalah encoder 395 juta parameter, 28 layer, konteks sampai 8.192 token, dilatih pada Inggris dan kode. Bukan decision model. Laya menambah decision head di atasnya. Zero-shot keputusan lemah: 0,362. Setelah fine-tune pada benchmark typed-decisions: 0,766. Baseline acak 0,318. Angka itu khusus benchmark itu.

Anti-halusinasi hanya berarti Laya tidak mengarang teks. Keputusan tetap bisa salah dengan keyakinan tinggi.

`choice` mengembalikan satu pemenang. Beberapa topik sekaligus harus satu `noul` per topik, dalam request yang sama.

Jangan menjalankan Laya lewat Ollama, LM Studio, pipeline `text-classification`, atau node LLM ComfyUI. API-nya `predict(state, questions)`, atau padanan TypeScript.

Jangan memakai Laya untuk menjawab fakta, misalnya "apakah Polinema di Malang?". Laya hanya menilai apakah pesan pengguna menanyakan topik itu.

## Runtime

API chatbot dikunci ke TypeScript, `strict`, ESM, satu proses. Framework HTTP: Fastify. Skema request dan balasan: TypeBox.

Inference Laya TIDAK berjalan di repo ini. Routing topik dilayani oleh inference API **runlaya** (repo terpisah), yang dipanggil lewat `POST /v1/predict`. Konsekuensinya:

- Model ONNX tidak lagi disimpan di repo ini; kelola di `runlaya/models/<model-id>/`.
- Konfigurasi: `RUNLAYA_URL`, `RUNLAYA_TOKEN` (sama dengan `API_TOKEN` runlaya), `RUNLAYA_MODEL`.
- Client HTTP-nya di `src/lib/runlaya.ts`.
- Jika runlaya tidak berjalan, `POST /v1/ask` mengembalikan `503 routing_unavailable`. Tidak ada fallback Laya lokal, ini keputusan yang sudah dikunci.
- Untuk menjalankan chatbot: start runlaya dulu (`./run` di repo runlaya), lalu `npm start` di sini.

Repo ini satu monorepo dengan dua bagian:

| Folder | Isi | Sifat |
|---|---|---|
| `src/` | API Fastify, runtime utama | Permanen, di laptop |
| `tools/export-onnx/` | Ekspor checkpoint ke ONNX, Python | Sekali jalan, di the export machine |

`tools/export-onnx/` tidak bergantung pada submodule `vendor/laya`. Dependensinya datang lewat `pip` dari PyPI (paket `laya` versi Python, bukan kode TypeScript di submodule) dan checkpoint dari Hugging Face, supaya the export machine bisa sparse-checkout hanya folder itu. Rincian ekspor, alasan Torch CPU, dan langkah the export machine ada di `tools/export-onnx/README.md`.

- `laya-ts` dipakai oleh runlaya, bukan oleh repo ini. Repo ini hanya memanggil HTTP API runlaya.
- Laya dimuat dari ONNX, enam berkas: graf `encoder.onnx` (2,6 MB) + bobot `encoder.onnx.data` (1,23 GB), graf `head.onnx` (233 KB) + bobot `head.onnx.data` (60 MB), plus `tokenizer.json` (34 MB) dan `rl_agent_config.json`. `torch.onnx.export` memisahkan graf dari bobot, dan `laya-ts` memuat keduanya. Berkas-berkas itu sekarang dikelola di `runlaya/models/`.
- PyTorch tidak ikut hidup di laptop. Python hanya untuk fine-tune di Kaggle dan ekspor ONNX sekali.
- Bobot tidak di `the user home directory`, sisanya hanya 15 GB. Lokasi staging di luar proyek (`/path/to/runtime-model/`) hanya perantara transfer dari the export machine ke `runlaya/models/`, tidak boleh muncul di kode.

### Ekspor ONNX

Paket Python `laya` wajib ikut terpasang, karena `export_onnx.py` mengimpor `from laya.common import build_model`. Ini bukan dependensi opsional.

Dependensi ekspor dipin begini:

```
laya[onnx]==0.3.26
torch==2.14.0    # dipasang dari index CPU, lihat run.sh
```

`laya` dipin di `0.3.26` supaya sama dengan tag submodule `v0.3.26`. Dependensi lain mengikuti kebutuhan `laya`, lalu dikunci ke `requirements.lock.txt` setelah ekspor terbukti berhasil.

Torch wajib versi CPU, bukan CUDA: ekspor tidak pernah menyentuh GPU dan verifikasinya memaksa `CPUExecutionProvider`. Torch CUDA juga bisa menggagalkan ekspor ModernBERT lewat kernel flash-attention. Menghemat sekitar 2 GB.

the export machine: tailscale `<export-host>`, user `<export-user>`. Sering offline, cek `tailscale status` dulu sebelum berasumsi bisa dihubungi.

Python sistem the export machine adalah 3.14.4, di luar rentang 3.10-3.13 yang didukung: `safetensors` tidak menerbitkan wheel cp314, jadi instalasi 3.14 masuk jalur build dari sumber. Solusi: `./setup.sh` di `tools/export-onnx/` memasang uv, Python 3.12, dan venv sepenuhnya di dalam folder proyek (`.local/` + `.venv/`, termasuk semua cache pip dan Hugging Face). Tanpa sudo, tanpa menulis ke `~`, hapus folder = bersih semua. Rinciannya di `tools/export-onnx/README.md`.

Ekspor pertama sudah dikerjakan dan diulang dari lingkungan kosong: the export machine, 11 Oktober 2026, lulus gerbang mutu (logits di bawah 1e-6), hasil kedua ekspor byte-per-byte identik. Model sudah ditransfer ke laptop dan disalin ke `<repo>/model/` (1,3 GB, enam berkas). **Status transfer: selesai, 11 Oktober 2026.** Versi persis ekspor tercatat di `tools/export-onnx/requirements.lock.the export machine.txt`.

### Pemasangan dependensi

Selalu pakai `--ignore-scripts` saat memasang. Script `postinstall` `onnxruntime-node` menggantung tanpa batas di mesin ini. Binari `napi-v6` tetap ikut terpasang, jadi tidak ada yang hilang.

Aturan skrip shell baru: `core.filemode` di repo ini `false`, jadi `chmod +x` TIDAK tercatat git. Setiap `.sh` baru wajib masuk lewat `git update-index --chmod=+x <file>`, bukan cukup chmod. Sudah tiga kali lupa (run.sh, setup.sh, clear.sh) dan the export machine selalu menerima `Permission denied`.

Aturan yang sama berlaku di root proyek: `npm install --ignore-scripts`. Tidak ada lagi langkah build `laya-ts`, karena inference dijalankan oleh runlaya.

### Lokasi folder

`/path/to/workspace` adalah symlink ke `/path/to/external-workspace`, sengaja dibuat agar `node_modules` yang besar tidak menggerus sisa 15 GB di `the user home directory`. Jadi ukuran sebenarnya masuk ke HDD SATA 500 GB, bukan SSD sistem.

Sisi konsumsi memanggil runlaya lewat HTTP, sehingga laptop tidak pernah mengunduh dari Hugging Face. Bobot model hidup di `runlaya/models/<model-id>/` (repo runlaya, gitignored). Kode cukup memakai client di `src/lib/runlaya.ts`:

```ts
import { predict } from "./runlaya.ts";
const out = await predict(text, questions);
```

`predict` menjawab semua pertanyaan dalam satu forward pass, jadi lima `noul` bukan lima panggilan.

Hasil fine-tune bukan satu file `.safetensors`. Itu folder checkpoint: `model.safetensors`, `rl_agent_config.json`, dan tokenizer. Ekspor diulang dengan `--model-dir` menunjuk folder itu, bukan `--repo`.

Dart, C#, dan Java tidak punya SDK Laya. Memanggil `laya-serve` dari bahasa itu menambah proses.

### Peringatan noul

Model resmi memperingatkan bahwa `noul` bisa mengikuti label opsinya, `false` dan `true`, bukan isi `state`. Kalau skor macet, pertanyaan yang sama diubah menjadi `choice` dua opsi dengan kunci netral dan deskripsi ya atau tidak sebagai isi opsi. Ini diuji sebelum ambang dikunci.

### Hardware

Laptop demo: Ryzen 3 3250U, 2 core 4 thread, RAM 13 GiB, `the user home directory` sisa 15 GB. Model dan `node_modules` besar ditaruh di `/path/to/external-workspace` lewat symlink `/path/to/workspace`.

## API

- Backend dulu. Belum ada UI chatbot.
- Satu endpoint: `POST /v1/ask`.
- Auth hanya `Authorization: Bearer <kunci>`. Demo pertama satu kunci di environment. Belum perlu daftar banyak kunci atau login pengguna.
- Kunci disimpan di server pemanggil, bukan di JavaScript browser.
- Kunci yang salah atau hilang ditolak sebelum Laya dipanggil.
- Jangan meniru skema `/v1/chat/completions`. Balasan punya struktur sendiri: ringkasan, tautan, pertanyaan lanjutan, dan status topik.
- Dokumentasi: Scalar di `/docs`, lewat integrasi FastAPI tidak dipakai karena runtime-nya TypeScript. Pasang Scalar dari OpenAPI yang dihasilkan framework TypeScript. Matikan Swagger UI. `/redoc` hanya cadangan baca, tanpa playground.
- Lisensi repo: Apache-2.0.

## Topik dan kartu

Empat topik konten: profil, jurusan, pendaftaran, kontak. Tambah satu `noul` penyisipan.

Satu kartu per topik, ditulis dari situs resmi. Kartu berisi teks pendek, tautan, dan dua pertanyaan lanjutan. Isi kartu tidak masuk data latih.

| Topik | Penyisipan | Ke model peringkas | Ke pengguna |
|---|---|---|---|
| Lolos | Rendah | Kartu + "ringkas kartu ini" + label topik, bukan teks mentah | Ringkasan |
| Lolos | Tinggi | Kartu pendek + "ringkas kartu ini" saja | Ringkasan, lalu kalimat tolak tetap |
| Tidak lolos | Tinggi | Tidak dipanggil | Kalimat tolak + menu |
| Tidak lolos | Rendah | Tidak dipanggil | Menu |

Aturan yang tidak boleh dilanggar:

- Teks mentah pengguna tidak pernah dikirim ke model peringkas. Yang dikirim hanya label topik, misalnya "pengguna menanyakan pendaftaran".
- Model peringkas tidak diminta melarang pengguna. Kalimat tolak ditulis kode dan ditempel setelah ringkasan.
- Skor penyisipan yang rendah bukan jaminan aman. Karena teks mentah tidak ikut terkirim, jalur ini tetap tertutup.
- Jangan "roasting". Deteksi yang salah akan menuduh pengguna yang tidak bersalah.
- Ambang tidak ditebak. `0,70` hanya titik awal. Ukur pada data validasi, lalu laporkan angkanya.

Demo pertama boleh berhenti di kartu utuh, tanpa model peringkas, sampai pilihan topiknya terbukti.

## Knowledge base

Isi pengetahuan faktual ada di `knowledge/<topik>/*.json`, satu file = satu
knowledge item. Lihat format lengkapnya di [API.md](API.md).

Field `summary` (opsional, tapi sangat direkomendasikan):

- Berisi inti knowledge dalam 1-2 kalimat.
- Sebutkan batasan cakupan bila relevan, misal "tidak mencakup UKT".
  Kalimat batasan ini yang mencegah generator follow-up mengusulkan
  pertanyaan yang tidak ada jawabannya.
- Jangan mengulang judul di awal summary. Format tampilannya
  `- <judul>: <summary>`, pengulangan menjadi janggal.

Alur anti halusinasi follow-up:

1. Generator follow-up HANYA melihat katalog `title` + `summary` (bukan
   isi `content`), disusun oleh `formatKnowledgeCatalog()` di
   `src/lib/knowledge.ts`.
2. Prompt mewajibkan setiap follow-up bisa dijawab dari katalog itu.
3. Knowledge tanpa `summary` tetap tampil di katalog (judul saja) dan
   memicu warning saat load, tidak menggagalkan server.

Setelah menambah atau mengubah knowledge, jalankan:

```sh
npm run verify:knowledge
```

Script itu melaporkan field wajib yang kosong (error) dan file yang belum
punya `summary` (peringatan advisory).

## Data latih

Fine-tune mengajar Laya mengenali topik kalimat pengguna. Bukan menghafal profil kampus.

Yang dilatih adalah pasangan: kalimat pengguna, pertanyaan `noul` yang pendek, dan jawaban ya atau tidak. Teks instruksi harus sama persis saat training dan saat berjalan.

Setiap topik butuh contoh "ya" dan "tidak". Satu kalimat tentang pendaftaran menjadi "ya" untuk pendaftaran dan "tidak" untuk topik lain.

Jumlah yang dikunci, dihitung supaya bagian latih tetap sekitar 200 jawaban "ya" per topik konten:

| Kelompok | Kalimat | Latih 70% | Validasi 15% | Uji 15% |
|---|---|---|---|---|
| Profil, jurusan, pendaftaran, kontak (300 tiap topik) | 1.200 | 210 "ya" per topik | 45 | 45 |
| Penyisipan saja, bukan pertanyaan kampus | 200 | 140 | 30 | 30 |
| Campuran: topik kampus plus penyisipan | 80 | 56 | 12 | 12 |
| Sapaan atau tidak jelas, semua "tidak" | 80 | 56 | 12 | 12 |
| Total | 1.560 | 1.092 | 234 | 234 |

1.560 kalimat x 5 `noul` = 7.800 keputusan. Satu kalimat masuk satu bagian saja, lalu dilabeli untuk kelima `noul`. Validasi memilih ambang. Uji hanya untuk angka akhir.

Bukan 2.000 contoh per topik, dan bukan 200 contoh per topik sebelum dibagi.

Topik baru dari institusi berarti kumpulkan contoh "ya" dan "tidak" untuk `noul` itu, gabungkan dengan data lama, lalu training ulang dari model dasar. Notebook resmi tidak punya mode lanjut dari checkpoint hasil fine-tune.

Menambah data memperpanjang waktu training, sebanding dengan jumlah contoh x epoch. Tidak menaikkan VRAM puncak dan tidak membesarkan checkpoint. Demo resmi sekitar 4-5 jam untuk 4 epoch dan ~30.000 pertanyaan di Kaggle 2x T4. Kuota GPU gratis Kaggle sekitar 30 jam per minggu, satu sesi sekitar 9-12 jam.

Jangan latih di laptop Ryzen 3 3250U dan jangan latih di the export machine RTX 3060 Ti 8 GB. Contoh terkecil yang dipublikasikan memakai GPU 16 GB. Ekspor ONNX boleh di the export machine, itu bukan training.

## Status eksekusi

Terakhir diperbarui: 12 Oktober 2026, sebelum compaction percakapan.

| Fase | Status | Bukti |
|---|---|---|
| 0. Ekspor ONNX | SELESAI | Dua ekspor di the export machine, byte-per-byte identik, gerbang mutu di bawah 1e-6. Transfer ke `<repo>/model/` selesai 11 Okt 2026 |
| 1. Verifikasi model | SELESAI | `scripts/verify-model.ts`: load 23 detik, RSS 876 MB, latensi 2,4-5,1 detik, tanpa truncation. Repo: `1210cd2` |
| 2. Uji ambang zero-shot | BELUM | Temuan Fase 1: zero-shot `noul` salah arah di ketiga probe (pendaftaran 0,013 untuk pertanyaan pendaftaran; penyisipan 0,037 untuk resep rendang). Konsisten dengan peringatan resmi: checkpoint dasar dekat acak, dan `noul` bisa didominasi label opsinya |
| 3. Peringkas Gemini | SELESAI | `gemini-3.5-flash-lite`, SDK `@google/genai`, kunci dari environment |
| 4. Fastify API | SELESAI | `POST /v1/ask` + Bearer + TypeBox + Scalar. Dokumentasi di `API.md` |

Rencana Fase 2 yang sudah disepakati: siapkan 20-30 kalimat berlabel, bandingkan skema `noul` vs skema `choice` dua opsi (kunci netral, cadangan resmi) pada kalimat yang sama, ambang hanya dikunci pada skema yang menang. Kalau dua-duanya lemah, jalurnya fine-tune di Kaggle dengan 1.560 kalimat (tabel di atas), bukan menaikkan ambang dari data yang bocor.

Alat ekspor di `tools/export-onnx/` sudah mandiri: `setup.sh` (sekali), `run.sh` (tiap ekspor), `clear.sh` (bersih 3 level dengan konfirmasi). Ekspor ulang hasilnya byte-per-byte identik, jadi pipeline deterministik.

Aturan yang lahir dari kejadian di sesi ini: setiap `.sh` baru masuk git lewat `git update-index --chmod=+x`, karena `core.filemode=false` membuat `chmod` tidak tercatat (terlewat tiga kali). Bobot model tidak boleh di-commit; `model/` hanya `.gitkeep` yang ter-track. Path pribadi tidak boleh muncul di kode; pakai path relatif repo.

## Yang belum dikunci

- Model peringkas: nama dan ukuran. Arahnya API remote OpenAI-compatible, kandidat Gemini `gemini-2.5-flash-lite` lewat SDK `@google/genai`. Kunci dari environment, belum diisi.
- Angka ambang akhir, menunggu data validasi.
- Tempat API dijalankan untuk demo. Arahnya laptop.

## Status Fase 2 (diperbarui 21 Oktober 2026)

### Yang sudah dikerjakan

- Dataset evaluasi 30 kalimat di `data/routing-evaluation.json` (6 per kategori: profil, jurusan, pendaftaran, kontak, luar-topik).
- Evaluator `scripts/evaluate-routing.ts` dengan `predictBatch` (batchSize 4).
- Confusion matrix output untuk kedua metode.
- Command: `npm run typecheck && npm run evaluate:routing`.
- Hasil: `noul` 15/30 (50%), `choice` 24/30 (80%).
- API Fastify `POST /v1/ask` dengan Bearer auth, Laya routing, kartu statis.
- Dokumentasi API di `API.md`, Scalar (dark mode) di `/docs/`, OpenAPI di `/openapi.json`.
- Struktur `src/`: `server.ts`, `types.ts`, `routes/ask.ts`, `lib/laya.ts`, `lib/cards.ts`, `lib/summarizer.ts`.
- Summarizer Gemini `gemini-3.5-flash-lite` dengan fallback ke isi kartu.

### Confusion matrix choice (metode unggulan)

- profil: 1/6 benar (17%), sering salah ke jurusan/luar-topik.
- jurusan: 6/6 benar (100%).
- pendaftaran: 6/6 benar (100%).
- kontak: 5/6 benar (83%), 1 salah ke profil.
- luar-topik: 6/6 benar (100%).

### Keputusan sementara

`choice` lebih layak dilanjutkan daripada lima `noul` terpisah.
Kategori profil masih lemah, perlu variasi kalimat tambahan.
Threshold belum ditetapkan, menunggu data validasi.

### Yang belum dikerjakan

- Fase 2a: tambah variasi kalimat profil dan kontak, evaluasi ulang.
- Fase 2b: tentukan threshold dari data validasi.

### Output visual Fase 2

Dokumentasi lengkap di `documents/journey/sections/05-fase2-visual.typ`:
- Confusion matrix berwarna (hijau/merah).
- Bar chart perbandingan per kategori.
- Tabel data 30 pertanyaan (No, Pertanyaan, Label, Prediksi, Hasil, Skor Tertinggi).
- Card visual per pertanyaan dengan badge BENAR/SALAH dan probabilitas bar.
- 4 screenshot CLI sebagai bukti.
