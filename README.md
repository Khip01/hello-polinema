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
| [`flowchart.md`](flowchart.md) | Alur chatbot dalam diagram Mermaid |
| [`tools/export-onnx/README.md`](tools/export-onnx/README.md) | Cara ekspor ONNX, alasan Torch CPU, langkah the export machine |

## Menyiapkan lingkungan TypeScript

```sh
npm install --ignore-scripts
npm run setup:laya
```

`--ignore-scripts` wajib: script `postinstall` `onnxruntime-node` menggantung di
mesin pengembangan ini. Alasannya ada di `AGENTS.md`.

## Status

Backend belum ada. Yang sudah selesai: keputusan arsitektur terkunci, submodule
`laya-ts` terpasang dan ter-build, dan skrip ekspor ONNX siap. Ekspor sendiri
belum dijalankan karena server the export machine masih offline.
