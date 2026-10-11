# Ekspor ONNX

Mengubah checkpoint Laya menjadi format ONNX yang dibaca `laya-ts` di proyek
TypeScript. Dijalankan **sekali per checkpoint**, di the export machine, bukan di laptop.

Hasilnya enam berkas di `model-ml/`, hasil ekspor pertama yang terverifikasi:

| Berkas | Ukuran | Isi |
|---|---|---|
| `encoder.onnx` | 2,6 MB | Graf encoder saja |
| `encoder.onnx.data` | 1,23 GB | Bobot encoder, external data |
| `head.onnx` | 233 KB | Graf decision head |
| `head.onnx.data` | 60 MB | Bobot head |
| `tokenizer.json` | 34 MB | Tokenizer mmBERT |
| `rl_agent_config.json` | 472 B | Konfigurasi head dan temperatur |

`torch.onnx.export` memisahkan graf dan bobot: berkas `.onnx` hanya graf,
bobot ikut berkas `.data` di sebelahnya. `laya-ts` memuat keduanya. Total
sekitar 1,3 GB.

## Cara pakai

Butuh Python 3.10 sampai 3.13 **di dalam venv**, dan koneksi ke
`huggingface.co`.

```sh
cd tools/export-onnx
./setup.sh    # sekali: uv + Python 3.12 + venv, semua di dalam folder ini
./run.sh      # tiap ekspor: torch, laya, ekspor, gerbang mutu, lock
```

`setup.sh` menyiapkan lingkungan tanpa sudo dan tanpa menyentuh `~`. Python
sistem dibiarkan apa adanya, karena venv memakai Python 3.12 milik `uv`.

`run.sh` melanjutkan sisanya: memeriksa versi Python di dalam venv, memasang
torch CPU, memasang `laya[onnx]`, menjalankan ekspor, memeriksa gerbang mutu,
dan mengunci versi ke `requirements.lock.txt`.

### Semua project-scoped

Seluruh lingkungan hidup di dalam folder ini, supaya di server bersama tidak
ada residu di home. Hapus folder ini = bersih semua.

| Komponen | Lokasi | Diatur lewat |
|---|---|---|
| Binary `uv` | `.local/bin/uv` | `UV_INSTALL_DIR` |
| Python 3.12 milik uv | `.local/python/` | `UV_PYTHON_INSTALL_DIR` |
| Cache uv | `.local/cache/` | `UV_CACHE_DIR` |
| Cache pip | `.local/pip-cache/` | `PIP_CACHE_DIR` di `run.sh` |
| Cache Hugging Face | `.local/hf/` | `HF_HOME` di `run.sh` |
| venv | `.venv/` | dibuat `setup.sh` |

Installer `uv` dijalankan dengan `UV_NO_MODIFY_PATH=1`, jadi tidak ada shell rc
yang ditulis dan PATH tidak diubah. Tanpa pen-scope ini, pip menulis ke
`~/.cache/pip` dan Hugging Face ke `~/.cache/huggingface`, residu yang tidak
terhapus walau folder proyek dihapus.

### Membongkar: `clear.sh`

```sh
./clear.sh          # menu interaktif, atau langsung: ./clear.sh 1|2|3
```

Tiga level, dari ringan ke total, dengan konfirmasi `[y/N]` (Enter = batal)
dan tabel efek sebelum setiap penghapusan:

| Level | Menghapus | Ukuran | Setup ulang | Run ulang |
|---|---|---|---|---|
| 1 | `model-ml/`, `export.log` | ~1,3 GB | tidak | perlu, ~10 menit |
| 2 | level 1 + semua cache (`.local/hf`, pip, uv) | ~2,5 GB | tidak | perlu, ~15-20 menit |
| 3 | level 2 + `.venv`, uv, Python 3.12, `requirements.lock.txt` | ~5 GB | perlu, `./setup.sh` | perlu, ~20-30 menit |

Proteksi bawaan:

- Menolak jalan kalau ada proses ekspor yang sedang berjalan.
- Level 3 butuh konfirmasi dua kali, yang kedua mengetik `HAPUS`.
- Tidak pernah menyentuh file di luar folder ini.
- `requirements.lock.the export machine.txt` (arsip ekspor pertama) tidak pernah disentuh,
  karena sudah ter-commit di git. `requirements.lock.txt` yang dihapus di
  level 3 hanya hasil freeze ekspor terakhir, dan `run.sh` menulisnya lagi.

Tanpa `clear.sh`, membongkar manual: `rm -rf .local .venv`.

### Skenario lain

`run.sh` mendeteksi venv yang sudah ada dan memakainya apa adanya. Variabel
`PYTHON_BIN` hanya dipakai kalau `run.sh` sendiri yang membuat venv, misalnya
kalau sistem punya `python3.12` tanpa `uv`:

