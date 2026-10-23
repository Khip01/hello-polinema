# hello-polinema

Chatbot informasi Politeknik Negeri Malang.

Alurnya: model keputusan Laya menilai topik pesan pengguna, kode memilih kartu
statis yang sesuai, lalu model peringkas meringkas kartu itu. Nama yang tepat
adalah **routing topik, kartu statis, lalu peringkas**, bukan RAG.

Fakta kampus tidak disimpan di dalam model. Kartu ditulis manual dari situs
resmi, dan Laya hanya menilai apakah pesan pengguna menanyakan topik tertentu.

## Isi repo

Repo ini satu monorepo dengan dua bagian.

| Folder | Isi | Dijalankan di |
|---|---|---|
| `src/` | API `POST /v1/ask`, TypeScript + Fastify | Laptop, permanen |
| `tools/export-onnx/` | Ekspor checkpoint Laya ke ONNX, Python | the export machine, sekali per checkpoint |
| `vendor/laya/` | Submodule `laya-ts` (v0.3.26), dipakai `src/` | Laptop |
| `cards/` | Kartu statis per topik | Laptop |
| `data/` | Kalimat berlabel untuk fine-tune | Kaggle |

## Dokumentasi

| Berkas | Isi |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Keputusan yang sudah dikunci. Jangan diubah tanpa persetujuan |
| [`API.md`](API.md) | Referensi endpoint `POST /v1/ask`, request/response, contoh |
| [`flowchart.md`](flowchart.md) | Alur chatbot dalam diagram Mermaid |
| [`tools/export-onnx/README.md`](tools/export-onnx/README.md) | Cara ekspor ONNX, alasan Torch CPU, langkah the export machine |

## Menjalankan API

```sh
# Install dependensi (wajib --ignore-scripts)
npm install --ignore-scripts

# Build laya-ts
npm run setup:laya

# Set token API dan jalankan
export API_TOKEN=rahasia-anda
npm start
```

Server berjalan di `http://localhost:3000`. Dokumentasi interaktif (Swagger UI dark mode) di `http://localhost:3000/docs`.

Detail endpoint dan contoh request/response di [`API.md`](API.md).

## Status

| Fase | Status | Keterangan |
|---|---|---|
| 0. Ekspor ONNX | Selesai | Model di `model/` (6 berkas, 1,3 GB) |
| 1. Verifikasi model | Selesai | Load 23 detik, RSS 876 MB, latensi 2,4-5,1 detik |
| 2. Evaluasi routing | Selesai | `choice` 80% vs `noul` 50% (30 kalimat) |
| 3. API Fastify | Selesai | `POST /v1/ask` + Bearer + Scalar docs |
| 4. Peringkas Gemini | Selesai | `gemini-3.5-flash-lite` + fallback |
