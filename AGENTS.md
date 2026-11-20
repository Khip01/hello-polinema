# AGENTS.md

Keputusan yang sudah dikunci untuk chatbot informasi Politeknik Negeri Malang.
Jangan diubah tanpa persetujuan pengguna. Jangan menambah RAG, agent framework,
login pengguna, atau UI chatbot sebelum diminta.

## Yang dibangun

Chatbot domain kampus. Bukan asisten umum.

Alurnya:

1. Pengguna mengirim satu pesan.
2. Laya memilih satu area routing broad melalui pertanyaan `choice`. Laya tidak menyimpan fakta kampus dan tidak menulis jawaban.
3. Kode memuat knowledge item yang memiliki `routingTopics` sesuai area.
4. Model jawaban menyusun respons hanya dari knowledge yang dimuat.
5. Kode menempelkan sumber, pertanyaan lanjutan, menu, atau kalimat tolak.

Nama yang tepat: routing area, knowledge terkurasi, lalu jawaban grounded. Bukan RAG.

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

`choice` mengembalikan satu pemenang. Runtime chatbot memakai satu `choice`
untuk `taxonomy-v1`, termasuk pilihan `luar-topik`. Pertanyaan multi-topik
memilih satu area dominan; knowledge dapat tetap lintas area melalui
`routingTopics`.

Jangan menjalankan Laya lewat Ollama, LM Studio, pipeline `text-classification`, atau node LLM ComfyUI. API-nya `predict(state, questions)`, atau padanan TypeScript.

Jangan memakai Laya untuk menjawab fakta, misalnya "apakah Polinema di Malang?". Laya hanya menilai apakah pesan pengguna menanyakan topik itu.

## Runtime

API chatbot dikunci ke TypeScript, `strict`, ESM, satu proses. Framework HTTP: Fastify. Skema request dan balasan: TypeBox.

Inference Laya TIDAK berjalan di repo ini. Routing area broad dilayani oleh inference API **runlaya** (repo terpisah), yang dipanggil lewat `POST /v1/predict`. Konsekuensinya:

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

`predict` menjawab semua pertanyaan dalam satu forward pass. Evaluator
historis pernah mengirim lima `noul` sekaligus; runtime sekarang mengirim satu
`choice` taxonomy-v1.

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

## Routing areas and knowledge topics

The website knowledge taxonomy is detailed and can grow independently from
routing. The approved broad routing snapshot is `taxonomy-v1`:

- `profil-institusi`
- `program-studi`
- `calon-mahasiswa`
- `akademik`
- `layanan-kampus`
- `kehidupan-kampus`
- `informasi-institusi`
- `luar-topik`

A `choice` request returns one broad area. Each knowledge item keeps its
website-detail `topic` and one or more `routingTopics`, so cross-area facts can
be reused without creating one Laya label per website section. Adding or
splitting an area requires a new taxonomy version and a new evaluation set.

Runtime knowledge now holds 75 items across 10 topics, raised from the original
19 on 2026-11-18. Every item passes `npm run audit:knowledge:freeze`, so its
`routingTopics` and `source` are traceable to the dated snapshot. Freezing the
batch still needs researcher approval.

Satu knowledge set per area routing dimuat dari sumber resmi. Isinya dapat
memuat teks, tautan, batasan cakupan, dan metadata freshness.

| Hasil routing | Knowledge | Jawaban |
|---|---|---|
| Area dikenal dan knowledge tersedia | Item dengan `routingTopics` sesuai | Gemini menjawab berdasarkan item tersebut, atau fallback isi item |
| Area dikenal tetapi knowledge kosong | Tidak ada item yang sesuai | Pesan knowledge belum tersedia + follow-up statis |
| `luar-topik` atau prediksi tidak dikenal | Tidak dimuat | Kalimat tolak tetap + menu area |

Aturan yang tidak boleh dilanggar:

- Knowledge item boleh dipakai oleh beberapa area routing melalui `routingTopics`.
- Metadata `lastReviewed`, `freshness`, dan `currentInfoWarning` wajib dipakai untuk item yang dapat berubah.
- Prediksi label yang tidak dikenal diperlakukan sebagai luar topik.
- Pertanyaan di luar cakupan tidak diubah menjadi jawaban fakta oleh model generatif.
- Threshold tidak ditebak. Ukur pada data evaluasi yang sesuai jika threshold diperlukan.

