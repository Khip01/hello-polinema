#!/bin/sh
# Remove ONNX export output, caches, or the complete export environment.
#
#   ./clear.sh           # interactive menu
#   ./clear.sh 1         # run level 1 directly
#   ./clear.sh 2 | 3
#
# Three levels, from lightest to most complete:
#
#   1  export output only           model-ml/, export.log
#   2  level 1 + all caches         .local/hf, .local/pip-cache, .local/cache
#   3  complete cleanup             level 2 + .venv, uv, Python 3.12, lock file
#
# All paths are inside this folder. Nothing outside it is touched.
# The first-export archive, requirements.lock.verified.txt, is preserved.
set -eu

cd "$(dirname "$0")"

# Safety check: do not clean while an export is running.
if pgrep -f "export_onnx.py" >/dev/null 2>&1; then
  echo "ERROR: an export process is running (export_onnx.py)." >&2
  echo "       Wait for it to finish or stop it before cleaning." >&2
  exit 1
fi

du_of() {
  # Print "size  path" only when the path exists. Always return success
  # because set -e would stop the script when a path is absent.
  if [ -e "$1" ]; then
    printf "  %-22s %8s\n" "$1" "$(du -sh "$1" 2>/dev/null | cut -f1)"
  fi
}

confirm() {
  # confirm "question" -> 0 for y, 1 otherwise. Default is N.
  printf "%s [y/N]: " "$1"
  read -r ans || ans=""
  [ "$ans" = "y" ] || [ "$ans" = "Y" ]
}

LEVEL="${1:-}"

if [ -z "$LEVEL" ]; then
  echo "Choose a cleanup level:"
  echo "  1  export output only"
  echo "  2  level 1 + all caches"
  echo "  3  complete cleanup (venv, uv, Python, and lock file)"
  printf "Level? [1/2/3, empty = cancel]: "
  read -r LEVEL || LEVEL=""
  [ -z "$LEVEL" ] && echo "Cancelled." && exit 0
fi

case "$LEVEL" in
  1)
    echo
    echo "Level 1: remove export output only"
    du_of model-ml
    du_of export.log
    echo
    echo "  Effects:"
    echo "  - Export output model-ml/ will be removed and cannot be copied again"
    echo "  - Setup again: NOT REQUIRED; the venv and caches remain"
    echo "  - Run again   : REQUIRED to recreate the output, ~10 minutes (checkpoint"
    echo "                  remains cached and dependencies stay installed)"
    echo
    if ! confirm "Continue?"; then echo "Cancelled." && exit 0; fi
    rm -rf model-ml export.log
    echo "Done. model-ml and export.log were removed."
    ;;

  2)
    echo
    echo "Level 2: remove export output and all caches"
    du_of model-ml
    du_of export.log
    du_of .local/hf
    du_of .local/pip-cache
    du_of .local/cache
    echo
    echo "  Effects:"
    echo "  - Everything in level 1, plus the Hugging Face checkpoint and pip/uv caches"
    echo "  - Checkpoint (~700 MB) will be downloaded again on the next run"
    echo "  - torch and dependencies remain installed in .venv"
    echo "  - Setup again: NOT REQUIRED; the venv remains"
    echo "  - Run again   : REQUIRED to recreate the output, ~15-20 minutes"
    echo
    if ! confirm "Continue?"; then echo "Cancelled." && exit 0; fi
    rm -rf model-ml export.log .local/hf .local/pip-cache .local/cache
    echo "Done. Export output and caches were removed; the venv remains."
    ;;

  3)
    echo
    echo "Level 3: COMPLETE CLEANUP, restore the folder to a fresh clone state"
    du_of model-ml
    du_of export.log
    du_of .local
    du_of .venv
    du_of requirements.lock.txt
    echo
    echo "  Effects:"
    echo "  - Everything in level 2, plus the venv, uv, Python 3.12, and lock file"
    echo "  - requirements.lock.txt (the latest export freeze) will be removed."
    echo "    The first-export archive requirements.lock.verified.txt remains"
    echo "    in git; run.sh writes a new lock file after each export."
    echo "  - Setup again : REQUIRED, ./setup.sh (~2 minutes)"
    echo "  - Run again   : REQUIRED, ~20-30 minutes from a clean environment"
    echo
    if ! confirm "Continue?"; then echo "Cancelled." && exit 0; fi
    printf "Type DELETE for the final confirmation: "
    read -r word || word=""
    if [ "$word" != "DELETE" ]; then echo "Cancelled." && exit 0; fi
    rm -rf model-ml export.log .local .venv requirements.lock.txt
    echo "Done. The folder is clean. Rebuild with: ./setup.sh then ./run.sh"
    ;;

  *)
    echo "ERROR: unknown level '$LEVEL'. Use 1, 2, or 3." >&2
    exit 1
    ;;
esac

echo
echo "Remaining folder contents:"
ls -A
