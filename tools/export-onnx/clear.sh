#!/bin/sh
# Bersihkan hasil ekspor, cache, atau seluruh lingkungan ekspor ONNX.
#
#   ./clear.sh           # menu interaktif
#   ./clear.sh 1         # langsung level 1
#   ./clear.sh 2 | 3
#
# Tiga level, dari paling ringan:
#
#   1  hasil ekspor saja            model-ml/, export.log
#   2  level 1 + semua cache        .local/hf, .local/pip-cache, .local/cache
#   3  bersih total                 level 2 + .venv, uv, Python 3.12, lockfile
#
# Semua path di dalam folder ini. Tidak ada yang disentuh di luar.
# Arsip versi ekspor pertama, requirements.lock.the export machine.txt, tidak pernah
# disentuh skrip ini karena sudah ter-commit di git.
set -eu

cd "$(dirname "$0")"

# Proteksi: jangan bersihkan saat ekspor sedang berjalan.
if pgrep -f "export_onnx.py" >/dev/null 2>&1; then
  echo "GAGAL: ada proses ekspor yang sedang berjalan (export_onnx.py)." >&2
  echo "       Tunggu sampai selesai atau hentikan dulu, baru bersihkan." >&2
  exit 1
fi

du_of() {
  # Cetak "ukuran  path" hanya kalau path ada. Harus selalu sukses
  # (status 0), karena set -e akan mematikan skrip kalau path absen.
  if [ -e "$1" ]; then
    printf "  %-22s %8s\n" "$1" "$(du -sh "$1" 2>/dev/null | cut -f1)"
  fi
}

confirm() {
  # confirm "pertanyaan" -> 0 kalau y, 1 kalau bukan. Default N.
  printf "%s [y/N]: " "$1"
  read -r ans || ans=""
  [ "$ans" = "y" ] || [ "$ans" = "Y" ]
}

LEVEL="${1:-}"

if [ -z "$LEVEL" ]; then
  echo "Pilih level pembersihan:"
  echo "  1  hasil ekspor saja"
  echo "  2  level 1 + semua cache"
  echo "  3  bersih total (venv, uv, Python, lockfile ikut)"
  printf "Level? [1/2/3, kosong = batal]: "
  read -r LEVEL || LEVEL=""
  [ -z "$LEVEL" ] && echo "Batal." && exit 0
fi

case "$LEVEL" in
  1)
    echo
    echo "Level 1: menghapus hasil ekspor saja"
    du_of model-ml
    du_of export.log
    echo
    echo "  Efek:"
    echo "  - Hasil ekspor model-ml/ HILANG, tidak bisa dikirim ke laptop lagi"
    echo "  - Setup ulang : TIDAK PERLU, venv dan cache tetap utuh"
    echo "  - Run ulang   : PERLU kalau mau hasil lagi, ~10 menit (checkpoint"
    echo "                  masih di cache, dependensi tetap terpasang)"
    echo
    if ! confirm "Lanjutkan?"; then echo "Batal." && exit 0; fi
    rm -rf model-ml export.log
    echo "Selesai. model-ml dan export.log dihapus."
    ;;

  2)
    echo
    echo "Level 2: menghapus hasil ekspor dan semua cache"
    du_of model-ml
    du_of export.log
    du_of .local/hf
    du_of .local/pip-cache
    du_of .local/cache
    echo
    echo "  Efek:"
    echo "  - Semua di level 1, plus checkpoint Hugging Face dan cache pip/uv"
    echo "  - Checkpoint (~700 MB) diunduh ulang saat run berikutnya"
    echo "  - torch dan dependensi TETAP terpasang di .venv, tidak diunduh ulang"
    echo "  - Setup ulang : TIDAK PERLU, venv tetap utuh"
    echo "  - Run ulang   : PERLU kalau mau hasil lagi, ~15-20 menit"
    echo
    if ! confirm "Lanjutkan?"; then echo "Batal." && exit 0; fi
    rm -rf model-ml export.log .local/hf .local/pip-cache .local/cache
    echo "Selesai. Hasil ekspor dan cache dihapus, venv tetap ada."
    ;;

  3)
    echo
    echo "Level 3: BERSIH TOTAL, mengembalikan folder ke kondisi setelah git clone"
    du_of model-ml
    du_of export.log
    du_of .local
    du_of .venv
    du_of requirements.lock.txt
    echo
    echo "  Efek:"
    echo "  - Semua di level 2, plus venv, uv, Python 3.12, dan lockfile"
    echo "  - requirements.lock.txt (hasil freeze ekspor terakhir) HILANG."
    echo "    Arsip ekspor pertama aman: requirements.lock.the export machine.txt ada"
    echo "    di git, dan run.sh menulis lockfile baru setiap ekspor."
    echo "  - Setup ulang : PERLU, ./setup.sh (~2 menit)"
    echo "  - Run ulang   : PERLU, ~20-30 menit dari nol"
    echo
    if ! confirm "Lanjutkan?"; then echo "Batal." && exit 0; fi
    printf "Ketik HAPUS untuk konfirmasi terakhir: "
    read -r word || word=""
    if [ "$word" != "HAPUS" ]; then echo "Batal." && exit 0; fi
    rm -rf model-ml export.log .local .venv requirements.lock.txt
    echo "Selesai. Folder bersih total. Bangun ulang dengan: ./setup.sh lalu ./run.sh"
    ;;

  *)
    echo "GAGAL: level tidak dikenal '$LEVEL'. Pakai 1, 2, atau 3." >&2
    exit 1
    ;;
esac

echo
echo "Sisa isi folder:"
ls -A