Demo pertama boleh menggunakan fallback isi knowledge tanpa Gemini. Model jawaban dipakai setelah area routing dan knowledge yang dimuat terbukti.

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

Fine-tune mengajar Laya mengenali area routing broad kalimat pengguna. Detail website tetap berada di knowledge layer. Bukan menghafal profil kampus.

Rencana dataset lima label dan target 600 + 100 adalah historical plan. Dataset
baru harus memakai snapshot taxonomy-v1 yang dibekukan, dan jumlahnya ditinjau
ulang setelah evaluasi routing v1.

Dataset eksperimen harus memasangkan kalimat pengguna dengan satu label
`choice` dari taxonomy-v1. Criteria, instructions, label, model, dan snapshot
dataset harus sama antara baseline dan fine-tuning, kecuali variabel yang
sedang diuji.

Jumlah final belum dikunci. Historical plan lima label, 1.560 kalimat, dan
7.800 keputusan `noul` tidak boleh dipresentasikan sebagai rancangan taxonomy-v1.
Dataset baru membutuhkan contoh positif dan hard-negative untuk setiap area,
termasuk `luar-topik`, dengan split dan test independen yang tidak bocor.

Menambah data memperpanjang waktu training, sebanding dengan jumlah contoh x epoch. Tidak menaikkan VRAM puncak dan tidak membesarkan checkpoint. Demo resmi sekitar 4-5 jam untuk 4 epoch dan ~30.000 pertanyaan di Kaggle 2x T4. Kuota GPU gratis Kaggle sekitar 30 jam per minggu, satu sesi sekitar 9-12 jam.

Jangan latih di laptop Ryzen 3 3250U dan jangan latih di the export machine RTX 3060 Ti 8 GB. Contoh terkecil yang dipublikasikan memakai GPU 16 GB. Ekspor ONNX boleh di the export machine, itu bukan training.

### Pool training bertahap

Data training disusun per batch di `data/training-v1/batch-NNN/`. Satu folder
satu batch: `data.json` untuk data, `reviews/` untuk semua catatan review.

- Hanya `data.json` yang data training. Semua isi `reviews/` catatan review.
- Setiap batch wajib mencatat `meta.generated_by`, `meta.reviewed_by`, dan
  `meta.review_independence`.
- Setiap item juga wajib memiliki provenance per item sebelum batch boleh
  dianggap reviewed. Minimal catat `created_by`, `created_at`, `last_edited_by`,
  `last_edited_at`, `last_reviewed_by`, `last_reviewed_at`, `change_reason`,
  dan `change_log` yang memuat model atau manusia, tindakan, tanggal, serta
  alasan setiap perubahan.
- Provenance model memakai identitas kanonik `<provider_id>/<model_id>`, bukan
  nama panggilan atau asumsi agent. Record actor minimal berbentuk
  `{actor_type, actor_id, at}`. Untuk model, `actor_id` wajib menyimpan
  provider dan model yang sebenarnya; untuk manusia, simpan identitas reviewer
  yang disepakati peneliti.
- `change_log` per item wajib memuat waktu, actor, tindakan, field yang berubah,
  ringkasan nilai lama dan baru, alasan, serta referensi persetujuan manusia.
  Provenance yang hilang tidak boleh diisi dari ingatan atau ditebak. Item
  tersebut tetap `provenance_incomplete` dan belum boleh dinyatakan reviewed.
- Bentuk minimal provenance yang disarankan:
  `created_by`, `created_at`, `last_edited_by`, `last_edited_at`,
  `last_reviewed_by`, `last_reviewed_at`, `change_reason`, dan
  `change_log[]`. Setiap actor menyimpan `actor_type` (`model` atau `human`),
  `actor_id`, dan `at`; setiap log menyimpan `action`, `fields`, `before`,
  `after`, `reason`, serta `human_approval_ref`.
- Sebelum menyentuh `data.json`, agent wajib memeriksa identitas model yang
  sedang berjalan dan mencocokkannya dengan `meta.generated_by`, `meta.reviewed_by`,
  serta provenance item. Model yang berbeda dari pembuat tidak boleh mengubah
  teks, label, group, atau metadata item secara diam-diam.
