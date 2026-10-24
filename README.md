# hello-polinema

Chatbot informasi Politeknik Negeri Malang.

Alurnya: model keputusan Laya menilai topik pesan pengguna, kode memilih kartu
statis yang sesuai, lalu model peringkas meringkas kartu itu. Nama yang tepat
adalah **routing topik, kartu statis, lalu peringkas**, bukan RAG.

Fakta kampus tidak disimpan di dalam model. Kartu ditulis manual dari situs
resmi, dan Laya hanya menilai apakah pesan pengguna menanyakan topik tertentu.

## Arsitektur

hello-polinema TIDAK menjalankan Laya sendiri. Routing topik dilayani oleh
inference API **runlaya** yang berjalan terpisah, sehingga model Laya bisa
diganti (fine-tuned atau tidak) tanpa mengubah kode chatbot.

```
User -> hello-polinema (POST /v1/ask)
          -> runlaya (POST /v1/predict)  <- routing topik Laya
          -> knowledge base + Gemini     <- jawaban natural
```

## Struktur repo

| Folder | Isi | Dijalankan di |
|---|---|---|
| `src/` | API `POST /v1/ask`, TypeScript + Fastify | Laptop, permanen |
| `knowledge/` | Knowledge base per topik (format JSON) | Laptop |
| `tools/export-onnx/` | Ekspor checkpoint Laya ke ONNX, Python | the export machine, sekali per checkpoint |
| `data/` | Kalimat berlabel untuk fine-tune | Kaggle |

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
inference sepenuhnya di runlaya.

Detail endpoint dan contoh request/response di [`API.md`](API.md).

## Status

| Fase | Status | Keterangan |
|---|---|---|
| 0. Ekspor ONNX | Selesai | Model ONNX, dikelola di repo runlaya |
| 1. Verifikasi model | Selesai | Lewat `npm run verify` (API runlaya) |
| 2. Evaluasi routing | Selesai | `choice` 80% vs `noul` 50% (30 kalimat) |
| 3. API Fastify | Selesai | `POST /v1/ask` + Bearer + Scalar docs |
| 4. Peringkas Gemini | Selesai | `gemini-3.5-flash-lite` + fallback |
| 5. Integrasi runlaya | Selesai | Routing via API runlaya, tanpa Laya lokal |
