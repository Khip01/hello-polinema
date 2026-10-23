# API Reference

Endpoint utama chatbot informasi Politeknik Negeri Malang.

## Menjalankan server

```sh
# Set token API (wajib)
export API_TOKEN=rahasia-anda

# Set Gemini API key untuk summarizer (opsional, fallback ke isi kartu)
export GEMINI_API_KEY=your-gemini-api-key

# Jalankan server (default port 3000)
npm start

# Atau dengan port custom
PORT=8080 npm start
```

Server berjalan di `http://localhost:3000`.

| URL | Fungsi |
|---|---|
| `POST /v1/ask` | Endpoint utama chatbot |
| `/docs` | Dokumentasi interaktif (Swagger UI dark mode) |
| `/openapi.json` | Spesifikasi OpenAPI 3.1 |

## Autentikasi

Semua request ke `/v1/ask` wajib menyertakan header:

```
Authorization: Bearer <API_TOKEN>
```

Token yang salah atau hilang akan ditolak dengan `401` sebelum model Laya dipanggil.

---

## POST /v1/ask

Menerima pesan pengguna, memproses routing topik, dan mengembalikan kartu informasi.

### Request

| Header | Nilai |
|---|---|
| `Content-Type` | `application/json` |
| `Authorization` | `Bearer <API_TOKEN>` |

**Body:**

```json
{
  "message": "Apa saja jurusan yang ada di Polinema?"
}
```

| Field | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `message` | string | Ya | Pesan pengguna, 1-1000 karakter |

### Response 200 (topik terdeteksi)

```json
{
  "reply": "Polinema memiliki beberapa jurusan dan program studi diploma...",
  "cards": [
    {
      "id": "jurusan",
      "title": "Jurusan / Program Studi",
      "body": "Polinema memiliki beberapa jurusan dan program studi diploma...",
      "links": [
        {
          "label": "Daftar jurusan resmi",
          "url": "https://www.polinema.ac.id/akademik/jurusan"
        }
      ],
      "followUp": [
        "Bagaimana cara mendaftar kuliah di Polinema?",
        "Apa akreditasi Polinema?"
      ]
    }
  ],
  "topics": ["jurusan"],
  "rejected": false
}
```

### Response 200 (luar topik)

```json
{
  "reply": "Maaf, saya hanya dapat menjawab pertanyaan seputar Politeknik Negeri Malang...",
  "cards": [],
  "topics": [],
  "rejected": true,
  "menu": [
    "Profil Polinema",
    "Jurusan / Program Studi",
    "Pendaftaran",
    "Kontak"
  ]
}
```

### Response 401 (token tidak valid)

```json
{
  "error": "unauthorized",
  "message": "Token tidak valid atau tidak ada."
}
```

### Struktur response

| Field | Tipe | Keterangan |
|---|---|---|
| `reply` | string | Teks balasan untuk pengguna |
| `cards` | array | Kartu topik yang dipilih (kosong jika luar topik) |
| `topics` | string[] | Label topik yang terdeteksi |
| `rejected` | boolean | `true` jika pesan dianggap luar topik |
| `menu` | string[]? | Daftar menu topik (hanya muncul jika luar topik) |

### Struktur kartu

| Field | Tipe | Keterangan |
|---|---|---|
| `id` | string | Kode topik (`profil`, `jurusan`, `pendaftaran`, `kontak`) |
| `title` | string | Judul kartu |
| `body` | string | Isi kartu |
| `links` | array | Tautan terkait dari situs resmi |
| `followUp` | string[] | Dua pertanyaan lanjutan |

---

## Contoh penggunaan

### curl

```sh
curl -X POST http://localhost:3000/v1/ask \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_TOKEN" \
  -d '{"message": "Bagaimana cara mendaftar kuliah di Polinema?"}'
```

### JavaScript (fetch)

```js
const response = await fetch("http://localhost:3000/v1/ask", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${API_TOKEN}`,
  },
  body: JSON.stringify({ message: "Apa saja jurusan di Polinema?" }),
});

const data = await response.json();
console.log(data.reply);
```

---

## Topik yang didukung

| Topik | Contoh pertanyaan |
|---|---|
| `profil` | "Apa itu Polinema?", "Kapan Polinema berdiri?" |
| `jurusan` | "Apa saja jurusan di Polinema?", "Prodi apa yang tersedia?" |
| `pendaftaran` | "Bagaimana cara mendaftar?", "Berapa biaya kuliah?" |
| `kontak` | "Di mana alamat Polinema?", "Nomor telepon Polinema?" |

Pesan yang tidak termasuk topik di atas akan mendapat respons `rejected: true` dengan menu topik.

---

## Routing Laya

Routing menggunakan model keputusan `laya-multilingual` (ONNX, zero-shot) dengan satu pertanyaan `choice` berisi 5 kategori:

| Kategori | Akurasi evaluasi (30 kalimat) |
|---|---|
| `jurusan` | 100% |
| `pendaftaran` | 100% |
| `luar-topik` | 100% |
| `kontak` | 83% |
| `profil` | 17% |

Evaluasi lengkap di [`data/routing-evaluation.json`](data/routing-evaluation.json). Akurasi keseluruhan: **80%** (`choice`) vs **50%** (`noul`).

## Summarizer Gemini

Setelah routing, kartu topik diringkas oleh `gemini-3.5-flash-lite` menjadi 2-3 kalimat yang natural.

Aturan penting:

- Teks mentah pengguna **tidak pernah** dikirim ke Gemini. Yang dikirim hanya isi kartu.
- Gemini tidak diminta melarang pengguna. Kalimat tolak untuk luar topik ditulis di kode.
- Jika `GEMINI_API_KEY` tidak diset, API fallback ke isi kartu apa adanya.

| Environment | Keterangan |
|---|---|
| `API_TOKEN` | Wajib. Token Bearer untuk autentikasi |
| `GEMINI_API_KEY` | Opsional. API key Gemini dari [AI Studio](https://aistudio.google.com/apikey) |
| `PORT` | Opsional. Default 3000 |