- Model berbeda hanya boleh mengusulkan perubahan setelah melaporkan ID item,
  nilai lama, nilai usulan, bukti knowledge atau review, dan identitas modelnya.
  Perubahan baru boleh diterapkan setelah persetujuan manusia eksplisit.
- Membaca self-check model lain tidak sama dengan menyetujui semua keputusan.
  Persetujuan manusia harus dicatat per ID, termasuk `accepted`, `rejected`,
  atau `deferred`. Jika perubahan sudah diterapkan sebelum provenance baru
  tersedia, agent harus berhenti dan melaporkan keadaan, bukan memperbaiki
  data secara spontan.
- Tidak ada batch atau item yang boleh naik status berdasarkan kesimpulan lisan
  saja. `human.md` dan `human.json` harus menyimpan keputusan final per item.
- Agent wajib membedakan `usulan` dari `diterapkan`. Agent tidak boleh
  menyebut perubahan sudah dicatat, disetujui, atau diterapkan sebelum file
  tujuan benar-benar berubah dan diff-nya diperiksa.
- Model pembuat dan pemeriksa boleh berbeda antar batch. Pergantian model
  wajar, jejaknya wajib tercatat.
- Pemeriksaan oleh model yang sama dengan pembuat disebut self-check, bukan
  review silang, dan tidak boleh disebut validasi independen.
- Review LLM bukan keputusan final. Manusia yang mengesahkan.
- Dataset beku pindah ke `data/training-v1/frozen/`, tidak tetap di `batch-*`.
- Perintah: `npm run validate:training:batch <batch>` dan
  `npm run check:training:similarity <batch>`.

### Knowledge sebelum label

Urutan yang mengikat: knowledge dikumpulkan dulu, label mengikuti knowledge.

- Label item training harus mengikuti area knowledge yang benar-benar menjawab
  pertanyaan itu. Definisi label di `CHOICE_QUESTION.criteria` adalah acuan
  kanonik, tetapi bukan pengganti ketersediaan knowledge.
- Pertanyaan yang jawabannya tidak ada di knowledge mana pun bukan `in-scope`.
- Jangan meminta manusia memilih label untuk pertanyaan yang tidak punya
  knowledge di label mana pun. Pilihannya semu.
- Review manusia atas label tidak memadai tanpa akses ke isi knowledge.
- Pembagian runtime (detail di `API.md`, bagian "Pembagian tanggung jawab runtime"):
  Laya memilih area dari teks pertanyaan saja. Kode hanya mengambil item yang
  `routingTopics`-nya memuat area itu, tanpa pencarian kata. Gemini membaca
  seluruh item itu dan yang memutuskan ada atau tidak jawabannya. Jangan
  menyebut kode sebagai penentu "knowledge kosong" untuk kasus gap, dan jangan
  menyebut Laya membaca knowledge.
- Bahan mentah situs ada di `exploration/polinema-site/`. `robots.txt` situs
  melarang crawl bebas (`Disallow: /`), jadi pengambilan harus terarah dan
  konservatif, bukan crawler menyeluruh.

### Aturan partial dan gap

Dua kondisi ini berbeda dan perlakuannya berbeda.

| Status | Arti | Boleh masuk training |
|---|---|---|
| `covered` | Pertanyaan dan jawabannya ada di knowledge | Ya |
| `partial` | Subjeknya dibahas di knowledge, jawaban rinci belum ada | Ya |
| `gap` | Subjeknya tidak dibahas di knowledge mana pun | Tidak |

Alasannya: Laya hanya mengarahkan ke area yang memang punya pembahasan. Untuk
item `partial`, area yang dipilih benar dan Gemini menerima knowledge yang
relevan, lalu menjawab sebagian atau menawarkan opsi yang tersedia. Untuk item
`gap`, tidak ada dasar untuk menentukan label, sehingga melatihnya berarti
mengarang kebenaran.

Uji batas yang dipakai: apakah ada knowledge item yang membahas **subjek yang
ditanyakan**, bukan hanya kategori induknya.

- Contoh `partial` yang sah: "Kapan batas pengisian KRS?" Subjek KRS dibahas,
  tanggal batasnya tidak.
- Contoh `gap`: "Bagaimana mengurus KIP Kuliah?" Knowledge membahas beasiswa
  lain, tetapi skema KIP Kuliah sendiri tidak disebut di sumber mana pun.

