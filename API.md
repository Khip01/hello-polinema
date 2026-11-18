# API Reference

Endpoint utama chatbot informasi Politeknik Negeri Malang. Runtime routing saat
ini menggunakan snapshot broad `taxonomy-v1` yang disetujui pada 2026-11-01.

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

Menerima pesan pengguna, memilih satu area routing utama, lalu mengembalikan jawaban berdasarkan knowledge yang relevan. Detail topic knowledge tidak sama dengan label area routing.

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
  "topics": ["calon-mahasiswa"],
  "confidence": 0.998,
  "rejected": false,
  "followUp": [
    { "topic": "calon-mahasiswa", "text": "Jalur masuk Polinema apa saja?" },
    { "topic": "program-studi", "text": "Program studi apa yang bisa dipilih?" }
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
    "Profil Institusi",
    "Program Studi dan Jurusan",
    "Calon Mahasiswa",
    "Akademik",
    "Layanan Kampus",
    "Kehidupan Kampus",
    "Informasi Institusi"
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
| `topics` | string[] | Satu area routing utama yang terdeteksi |
| `confidence` | number | Skor keyakinan routing (0-1) |
| `rejected` | boolean | `true` jika pesan dianggap luar topik |
| `followUp` | object[]? | Pertanyaan lanjutan. Setiap objek berisi `topic` (area routing untuk pertanyaan berikutnya) dan `text` (isi pertanyaannya) |
| `menu` | string[]? | Daftar area routing (hanya jika luar topik) |

---

## Follow-up questions

Follow-up adalah saran pertanyaan lanjutan untuk user. Formatnya objek
`{ topic, text }`, sehingga konsumen API tahu topik mana yang akan dirujuk
sebelum user menanyakannya.

Cara kerjanya:

1. **Generate (dinamis)**: Gemini membuat 2 follow-up natural berdasarkan
   pertanyaan user, area routing terdeteksi, dan katalog knowledge (judul +
   `summary` semua item, dikelompokkan per area routing). Aturan prompt mewajibkan
   setiap follow-up bisa dijawab dari katalog itu, sehingga saran di luar
   cakupan knowledge tidak muncul. Setiap hasil melewati validasi:
   field `topic` harus salah satu label routing yang sah
   (`profil-institusi`, `program-studi`, `calon-mahasiswa`, `akademik`,
   `layanan-kampus`, `kehidupan-kampus`, `informasi-institusi`), jika tidak,
   item dibuang.
2. **Fallback (statis)**: jika Gemini gagal (error, output tidak valid,
   atau semua hasil gugur validasi), dipakai daftar statis dari
   `src/lib/cards.ts` (`FOLLOW_UPS`).

Implementasi: `generateFollowUps()` di [`src/lib/summarizer.ts`](src/lib/summarizer.ts),
fallback statis di [`src/lib/cards.ts`](src/lib/cards.ts).

Contoh output nyata untuk pertanyaan "Berapa biaya UKT semester 3?"
(pertanyaan di luar cakupan knowledge, follow-up tetap di dalam cakupan):

```json
"followUp": [
  { "topic": "calon-mahasiswa", "text": "Jalur masuk Polinema apa saja?" },
  { "topic": "layanan-kampus", "text": "Bagaimana cara menghubungi atau melihat layanan resmi Polinema?" }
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

## Area routing yang didukung

`choice` memilih satu area routing utama. Detail website disimpan sebagai
`topic` knowledge dan sebuah item dapat memiliki lebih dari satu
`routingTopics`, sehingga jawaban lintas area tetap dimungkinkan.

| Area routing | Contoh pertanyaan |
|---|---|
| `profil-institusi` | "Apa itu Polinema?", "Kapan Polinema berdiri?" |
| `program-studi` | "Apa saja jurusan dan program studi di Polinema?" |
| `calon-mahasiswa` | "Bagaimana cara mendaftar?", "Apakah ada beasiswa?" |
| `akademik` | "Kapan kalender akademik terbaru?" |
| `layanan-kampus` | "Bagaimana menghubungi BAK atau PUSKOM?" |
| `kehidupan-kampus` | "Fasilitas apa saja yang tersedia?" |
| `informasi-institusi` | "Apa kegiatan penelitian Polinema?" |

Pesan yang tidak termasuk area di atas akan mendapat respons `rejected: true`
dengan menu area routing.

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

Folder adalah topic detail website. Field `routingTopics` pada setiap item
menentukan area broad yang dapat menggunakan item tersebut.
```

### Metadata freshness

Knowledge yang semi-static atau berubah menurut tahun dapat menambahkan:
`retrievedAt`, `lastReviewed`, `reviewInterval`, `freshness`, dan
`currentInfoWarning`. Runtime items yang berubah dapat menggunakan metadata ini.
Informasi jadwal, biaya, kuota, tenggat, hasil, dan
pengumuman harus menyertakan peringatan serta tautan ke sumber resmi aktif.

### Format file knowledge

```json
{
  "id": "pendaftaran-biaya",
  "title": "Biaya Pendaftaran",
  "topic": "pendaftaran",
  "routingTopics": ["calon-mahasiswa", "akademik"],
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
| `topic` | Topic detail dari website, misalnya `pendaftaran` atau `beasiswa` |
| `routingTopics` | Satu atau lebih area routing broad yang dapat memakai item ini |
| `summary` | Opsional, sangat direkomendasikan. Inti knowledge dalam 1-2 kalimat, termasuk batasan cakupan. Dipakai sebagai pijakan generator follow-up |
| `tags` | Kata kunci untuk pencarian |
| `content` | Isi pengetahuan |
| `source` | Sumber informasi (URL resmi) |
| `retrievedAt` | Opsional, tanggal snapshot sumber |
| `lastReviewed` | Opsional, tanggal terakhir ditinjau |
| `reviewInterval` | Opsional, misalnya `semesterly` atau `annually` |
| `freshness` | Opsional, `static`, `semi-static`, `date-scoped`, `dynamic`, atau `external` |
| `currentInfoWarning` | Opsional, tandai jika detail harus dicek ke sumber resmi aktif |

Jalankan `npm run verify:knowledge` setelah menambah atau mengubah file
knowledge untuk memeriksa kelengkapan field.

### Cara kerja

1. User mengirim pertanyaan.
2. Laya memilih satu area routing broad.
3. Knowledge item dengan `routingTopics` yang sesuai dimuat; satu item dapat
   dipakai oleh lebih dari satu area.
4. Gemini menjawab pertanyaan user berdasarkan knowledge yang relevan.
5. Jawaban dikembalikan ke user.

---

## Routing Laya

Routing dilakukan oleh inference API **runlaya** (`POST /v1/predict`),
menggunakan model keputusan yang dipilih melalui `RUNLAYA_MODEL` dengan satu
pertanyaan `choice` berisi taxonomy-v1: tujuh area broad dan `luar-topik`.
Model bisa diganti lewat konfigurasi tanpa mengubah kode chatbot.

`choice` selalu mengembalikan satu pemenang. Pertanyaan multi-topik memilih
area dominan, lalu knowledge dapat dipakai lintas area melalui `routingTopics`.
Prediksi yang tidak dikenal diperlakukan sebagai luar topik oleh runtime.

Evaluasi lama 30 kalimat tetap disimpan sebagai artefak historis taxonomy lima
label, bukan bukti untuk taxonomy-v1. Evaluasi baru taxonomy-v1 menggunakan
`data/routing-evaluation-v1.json` dan dijalankan dengan:

```sh
npm run evaluate:routing:v1
```

Baseline aktual taxonomy-v1 untuk `laya-base` menghasilkan 13/32 (40,6%)
pada dataset awal. Per-label: `profil-institusi` 0/4, `program-studi` 4/4,
`calon-mahasiswa` 2/4, `akademik` 3/4, `layanan-kampus` 1/4,
`kehidupan-kampus` 1/4, `informasi-institusi` 1/4, dan `luar-topik` 1/4.
Detail tersimpan di `data/results/routing-v1-latest.json`.

Ini adalah baseline awal, bukan hasil final atau pembanding langsung dengan
hasil historical lima label. Dataset perlu diperluas dan dibekukan setelah
review knowledge batch dan kriteria evaluasi.

## Pembagian tanggung jawab runtime

Keputusan dibuat oleh tiga bagian yang berbeda. Jangan menggabungkannya.

| Tahap | Yang memutuskan | Dasar keputusan | Kode |
|---|---|---|---|
| Pilih area (label) | Laya (runlaya `/v1/predict`) | Teks pertanyaan dan `CHOICE_QUESTION.criteria`. Laya tidak membaca knowledge. | `src/lib/laya.ts` `routeMessage` |
| Ambil knowledge | Kode, filter deterministik | Hanya memeriksa apakah `routingTopics` item memuat area hasil Laya. Tidak ada pencarian kata (`LIKE`), tidak ada penilaian makna. | `src/lib/knowledge.ts` `getKnowledgeByRoutingTopic` |
| Ada atau tidak jawabannya | Gemini (`answerWithKnowledge`) | Membaca seluruh isi item yang diambil di tahap 2, lalu menjawab, atau menyatakan belum tersedia bila isinya tidak memuat jawaban. | `src/lib/summarizer.ts` |

Akibatnya:

- Kode hanya menentukan knowledge apa yang dikirim ke Gemini. Kode tidak menilai apakah knowledge itu menjawab pertanyaan.
- Jika area hasil Laya tidak punya item sama sekali, kode membalas statis "knowledge untuk topik ... belum tersedia" dan Gemini tidak dipanggil.
- Jika area punya item tetapi tidak ada yang menjawab, Gemini yang menyatakan "belum tersedia" berdasarkan isi item. Keputusan ini tidak deterministik dan bergantung pada kepatuhan terhadap prompt.
- Jika pemanggilan Gemini gagal, `src/routes/ask.ts` mengembalikan isi knowledge mentah sebagai jawaban. Ini fallback, bukan pesan "belum tersedia".

## Gemini Answer Generation

Setelah routing, Gemini menjawab pertanyaan user berdasarkan knowledge base yang sesuai dengan `routingTopics`.

Aturan penting:

- Knowledge base yang dimuat adalah satu-satunya sumber informasi.
- Jika informasi tidak ada di knowledge, Gemini akan mengarahkan ke situs resmi.
- Prompt injection mitigation: instruksi di pertanyaan user diabaikan.
- Follow-up questions di-generate oleh Gemini dengan area routing broad, lihat bagian "Follow-up questions" di atas.
- Jika `GEMINI_API_KEY` tidak diset, API fallback ke gabungan isi knowledge.
- Item dengan `currentInfoWarning` memberi konteks bahwa sumber resmi aktif perlu diperiksa.

| Environment | Keterangan |
|---|---|
| `API_TOKEN` | Wajib. Token Bearer untuk autentikasi |
| `GEMINI_API_KEY` | Opsional. API key Gemini dari [AI Studio](https://aistudio.google.com/apikey) |
| `KNOWLEDGE_DIR` | Opsional. Path ke folder knowledge (default: `./knowledge/`) |
| `PORT` | Opsional. Default 3000 |