```sh
PYTHON_BIN=python3.12 ./run.sh
```

Untuk checkpoint lain, misalnya setelah fine-tune:

```sh
MODEL_SUBFOLDER=typed-decisions OUT_DIR=model-td ./run.sh
```

Untuk checkpoint lokal hasil fine-tune, pakai `export_onnx.py` langsung dengan
`--model-dir <folder-checkpoint>` sebagai ganti `--repo` dan `--subfolder`.

## Gerbang mutu

Skrip ekspor membandingkan keluaran PyTorch dan ONNX dan **gagal** kalau
selisihnya di atas `1e-4`. Verifikasi berjalan di dua panjang sekuens, termasuk
melewati jendela `local_attention=128`, supaya lapisan sliding-window ikut teruji.

`run.sh` menghentikan proses kalau keluaran `verify ok ... within 1e-4` tidak
muncul. Jangan memakai hasil ekspor yang gagal.

## Versi yang dipin

| Paket | Versi | Alasan |
|---|---|---|
| `laya[onnx]` | `0.3.26` | Sama dengan tag submodule `vendor/laya` (`v0.3.26`), jadi sisi Python dan TypeScript satu versi |
| `torch` | `2.14.0` | Mengikuti `TORCH_VERSION` di Dockerfile resmi `NandhaKishorM/laya`. Ini satu-satunya pin eksplisit di repo resmi |

Dependensi lain (`transformers`, `safetensors`, `huggingface_hub`, `numpy`,
`onnx`, `onnxruntime`, `onnxscript`) tidak dipin, mengikuti kebutuhan `laya`.
Setelah ekspor berhasil, `requirements.lock.txt` mengunci versi persis yang
terbukti jalan. Itu catatan reprodusibilitas untuk skripsi.

Ekspor pertama yang lulus gerbang mutu sudah tercatat di
`requirements.lock.the export machine.txt` (the export machine, 11 Oktober 2026):
`transformers 5.19.0`, `onnxruntime 1.31.0`, `torch 2.14.0+cpu`,
`laya 0.3.26`, dan seluruh dependensinya.

### Versi onnxruntime ekspor vs konsumsi

Sisi ekspor memakai `onnxruntime` 1.31.0 (Python), sisi konsumsi memakai
`onnxruntime-node` 1.30.0 (TypeScript). Versinya berbeda dan itu aman:
kompatibilitas ONNX dijaga di level opset, bukan versi runtime, dan graf
dihasilkan dengan `opset 18` yang didukung keduanya. Yang penting versi
`laya` Python dan `laya-ts` TypeScript tetap satu tag (`v0.3.26`).

## Kenapa Torch CPU, bukan CUDA

Ini pertanyaan yang wajar, jadi alasannya lengkap.

**1. Skrip ekspor tidak pernah menyentuh GPU.** Tidak ada `.cuda()`, tidak ada
`.to("cuda")`, tidak ada pemilihan device sama sekali. Model ditelusuri di CPU,
dan verifikasinya memaksa `CPUExecutionProvider`:

```python
enc  = ort.InferenceSession(enc_path,  providers=["CPUExecutionProvider"])
head = ort.InferenceSession(head_path, providers=["CPUExecutionProvider"])
```

Kalau kode tidak memanggil GPU, punya GPU tidak mempercepat apa pun.

**2. Graf yang diekspor dibuat di jalur CPU, sama dengan jalur pemakaian.**
Sisi konsumsi (`onnxruntime-node` di laptop) berjalan di CPU. Kalau CUDA
terpasang, PyTorch memuat kernel GPU yang berbeda, dan `torch.export` bisa
menghasilkan graf berbeda. Kita mau graf dibuat di jalur yang sama dengan jalur
eksekusinya.

**3. Menghindari kernel flash-attention CUDA pada ModernBERT.** Perhatian
ModernBERT di `torch.export` memakai `scaled_dot_product_attention`, yang di
CUDA memakai kernel flash-attention. Pada beberapa kombinasi PyTorch dan cuDNN,
kernel itu gagal ditelusuri. Dengan torch CPU, jalur itu tidak pernah ada,
sehingga masalah ini mustahil muncul.

**4. Ukuran dan kompleksitas.** Torch CPU sekitar 200 MB. Torch CUDA dari PyPI
menarik paket `nvidia-*` sekitar 2 sampai 3 GB, plus harus cocok dengan driver
GPU. Lebih banyak yang bisa salah, tanpa manfaat.

### Pengaruh ke kecepatan

| Pertanyaan | Jawaban |
|---|---|
| Komputasi | Tidak ada bedanya. Kode tidak memakai GPU. |
| Lama training | Tidak relevan. Training di Kaggle 2x T4, mesin lain. Torch di the export machine tidak berhubungan. |
| Lama ekspor | Sedikit lebih cepat di CPU. Waktu didominasi tracing dan penulisan berkas. CUDA hanya menambah inisialisasi beberapa detik dan overhead transfer CPU-GPU. |