`tags` bukan bukti. Field `tags` ditulis saat membuat knowledge item, bukan
kutipan dari sumber. Uji `partial` dan `gap` hanya boleh memakai `content` dan
`summary`. Contoh kesalahan nyata: item "lupa password portal" sempat dinilai
`partial` karena kata "password" ada di `tags` Puskom, padahal `content` hanya
menyebut bantuan teknis secara umum dan sumbernya tidak memuat reset password.
Item itu kemudian diganti.

Item `partial` tidak perlu diganti. Item `gap` tidak dilatih. Perilaku runtime
tetap sama pada kedua kasus: Gemini yang menyatakan bagian yang tidak ada.

### Cara kerja skripsi: knowledge dulu, freeze, baru data

Tujuan data training adalah melatih Laya agar mengarahkan pertanyaan ke label
yang benar. Setiap item harus bisa dijawab knowledge, jadi knowledge adalah
dasar seluruh data.

Urutan kerja yang mengikat:

1. Scraping knowledge dari `https://www.polinema.ac.id/` secara terarah, per
   label. Hormati `robots.txt` (`Disallow: /`): tidak ada crawling menyeluruh.
2. Knowledge dibekukan (freeze) setelah cukup kuat dan disetujui peneliti.
   Knowledge yang belum dibekukan belum boleh jadi acuan data.
3. Pembuatan data training membaca knowledge yang sudah dibekukan. LLM
   pembuat item wajib memastikan jawaban pertanyaan ada di knowledge.
4. Pengukuran Laya basis dilakukan per item (`scripts/probe-training-v1-laya.ts`),
   hasilnya disimpan di `reviews/laya-probe.json`. Hasil ini metadata saja,
   tidak masuk training.
5. Setiap langkah dicatat di `private_thesis_needs/skripsi-notes/dataset.md`.

Yang tidak boleh dilakukan:

- Menilai "lure lemah" atau "menarik ke label X" dari intuisi. Angka hanya
  dari `laya-probe.json`.
- Menyebut item sudah benar tanpa mengecek apakah jawabannya ada di knowledge.
- Menyebut kode routing yang menentukan ada atau tidaknya jawaban. Yang
  menilai makna adalah Gemini (lihat `API.md`, "Pembagian tanggung jawab runtime").

Kondisi per 18 November 2026: knowledge 75 item, lulus seluruh kriteria beku
(`npm run audit:knowledge:freeze`), tetapi pembekuan resmi menunggu persetujuan
peneliti. Uji silang batch-001 58/80 covered, 12 partial, 0 gap. Batch-002
56/80 covered, 14 partial, 0 gap. Laya basis batch-001 43/80, batch-002 28/80
setelah penggantian item. `profil-institusi` 0/10 di kedua batch.

## Status eksekusi

Terakhir diperbarui: 15 November 2026, setelah review manusia dan evaluasi ulang pilot batch kedua.

| Fase | Status | Bukti |
|---|---|---|
| 0. Ekspor ONNX | SELESAI | Dua ekspor di the export machine, byte-per-byte identik, gerbang mutu di bawah 1e-6. Transfer ke `<repo>/model/` selesai 11 Okt 2026 |
| 1. Verifikasi model | SELESAI | `scripts/verify-model.ts`: contoh taxonomy-v1 melalui API runlaya; metrik load/latensi historis tetap berasal dari snapshot lama |
| 2. Evaluasi baseline taxonomy-v1 | SELESAI | `laya-base`: 13/32 (40,6%) pada dataset awal; detail di `data/results/routing-v1-latest.json` |
| 3. Jawaban Gemini | SELESAI | `gemini-3.5-flash-lite`, SDK `@google/genai`, kunci dari environment |
| 4. Fastify API | SELESAI | `POST /v1/ask` + Bearer + TypeBox + Scalar. Dokumentasi di `API.md` |

Baseline taxonomy-v1 sudah dijalankan dengan satu `choice` melalui
`scripts/evaluate-routing-v1.ts`. Hasil awal 13/32 (40,6%) menunjukkan
kriteria broad saat ini belum cukup untuk menyimpulkan kebutuhan fine-tuning.
Perluas dan review dataset, lalu bekukan snapshot sebelum eksperimen A-B-C-D.
Jangan membandingkan hasil ini dengan snapshot lama secara langsung.

