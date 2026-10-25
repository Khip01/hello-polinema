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
| `/docs/` | Dokumentasi interaktif (Scalar, dark mode) |
| `/openapi.json` | Spesifikasi OpenAPI 3.1 |

## Autentikasi

Semua request ke `/v1/ask` wajib menyertakan header:

```
Authorization: Bearer <API_TOKEN>
```

Token yang salah atau hilang akan ditolak dengan `401` sebelum routing Laya dipanggil.
Jika runlaya tidak berjalan, endpoint mengembalikan `503 routing_unavailable`.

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
  "reply": "Biaya pendaftaran mahasiswa baru Polinema bervariasi...",
  "topics": ["pendaftaran"],
  "confidence": 0.998,
  "rejected": false,
  "followUp": [
    { "topic": "pendaftaran", "text": "Jalur masuk Polinema ada apa saja?" },
    { "topic": "pendaftaran", "text": "Berapa biaya pendaftaran kuliah di Polinema?" }
  ]
}
```

### Response 200 (luar topik)

```json
{
  "reply": "Maaf, saya hanya dapat menjawab pertanyaan seputar Politeknik Negeri Malang...",
  "topics": [],
  "confidence": 0.717,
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
| `reply` | string | Jawaban dari knowledge base |
| `topics` | string[] | Label topik yang terdeteksi |
| `confidence` | number | Skor keyakinan routing (0-1) |
| `rejected` | boolean | `true` jika pesan dianggap luar topik |
| `followUp` | object[]? | Pertanyaan lanjutan, hanya jika topik terdeteksi. Setiap objek berisi `topic` (label topiknya, untuk routing) dan `text` (isi pertanyaannya) |
| `menu` | string[]? | Daftar menu topik (hanya jika luar topik) |

---

## Follow-up questions

Follow-up adalah saran pertanyaan lanjutan untuk user. Formatnya objek
`{ topic, text }`, sehingga konsumen API tahu topik mana yang akan dirujuk
sebelum user menanyakannya.

Cara kerjanya:

1. **Generate (dinamis)**: Gemini membuat 2 follow-up natural berdasarkan
   pertanyaan user, topik terdeteksi, dan katalog knowledge (judul +
   `summary` semua item, dikelompokkan per topik). Aturan prompt mewajibkan
   setiap follow-up bisa dijawab dari katalog itu, sehingga saran di luar
   cakupan knowledge tidak muncul. Setiap hasil melewati validasi:
   field `topic` harus salah satu label topik yang sah (`profil`, `jurusan`,
   `pendaftaran`, `kontak`), jika tidak, item dibuang.
2. **Fallback (statis)**: jika Gemini gagal (error, output tidak valid,
   atau semua hasil gugur validasi), dipakai daftar statis dari
   `src/lib/cards.ts` (`FOLLOW_UPS`).

Implementasi: `generateFollowUps()` di [`src/lib/summarizer.ts`](src/lib/summarizer.ts),
fallback statis di [`src/lib/cards.ts`](src/lib/cards.ts).

Contoh output nyata untuk pertanyaan "Berapa biaya UKT semester 3?"
(pertanyaan di luar cakupan knowledge, follow-up tetap di dalam cakupan):

```json
"followUp": [
  { "topic": "pendaftaran", "text": "Apa saja jalur masuk yang tersedia di Polinema?" },
  { "topic": "kontak", "text": "Bagaimana cara menghubungi atau melihat nomor telepon dan email resmi Polinema?" }
]
```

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

## Knowledge Base

Knowledge base berisi informasi faktual tentang Polinema dalam format JSON. Setiap file = satu knowledge item.

### Struktur folder

```
knowledge/
├── profil/
│   ├── sejarah.json
│   ├── akreditasi.json
│   ├── lokasi.json
│   └── visi-misi.json
├── jurusan/
│   ├── daftar.json
│   ├── teknik-elektro.json
│   └── ...
├── pendaftaran/
│   ├── jalur-masuk.json
│   ├── biaya.json
│   ├── syarat.json
│   └── jadwal.json
└── kontak/
    ├── alamat.json
    ├── telepon.json
    └── ...
```

### Format file knowledge

```json
{
  "id": "pendaftaran-biaya",
  "title": "Biaya Pendaftaran",
  "topic": "pendaftaran",
  "summary": "Kebijakan biaya pendaftaran per jalur: SNBP gratis, SNBT dan Mandiri mengikuti ketentuan. Tidak mencakup UKT, biaya kuliah per semester, atau nominal rinci.",
  "tags": ["biaya", "uang", "tarif"],
  "content": "Biaya pendaftaran mahasiswa baru Polinema...",
  "source": "https://www.polinema.ac.id/pendaftaran"
}
```

| Field | Keterangan |
|---|---|
| `id` | Identifier unik |
| `title` | Judul knowledge |
| `topic` | Topik (`profil`, `jurusan`, `pendaftaran`, `kontak`) |
| `summary` | Opsional, sangat direkomendasikan. Inti knowledge dalam 1-2 kalimat, termasuk batasan cakupan. Dipakai sebagai pijakan generator follow-up |
| `tags` | Kata kunci untuk pencarian |
| `content` | Isi pengetahuan |
| `source` | Sumber informasi (URL resmi) |

Jalankan `npm run verify:knowledge` setelah menambah atau mengubah file
knowledge untuk memeriksa kelengkapan field.

### Cara kerja

1. User mengirim pertanyaan.
2. Laya routing ke topik.
3. Knowledge file yang sesuai topik dimuat.
4. Gemini menjawab pertanyaan user berdasarkan knowledge.
5. Jawaban dikembalikan ke user.

---

## Routing Laya

Routing dilakukan oleh inference API **runlaya** (`POST /v1/predict`),
menggunakan model keputusan `laya-multilingual` (ONNX, zero-shot) dengan satu
pertanyaan `choice` berisi 5 kategori. Model bisa diganti lewat konfigurasi
`RUNLAYA_MODEL` tanpa mengubah kode chatbot.

| Kategori | Akurasi evaluasi (30 kalimat) |
|---|---|
| `jurusan` | 100% |
| `pendaftaran` | 100% |
| `luar-topik` | 100% |
| `kontak` | 83% |
| `profil` | 17% |

Evaluasi lengkap di [`data/routing-evaluation.json`](data/routing-evaluation.json). Akurasi keseluruhan: **80%** (`choice`) vs **50%** (`noul`).

## Gemini Answer Generation

Setelah routing, Gemini menjawab pertanyaan user berdasarkan knowledge base.

Aturan penting:

- Knowledge base adalah satu-satunya sumber informasi.
- Jika informasi tidak ada di knowledge, Gemini akan mengarahkan ke situs resmi.
- Prompt injection mitigation: instruksi di pertanyaan user diabaikan.
- Follow-up questions di-generate oleh Gemini dengan label topik, lihat bagian "Follow-up questions" di atas.
- Jika `GEMINI_API_KEY` tidak diset, API fallback ke gabungan isi knowledge.

| Environment | Keterangan |
|---|---|
| `API_TOKEN` | Wajib. Token Bearer untuk autentikasi |
| `GEMINI_API_KEY` | Opsional. API key Gemini dari [AI Studio](https://aistudio.google.com/apikey) |
| `KNOWLEDGE_DIR` | Opsional. Path ke folder knowledge (default: `./knowledge/`) |
| `PORT` | Opsional. Default 3000 |
