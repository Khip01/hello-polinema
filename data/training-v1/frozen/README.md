# Frozen

Dataset training yang sudah dibekukan.

## Status saat ini

Kosong. Belum ada dataset yang dibekukan.

## Kapan sebuah dataset masuk sini

Dataset baru dipindahkan ke folder ini setelah:

1. Semua batch kandidat selesai direview manusia.
2. Validator struktur dan pemeriksaan kemiripan lulus.
3. Split train/validation/test ditetapkan.
4. Manifest dibekukan dan dicatat.

## Struktur yang direncanakan

```text
frozen/
└── v1/
    ├── manifest.json        versi, tanggal, jumlah, status
    ├── data.json            seluruh item yang dibekukan
    ├── train.json           split training
    ├── validation.json      split validasi
    └── test.json            split test independen
```

## Aturan

- Isi `frozen/` tidak diubah setelah dibekukan. Perubahan berarti versi baru.
- Test independen tidak boleh dipakai untuk tuning.
- Setiap artefak harus menyebutkan taxonomy, criteria, model, dan tanggal.