Alat ekspor di `tools/export-onnx/` sudah mandiri: `setup.sh` (sekali), `run.sh` (tiap ekspor), `clear.sh` (bersih 3 level dengan konfirmasi). Ekspor ulang hasilnya byte-per-byte identik, jadi pipeline deterministik.

Aturan yang lahir dari kejadian di sesi ini: setiap `.sh` baru masuk git lewat `git update-index --chmod=+x`, karena `core.filemode=false` membuat `chmod` tidak tercatat (terlewat tiga kali). Bobot model tidak boleh di-commit; `model/` hanya `.gitkeep` yang ter-track. Path pribadi tidak boleh muncul di kode; pakai path relatif repo.

## Yang belum dikunci

- Model jawaban: nama dan ukuran akhir. Implementasi saat ini memakai Gemini `gemini-3.5-flash-lite` lewat SDK `@google/genai` dengan fallback isi knowledge.
- Angka ambang akhir, menunggu data validasi.
- Tempat API dijalankan untuk demo. Arahnya laptop.

## Status Fase 2 (diperbarui 1 November 2026)

### Yang sudah dikerjakan

- Dataset evaluasi lama 30 kalimat di `data/routing-evaluation.json` untuk lima label historis.
- Evaluator lama `scripts/evaluate-routing.ts` dipertahankan sebagai artefak historis.
- Dataset taxonomy-v1 ada di `data/routing-evaluation-v1.json`; evaluator baru ada di `scripts/evaluate-routing-v1.ts`.
- Command taxonomy-v1: `npm run typecheck && npm run evaluate:routing:v1`.
- Hasil snapshot lama: `noul` 15/30 (50%), `choice` 24/30 (80%) pada taxonomy lama.
- Baseline taxonomy-v1 awal: `laya-base` choice 13/32 (40,6%); ini bukan hasil final.
- API Fastify `POST /v1/ask` dengan Bearer auth, area routing Laya, knowledge, dan jawaban grounded.
- Dokumentasi API di `API.md`, Scalar (dark mode) di `/docs/`, OpenAPI di `/openapi.json`.
- Struktur `src/`: `server.ts`, `types.ts`, `routes/ask.ts`, `lib/laya.ts`, `lib/cards.ts`, `lib/summarizer.ts`.
- Summarizer Gemini `gemini-3.5-flash-lite` dengan fallback ke isi kartu.

### Confusion matrix choice historical

- profil: 1/6 benar (17%), sering salah ke jurusan/luar-topik.
- jurusan: 6/6 benar (100%).
- pendaftaran: 6/6 benar (100%).
- kontak: 5/6 benar (83%), 1 salah ke profil.
- luar-topik: 6/6 benar (100%).

Angka di atas hanya berlaku untuk taxonomy lima label lama. Jangan gunakan
sebagai hasil taxonomy-v1.

### Keputusan sementara

`choice` lebih layak dilanjutkan daripada lima `noul` terpisah pada snapshot
lama. Taxonomy-v1 sudah memiliki baseline awal 13/32 pada dataset 32 butir, tetapi
hasil belum final karena dataset dan criteria belum dibekukan. Training belum
diputuskan. Threshold belum ditetapkan.

### Yang belum dikerjakan

- Pilot batch pertama taxonomy-v1 sudah dibuat dan diuji secara eksploratori: 8/16 (50%). Dua batas label layanan-kampus sudah disahkan peneliti. Batch kedua menghasilkan hard-negative 2/8 dan ambiguous candidate hit 5/8; review manusia menetapkan 8 hard-negative dipertahankan, 7 ambiguous memerlukan klarifikasi, dan 1 ambiguous sebagai profil-institusi.
- Analisis error hard-negative dan rumuskan kebijakan klarifikasi sebelum memperluas serta membekukan dataset taxonomy-v1.
- Bekukan dataset, criteria, model, dan commit sebelum A-B-C-D.
- Tentukan threshold dari data validasi jika memang diperlukan oleh keputusan runtime.

### Output visual Fase 2

Dokumentasi lengkap di `documents/journey/sections/05-fase2-visual.typ`:
- Confusion matrix berwarna (hijau/merah).
- Bar chart perbandingan per kategori.
- Tabel data 30 pertanyaan (No, Pertanyaan, Label, Prediksi, Hasil, Skor Tertinggi).
- Card visual per pertanyaan dengan badge BENAR/SALAH dan probabilitas bar.
- 4 screenshot CLI sebagai bukti.
