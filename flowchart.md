# Flowchart chatbot

Runtime menjawab pengguna sama pada kedua rancangan. Training tidak menyimpan fakta kampus ke dalam Laya dan tidak mengubah tabel keputusan.

Teks instruksi `noul` pendek dan tetap. Yang berubah-ubah hanya pesan pengguna. Teks mentah pengguna tidak pernah dikirim ke model peringkas.

## Arsitektur dan alur ekspor

Ekspor ONNX terjadi sekali di the export machine. Laptop tidak pernah memuat PyTorch dan tidak pernah mengunduh model dari Hugging Face, karena `Agent.load` diberi `localDir` yang menunjuk hasil ekspor.

```mermaid
flowchart LR
  subgraph the export machine["the export machine, sekali jalan"]
    A["convaiinnovations/laya, subfolder multilingual"] --> B["laya-ts/scripts/export_onnx.py"]
    B --> C{"verify torch vs ONNX, selisih di bawah 1e-4?"}
    C -->|tidak| D["Ekspor gagal, jangan dilanjutkan"]
    C -->|ya| E["encoder.onnx + encoder.onnx.data<br/>head.onnx + head.onnx.data<br/>tokenizer.json, rl_agent_config.json"]
  end
  subgraph laptop["Laptop, permanen"]
    F["hello-polinema, Fastify"] --> G["laya-ts, Agent.load dengan localDir"]
    G --> H["/path/to/external-workspace/hello-polinema-model"]
  end
  E -->|"salin sekitar 1,3 GB"| H
```

Catatan:

- Checkpoint multilingual lebih kecil dari yang Inggris, karena mmBERT-base 322 juta parameter, bukan ModernBERT-large 421 juta.
- Hasil ekspor enam berkas: graf `encoder.onnx` (2,6 MB) dan `head.onnx` (233 KB), bobotnya di `encoder.onnx.data` (1,23 GB) dan `head.onnx.data` (60 MB), plus `tokenizer.json` (34 MB) dan `rl_agent_config.json`. Graf dipisah dari bobot oleh `torch.onnx.export`.
- Setelah fine-tune, langkah ini diulang dengan folder checkpoint hasil fine-tune sebagai sumber.

## Tanpa training

Model yang dipakai adalah `laya-multilingual` bawaan, zero-shot. Ambang diukur dulu pada 20 sampai 30 kalimat berlabel. `0,70` tidak dipakai sebelum diukur.

```mermaid
flowchart TD
  A["POST /v1/ask"] --> B{"Authorization Bearer valid?"}
  B -->|tidak| C["401, Laya tidak dipanggil"]
  B -->|ya| D["laya-ts, Agent.predict, satu forward pass"]
  D --> E["Lima noul: profil, jurusan, pendaftaran, kontak, penyisipan"]
  E --> F{"Ada topik konten di atas ambang?"}
  F -->|tidak| G{"Penyisipan di atas ambang?"}
  G -->|ya| H["Kalimat tolak tetap plus menu"]
  G -->|tidak| I["Menu topik saja"]
  F -->|ya| J["Gabungkan semua kartu topik yang lolos"]
  J --> K{"Penyisipan di atas ambang?"}
  K -->|tidak| L["Peringkas: kartu utuh, instruksi ringkas, label topik saja"]
  K -->|ya| M["Peringkas: kartu pendek dan instruksi ringkas saja"]
  M --> N["Kode menempel kalimat tolak tetap"]
  L --> O["Balasan: ringkasan, tautan, pertanyaan lanjutan, status topik"]
  N --> O
  H --> P["Selesai, model peringkas tidak dipanggil"]
  I --> P
```

Demo pertama boleh berhenti sebelum peringkas: kartu yang lolos dikirim utuh. Model peringkas baru dipakai setelah pilihan topiknya terbukti.

## Dengan training

Training terjadi di luar permintaan pengguna. Notebook resmi selalu mulai dari model dasar, bukan dari checkpoint hasil fine-tune sebelumnya. Setelah bobot baru dipasang, ambang zero-shot tidak dipakai lagi.

```mermaid
flowchart TD
  A["1.560 kalimat berlabel, lima noul"] --> B["Satu kalimat hanya masuk satu bagian"]
  B --> C["Latih 1.092, validasi 234, uji 234"]
  C --> D["Kaggle 2x T4, mulai dari laya-multilingual"]
  D --> E["Folder checkpoint"]
  E --> F["Ekspor ONNX sekali di the export machine"]
  F --> G["Ukur ambang ulang pada 234 validasi"]
  G --> H["Agent.load dengan localDir hasil fine-tune"]
  H --> I["POST /v1/ask"]
  I --> J{"Authorization Bearer valid?"}
  J -->|tidak| K["401, Laya tidak dipanggil"]
  J -->|ya| L["Agent.predict, satu forward pass"]
  L --> M["Lima noul yang sama, teks instruksi tidak diubah"]
  M --> N{"Ada topik konten di atas ambang baru?"}
  N -->|tidak| O{"Penyisipan di atas ambang baru?"}
  O -->|ya| P["Kalimat tolak tetap plus menu"]
  O -->|tidak| Q["Menu topik saja"]
  N -->|ya| R["Gabungkan semua kartu topik yang lolos"]
  R --> S{"Penyisipan di atas ambang baru?"}
  S -->|tidak| T["Peringkas: kartu utuh, instruksi ringkas, label topik saja"]
  S -->|ya| U["Peringkas: kartu pendek dan instruksi ringkas saja"]
  U --> V["Kode menempel kalimat tolak tetap"]
  T --> W["Balasan: ringkasan, tautan, pertanyaan lanjutan, status topik"]
  V --> W
  P --> X["Selesai, model peringkas tidak dipanggil"]
  Q --> X
```

## Titik keputusan `noul`

Lima `noul` adalah dasar seluruh routing. Model resmi memperingatkan bahwa `noul` bisa mengikuti label opsinya, `false` dan `true`, bukan isi `state`. Kalau hasilnya macet, pertanyaan yang sama diubah menjadi `choice` dua opsi dengan kunci netral dan deskripsi ya atau tidak sebagai isi opsi.

```mermaid
flowchart TD
  A["20 sampai 30 kalimat berlabel"] --> B["Uji lima noul zero-shot"]
  B --> C{"Skor noul memisahkan ya dan tidak dengan wajar?"}
  C -->|ya| D["Pakai noul, ukur ambang dari hasil"]
  C -->|tidak| E["Ubah ke choice dua opsi, kunci netral"]
  E --> F["Uji ulang pada kalimat yang sama"]
  F --> D
  D --> G["Kunci ambang, lanjut ke peringkas"]
```

## Yang tidak berubah

- Empat kartu tetap ditulis dari situs resmi. Isinya tidak masuk data latih.
- Lebih dari satu topik lolos: kartunya digabung, bukan dipilih satu pemenang.
- Model peringkas tidak diminta melarang pengguna.
- Angka akhir akurasi hanya dari 234 kalimat uji, setelah ambang dikunci di validasi.
