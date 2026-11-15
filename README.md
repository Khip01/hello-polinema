# hello-polinema

Chatbot informasi Politeknik Negeri Malang.

Alurnya: model keputusan Laya memilih satu area routing broad dari pesan
pengguna, kode memuat knowledge detail yang sesuai, lalu model jawaban
menyusun respons grounded. Nama yang tepat adalah **routing area, knowledge
terkurasi, lalu jawaban**, bukan RAG.

Fakta kampus tidak disimpan di dalam model. Knowledge ditulis manual dari
sumber resmi, dan Laya hanya memilih area routing utama. Detail website dan
area broad dipisahkan melalui `topic` dan `routingTopics`.

## Arsitektur

hello-polinema TIDAK menjalankan Laya sendiri. Routing area broad dilayani oleh
inference API **runlaya** yang berjalan terpisah, sehingga model Laya bisa
diganti (fine-tuned atau tidak) tanpa mengubah kode chatbot.

```
User -> hello-polinema (POST /v1/ask)
          -> runlaya (POST /v1/predict)  <- choice area routing Laya
          -> knowledge + Gemini          <- jawaban grounded
```

## Struktur repo

| Folder | Isi | Dijalankan di |
|---|---|---|
| `src/` | API `POST /v1/ask`, TypeScript + Fastify | Laptop, permanen |
| `knowledge/` | Knowledge base per topic detail + routing area (JSON) | Laptop |
| `tools/export-onnx/` | Ekspor checkpoint Laya ke ONNX, Python | the export machine, sekali per checkpoint |
| `data/` | Evaluasi routing dan dataset eksperimen | Lokal/Kaggle |

Model ONNX dan inference engine ada di repo `runlaya` terpisah.

## Dokumentasi

| Berkas | Isi |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Keputusan yang sudah dikunci. Jangan diubah tanpa persetujuan |
| [`API.md`](API.md) | Referensi endpoint `POST /v1/ask`, request/response, contoh |
| [`flowchart.md`](flowchart.md) | Alur chatbot dalam diagram Mermaid |
| [`tools/export-onnx/README.md`](tools/export-onnx/README.md) | Cara ekspor ONNX, alasan Torch CPU, langkah the export machine |

## Menjalankan API

Prasyarat: **runlaya** berjalan dengan model terdaftar (lihat repo runlaya,
cukup `./run` di sana).

```sh
# Install dependensi (wajib --ignore-scripts)
npm install --ignore-scripts

# Set konfigurasi (lihat .env.example)
#   API_TOKEN, GEMINI_API_KEY, PORT,
#   RUNLAYA_URL, RUNLAYA_TOKEN, RUNLAYA_MODEL
cp .env.example .env

npm start
```

Server berjalan di `http://localhost:3001` (sesuai `PORT`).
Dokumentasi interaktif (Scalar, dark mode) di `http://localhost:PORT/docs/`.

Jika runlaya tidak berjalan, `POST /v1/ask` mengembalikan
`503 routing_unavailable`. Tidak ada fallback Laya lokal, sesuai desain:
inference sepenuhnya di runlaya. Evaluasi routing-v1 dijalankan terpisah dengan
`npm run evaluate:routing:v1` setelah runlaya tersedia.

Detail endpoint dan contoh request/response di [`API.md`](API.md).

## Status

| Fase | Status | Keterangan |
|---|---|---|
| 0. Ekspor ONNX | Selesai | Model ONNX, dikelola di repo runlaya |
| 1. Verifikasi model | Selesai | Lewat `npm run verify` dengan contoh taxonomy-v1 (API runlaya) |
| 2. Evaluasi routing lama | Selesai | `choice` 80% vs `noul` 50% pada taxonomy lima label, 30 kalimat |
| 2b. Pilot dataset taxonomy-v1 | Berjalan | Batch pertama 16 item: 8/16; batch kedua: hard-negative 2/8, ambiguous candidate hit 5/8; review manusia selesai, 7 ambiguous memerlukan klarifikasi |
| 2a. Evaluasi taxonomy-v1 | Selesai | Baseline `laya-base`: 13/32 (40,6%) pada dataset awal, hasil tersimpan di `data/results/routing-v1-latest.json` |
| 3. API Fastify | Selesai | `POST /v1/ask` + Bearer + Scalar docs |
| 4. Jawaban Gemini | Selesai | `gemini-3.5-flash-lite` + fallback |
| 5. Integrasi runlaya | Selesai | Routing via API runlaya, tanpa Laya lokal |
