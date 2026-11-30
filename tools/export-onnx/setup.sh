#!/bin/sh
# Prepare the ONNX export environment entirely inside this folder.
#
#   ./setup.sh     # once, before ./run.sh
#
# All files are stored in .local/ and .venv/ in this folder. The script does
# not touch the user home, modify shell startup files, or require sudo.
set -eu

cd "$(dirname "$0")"

PYTHON_VERSION="${PYTHON_VERSION:-3.12}"
LOCAL="$PWD/.local"

mkdir -p "$LOCAL/bin"

echo "==> Checking uv"
if [ -x "$LOCAL/bin/uv" ]; then
  echo "    uv already exists in .local/bin"
else
  echo "    installing uv into .local/bin (no home or PATH changes)"
  # UV_INSTALL_DIR: place the binary inside the project.
  # UV_NO_MODIFY_PATH: do not write shell startup files or modify PATH.
  curl -LsSf https://astral.sh/uv/install.sh \
    | UV_INSTALL_DIR="$LOCAL/bin" UV_NO_MODIFY_PATH=1 sh
fi
PATH="$LOCAL/bin:$PATH"
export PATH

echo "==> Checking uv-managed Python $PYTHON_VERSION"
export UV_PYTHON_INSTALL_DIR="$LOCAL/python"
export UV_CACHE_DIR="$LOCAL/cache"
if [ -d "$LOCAL/python" ] && [ -n "$(find "$LOCAL/python" -maxdepth 1 -mindepth 1 2>/dev/null)" ]; then
  echo "    already installed in .local/python"
else
  uv python install "$PYTHON_VERSION"
fi

echo "==> Preparing .venv virtual environment"
if [ -d .venv ] && [ ! -x .venv/bin/python ]; then
  echo "ERROR: .venv exists but is not a valid virtual environment." >&2
  echo "       Remove .venv and run the setup again." >&2
  exit 1
fi
if [ ! -d .venv ]; then
  uv venv --python "$PYTHON_VERSION" .venv
else
  echo "    .venv already exists, reusing it"
fi

PYVER="$(.venv/bin/python -c 'import sys; print("%d.%d" % sys.version_info[:2])')"
cat <<EOF

DONE. The environment is ready, entirely inside this folder:

  .local/bin/uv      uv binary
  .local/python/     uv-managed Python $PYVER
  .local/cache/      uv cache
  .venv/             Python $PYVER virtual environment

Next step:

  ./run.sh

Remove everything with: rm -rf .local .venv (or delete this project folder).
EOF
