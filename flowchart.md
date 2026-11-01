# Flowchart chatbot

Runtime menjawab pengguna sama pada kedua rancangan. Training tidak menyimpan fakta kampus ke dalam Laya dan tidak mengubah tabel keputusan.

Routing runtime memakai satu pertanyaan `choice` yang memilih satu area broad.
Teks instruksi dan criteria routing dijaga tetap untuk evaluasi. Teks mentah
pengguna hanya dikirim ke router dan model jawaban sesuai alur API, bukan ke
model jawaban sebagai instruksi yang tidak terkait knowledge.

## Arsitektur dan alur ekspor

Ekspor ONNX terjadi sekali di the export machine. Laptop tidak pernah memuat PyTorch dan tidak pernah mengunduh model dari Hugging Face. Model dimuat oleh runlaya dari folder model hasil ekspor.

```mermaid
flowchart LR
  subgraph the export machine["the export machine, sekali jalan"]
    A["convaiinnovations/laya, subfolder multilingual"] --> B["laya-ts/scripts/export_onnx.py"]
    B --> C{"verify torch vs ONNX, selisih di bawah 1e-4?"}
    C -->|tidak| D["Ekspor gagal, jangan dilanjutkan"]
    C -->|ya| E["encoder.onnx + encoder.onnx.data<br/>head.onnx + head.onnx.data<br/>tokenizer.json, rl_agent_config.json"]
  end
  subgraph laptop["Laptop, permanen"]
    F["hello-polinema, Fastify"] --> G["runlaya, model ONNX"]
    G --> H["runlaya/models/<model-id>/"]
  end
  E -->|"salin sekitar 1,3 GB"| H
```

Catatan:

- Checkpoint multilingual lebih kecil dari yang Inggris, karena mmBERT-base 322 juta parameter, bukan ModernBERT-large 421 juta.
- Hasil ekspor enam berkas: graf `encoder.onnx` (2,6 MB) dan `head.onnx` (233 KB), bobotnya di `encoder.onnx.data` (1,23 GB) dan `head.onnx.data` (60 MB), plus `tokenizer.json` (34 MB) dan `rl_agent_config.json`. Graf dipisah dari bobot oleh `torch.onnx.export`.
- Setelah fine-tune, langkah ini diulang dengan folder checkpoint hasil fine-tune sebagai sumber.

## Tanpa training

Model yang dipakai ditentukan oleh `RUNLAYA_MODEL`. Baseline taxonomy-v1 harus
diuji pada dataset evaluasi terpisah sebelum threshold atau training diputuskan.

```mermaid
flowchart TD
  A["POST /v1/ask"] --> B{"Authorization Bearer valid?"}
  B -->|tidak| C["401, Laya tidak dipanggil"]
  B -->|ya| D["runlaya /v1/predict, satu forward pass"]
  D --> E["Satu choice: area routing broad + luar-topik"]
  E --> F{"Prediksi area dikenal dan bukan luar-topik?"}
  F -->|tidak| G["Kalimat tolak tetap plus menu area"]
  F -->|ya| H["Muat knowledge dengan routingTopics sesuai"]
  H --> I{"Knowledge tersedia?"}
  I -->|tidak| J["Pesan knowledge belum tersedia plus follow-up statis"]
  I -->|ya| K["Jawab berdasarkan knowledge area"]
  K --> L["Generate follow-up grounded atau fallback statis"]
  L --> M["Balasan: jawaban, sumber, follow-up, status area"]
  G --> N["Selesai, model jawaban tidak dipanggil"]
  J --> O["Selesai"]
  M --> P["Selesai"]
```

Demo pertama boleh menggunakan fallback isi knowledge tanpa Gemini. Model jawaban dipakai setelah area routing dan knowledge yang dimuat terbukti.

## Dengan training

Training terjadi di luar permintaan pengguna. Dataset dan evaluasi harus memakai
snapshot taxonomy yang sama, dan perubahan broad area menjadi taxonomy baru.
Notebook resmi selalu mulai dari model dasar, bukan dari checkpoint hasil
fine-tune sebelumnya. Setelah bobot baru dipasang, criteria dan ambang diukur
ulang pada validasi.

```mermaid
flowchart TD
  A["Dataset taxonomy-v1 yang sudah dibekukan"] --> B["Split train, validasi, test independen"]
  B --> C["Fine-tune di Kaggle 2x T4"]
  C --> D["Folder checkpoint"]
  D --> E["Ekspor ONNX sekali di the export machine"]
  E --> F["Ukur criteria dan ambang ulang pada validasi"]
  F --> G["Pasang model fine-tuned di runlaya"]
  G --> H["POST /v1/ask"]
  H --> I["Satu choice taxonomy-v1"]
  I --> J["Pilih satu area routing atau luar-topik"]
  J --> K["Knowledge item dengan routingTopics sesuai"]
  K --> L["Jawaban grounded dan follow-up"]
  L --> M["Evaluasi pada test independen yang sama"]
```

## Keputusan format routing

Runtime dan evaluasi taxonomy-v1 memakai satu `choice`, bukan beberapa `noul`
independen. `choice` mengembalikan satu pemenang, sehingga pertanyaan
multi-topik dirutekan ke area dominan. `luar-topik` menjadi salah satu pilihan
untuk penolakan.

`noul` tetap tersedia di runlaya dan catatan eksperimen lama, tetapi hasil
historis `noul` tidak boleh dibandingkan langsung dengan runtime taxonomy-v1.

```mermaid
flowchart TD
  A["Dataset taxonomy-v1"] --> B["Uji choice dengan criteria taxonomy-v1"]
  B --> C{"Area dominan tepat dan luar-topik tertolak?"}
  C -->|ya| D["Bekukan snapshot dan gunakan untuk baseline"]
  C -->|tidak| E["Perbaiki dataset atau criteria, lalu evaluasi ulang"]
  D --> F["Fine-tune hanya jika error sistem membenarkannya"]
```

## Yang tidak berubah

- Fakta kampus tetap berada di knowledge layer, bukan di model Laya.
- `choice` tetap memilih satu area dominan, sedangkan detail dapat lintas area
  melalui `routingTopics`.
- Model jawaban hanya memakai knowledge yang dipilih dan sumber resminya.
- Pertanyaan di luar topik ditolak oleh kode, bukan oleh model generatif.
- Angka akhir evaluasi hanya berasal dari test independen setelah taxonomy dan
  criteria dibekukan.