### Kenapa `--index-url`, bukan `--extra-index-url`

Dengan `--extra-index-url`, pip membandingkan versi dari kedua index dan memilih
yang tertinggi. Index CPU punya `2.14.0` dan `2.14.1`, sedangkan PyPI punya
build CUDA `2.14.1`. Hasilnya pip mengambil CUDA. Karena itu `run.sh` memakai
`--index-url` khusus untuk torch CPU, dan memasangnya **sebelum**
`requirements.txt`. Saat `laya[onnx]` dipasang, syarat `torch>=2.0.0` sudah
terpenuhi sehingga pip tidak mengunduh ulang.

## Perkiraan sumber daya

| Bagian | Ukuran |
|---|---|
| `.local/` (uv, Python 3.12, cache uv) | sekitar 150 MB |
| venv + torch + dependensi | sekitar 2 GB |
| Cache pip di dalam `.local/pip-cache/` | sementara sekitar 1 GB |
| Cache Hugging Face di `.local/hf/` | sekitar 700 MB |
| Hasil `model-ml/` | sekitar 1,3 GB |
| Total di dalam folder | sekitar 5 GB |

Semua angka di atas masuk ke dalam folder ini, bukan ke `~`. Setelah ekspor
berhasil, cache bisa dibongkar untuk kembali ruang: `./clear.sh 2` menghapus
cache dan hasil ekspor tapi menyimpan venv. Bangun ulang dari nol:
`./clear.sh 3` lalu `./setup.sh` lalu `./run.sh`. Perkiraan waktu: 5 sampai
15 menit, tergantung kecepatan unduh dan CPU. Ekspor murni CPU dan tidak
butuh GPU.

## Setelah ekspor

Setelah ekspor, kirim hasil ke laptop. Targetnya folder `model/` di dalam
repo laptop (gitignored, track lewat `.gitkeep`):

```sh
# di laptop, dari root repo:
mkdir -p model
rsync -avP \
  <export-user>@<export-host>:/path/to/export/model-ml/ \
  model/
```

Status: **ekspor pertama dan transfer selesai**, 11 Oktober 2026. Ekspor
kedua dari lingkungan kosong menghasilkan graf byte-per-byte identik
(ekspor #2, 18:29) dan lulus gerbang mutu dengan selisih logits di bawah
1e-6. Transfer berjalan 23 menit untuk 1,3 GB lewat tailscale.

## Dependensi

Ada dua distribusi berbeda dari proyek Laya, dan penting untuk tidak
tertukar:

| | `vendor/laya` (submodule git) | paket `laya` (PyPI) |
|---|---|---|
| Isi | Folder `laya-ts/`, kode TypeScript | Folder `laya/`, kode Python |
| Dipakai oleh | `src/` di laptop | folder ini, di the export machine |
| Cara ambil | `git submodule` | `pip install` |
| Fungsi | Inference ONNX di API | Ekspor model ke ONNX |

Repo `NandhaKishorM/laya` memuat keduanya sekaligus. `pip install laya`
mengambil bagian Python-nya saja.

Folder ini bergantung pada:

| Sumber | Yang diambil |
|---|---|
| PyPI | `laya[onnx]==0.3.26`, memberi `laya.common.build_model` yang diimpor `export_onnx.py` |
| PyPI | `torch==2.14.0` dari index CPU, plus `safetensors`, `huggingface_hub`, `numpy`, `onnxruntime`, `onnxscript` |
| Hugging Face | checkpoint `convaiinnovations/laya`, subfolder `multilingual` |
| Repo ini | hanya berkas skrip `export_onnx.py` |

Yang **tidak** dipakai: folder `vendor/laya`. the export machine tidak perlu men-clone
submodule itu untuk menjalankan ekspor. Cukup sparse-checkout folder ini, lalu
`pip install`.

Ini bukan berarti folder ini bebas dependensi. Maksudnya, dependensinya datang
lewat `pip` dari PyPI, bukan lewat folder git. Karena itu `laya` di PyPI dipin
di `0.3.26`, sama dengan tag submodule `v0.3.26`. Kalau versinya berbeda, graf
ONNX atau `laya_config.json` yang dihasilkan bisa tidak dikenali runtime
TypeScript.

## Asal-usul skrip

`export_onnx.py` disalin apa adanya dari
`NandhaKishorM/laya` pada tag `v0.3.26`, berkas
`laya-ts/scripts/export_onnx.py`. Disalin ke folder ini supaya the export machine bisa
sparse-checkout hanya folder ini tanpa ikut menarik submodule `vendor/laya`.

Kalau submodule diperbarui, bandingkan ulang dengan
`vendor/laya/laya-ts/scripts/export_onnx.py` dan salin lagi kalau ada perubahan.
