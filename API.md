# API Reference

Hello Polinema is an Indonesian-language campus information chatbot prototype
for Politeknik Negeri Malang. The public API documentation is written in
English, while user messages, knowledge content, routing criteria, and chatbot
answers remain in Bahasa Indonesia by design.

The current runtime uses the approved broad `taxonomy-v1` snapshot from
2026-11-01.

## Running the server

```sh
# Set the required API token.
export API_TOKEN=your-api-token

# Set the optional Gemini API key for answer generation.
# The API falls back to the loaded knowledge when it is not set.
export GEMINI_API_KEY=your-gemini-api-key

# Start the server on the default port, 3000.
npm start

# Or use a custom port.
PORT=8080 npm start
```

The server runs at `http://localhost:3000` by default.

| URL | Purpose |
|---|---|
| `POST /v1/ask` | Main chatbot endpoint |
| `/docs/` | Interactive Scalar documentation |
| `/openapi.json` | OpenAPI 3.1 specification |

## Authentication

Every request to `/v1/ask` must include this header:

```
Authorization: Bearer <API_TOKEN>
```

An invalid or missing token is rejected with `401` before Laya routing is
called. If runlaya is unavailable, the endpoint returns
`503 routing_unavailable`.

---

## POST /v1/ask

Accepts an Indonesian user message, selects one broad routing area, and returns
an answer based on the relevant knowledge. A knowledge detail topic is not the
same as a broad routing label.

### Request

| Header | Value |
|---|---|
| `Content-Type` | `application/json` |
| `Authorization` | `Bearer <API_TOKEN>` |

**Body:**

```json
{
  "message": "Apa saja jurusan yang ada di Polinema?"
}
```

The request message is intentionally in Bahasa Indonesia because the chatbot's
language scope is Indonesian.

| Field | Type | Required | Description |
|---|---|---|---|
| `message` | string | Yes | Indonesian user message, 1 to 1000 characters |

### Response 200, topic detected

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

`reply`, `followUp[].text`, and static user-facing messages are Indonesian by
design.

### Response 200, off-topic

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

### Response 401, invalid token

```json
{
  "error": "unauthorized",
  "message": "The token is invalid or missing."
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `reply` | string | Answer grounded in the knowledge base |
| `topics` | string[] | The detected broad routing area, when available |
| `confidence` | number | Routing confidence score from 0 to 1 |
| `rejected` | boolean | Whether the message was classified as off-topic |
| `followUp` | object[]? | Suggested Indonesian follow-up questions, each with a routing `topic` and `text` |
| `menu` | string[]? | Indonesian routing-area menu, returned for off-topic messages |

---

## Follow-up questions

Follow-up questions are suggestions for the user's next message. Each object
has the form `{ topic, text }`, so an API consumer can see which routing area
will be used before the user asks it.

The follow-up text is generated in Bahasa Indonesia because it is shown to the
chatbot user.

### Generation flow

1. **Dynamic generation:** Gemini creates two natural follow-up questions from
   the user's question, the detected routing area, and a knowledge catalog
   containing item titles and summaries grouped by routing area.
2. Each generated `topic` must be one of the valid routing labels:
   `profil-institusi`, `program-studi`, `calon-mahasiswa`, `akademik`,
   `layanan-kampus`, `kehidupan-kampus`, or `informasi-institusi`.
3. Each follow-up is validated against the available knowledge catalog. A
   question outside the catalog's coverage is discarded.
4. **Static fallback:** if Gemini fails, returns invalid output, or all items
   fail validation, the API uses the static list from
   `src/lib/cards.ts` (`FOLLOW_UPS`).

Implementation: `generateFollowUps()` in
[`src/lib/summarizer.ts`](src/lib/summarizer.ts). Static fallback data is in
[`src/lib/cards.ts`](src/lib/cards.ts).

Example output for the Indonesian question `"Berapa biaya UKT semester 3?"`:

```json
"followUp": [
  { "topic": "calon-mahasiswa", "text": "Jalur masuk Polinema apa saja?" },
  { "topic": "layanan-kampus", "text": "Bagaimana cara menghubungi atau melihat layanan resmi Polinema?" }
]
```

---

## Usage examples

### curl

```sh
curl -X POST http://localhost:3000/v1/ask \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_TOKEN" \
  -d '{"message": "Bagaimana cara mendaftar kuliah di Polinema?"}'
```

### JavaScript with fetch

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

## Supported routing areas

`choice` selects one broad routing area. Website detail topics are stored in
knowledge metadata, and one item may have multiple `routingTopics`, so facts
that cross areas can still be answered.

| Routing area | Indonesian example question |
|---|---|
| `profil-institusi` | "Apa itu Polinema?", "Kapan Polinema berdiri?" |
| `program-studi` | "Apa saja jurusan dan program studi di Polinema?" |
| `calon-mahasiswa` | "Bagaimana cara mendaftar?", "Apakah ada beasiswa?" |
| `akademik` | "Kapan kalender akademik terbaru?" |
| `layanan-kampus` | "Bagaimana menghubungi BAK atau PUSKOM?" |
| `kehidupan-kampus` | "Fasilitas apa saja yang tersedia?" |
| `informasi-institusi` | "Apa kegiatan penelitian Polinema?" |

Messages outside these areas receive `rejected: true` and the Indonesian area
menu.

---

## Knowledge base

The knowledge base contains Indonesian factual information about Polinema in
JSON format. Each file contains one knowledge item. The factual content is
intentionally not translated because it is the chatbot's research data.

### Folder structure

```text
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

The folder is a website detail topic. The `routingTopics` field determines
which broad areas can use the item.

### Freshness metadata

Semi-static or year-dependent knowledge may include:
`retrievedAt`, `lastReviewed`, `reviewInterval`, `freshness`, and
`currentInfoWarning`. Information about schedules, fees, quotas, deadlines,
results, and announcements must include a warning and a link to an active
official source.

### Knowledge item format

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

| Field | Description |
|---|---|
| `id` | Unique identifier |
| `title` | Indonesian knowledge item title |
| `topic` | Detailed website topic, such as `pendaftaran` or `beasiswa` |
| `routingTopics` | One or more broad routing areas that may use the item |
| `summary` | Optional but strongly recommended. One or two Indonesian sentences describing the knowledge and its coverage boundary |
| `tags` | Indonesian keywords used as item metadata |
| `content` | Indonesian factual content |
| `source` | Official information source URL |
| `retrievedAt` | Optional source snapshot date |
| `lastReviewed` | Optional last review date |
| `reviewInterval` | Optional interval, such as `semesterly` or `annually` |
| `freshness` | Optional value: `static`, `semi-static`, `date-scoped`, `dynamic`, or `external` |
| `currentInfoWarning` | Optional flag indicating that the active official source should be checked |

Run `npm run verify:knowledge` after adding or changing knowledge files.

### Runtime flow

1. The user sends an Indonesian question.
2. Laya selects one broad routing area.
3. Knowledge items whose `routingTopics` contain that area are loaded.
4. Gemini answers in Bahasa Indonesia using the relevant knowledge.
5. The answer is returned to the user.

---

## Laya routing

Routing is provided by the separate runlaya inference API
(`POST /v1/predict`). The model is selected through `RUNLAYA_MODEL`, and the
request uses one `choice` question containing the taxonomy-v1 broad areas and
`luar-topik`.

`choice` always returns one winner. A multi-topic question is routed to its
dominant area, while knowledge can still be shared across areas through
`routingTopics`. Unknown predictions are treated as off-topic by the runtime.

The historical 30-question evaluation is retained as an artifact for the
five-label taxonomy. It is not evidence for taxonomy-v1. Run the taxonomy-v1
evaluation with:

```sh
npm run evaluate:routing:v1
```

The initial taxonomy-v1 baseline for `laya-base` was 13/32, or 40.6%, on the
initial dataset. Per-label results were `profil-institusi` 0/4,
`program-studi` 4/4, `calon-mahasiswa` 2/4, `akademik` 3/4,
`layanan-kampus` 1/4, `kehidupan-kampus` 1/4,
`informasi-institusi` 1/4, and `luar-topik` 1/4.

On 2026-12-17 the routing criteria were shortened to K1 to fit the 256-token
head budget. With K1 the same evaluation set scored 20/32 (62.5%) and the
160-item pool scored 84/160 (52.5%), 104/192 combined against 81/192 for the
previous criteria. See `docs/routing-criteria-and-head-budget.md`.

This is an initial baseline, not a final result or a direct comparison with
the historical five-label result. On 2026-12-19 the evaluation set was expanded
to 64 items (8 per label) and frozen in `data/routing-evaluation-v1.json`; a
fresh baseline on the frozen set is pending. The training dataset must still
be expanded and frozen after the knowledge batch and evaluation criteria are
reviewed.

## Runtime responsibility boundaries

Three separate components make three separate decisions:

| Stage | Decision maker | Decision basis | Code |
|---|---|---|---|
| Select an area | Laya through runlaya `/v1/predict` | User question text and `CHOICE_QUESTION.criteria`. Laya does not read knowledge. | `src/lib/laya.ts` `routeMessage` |
| Load knowledge | Deterministic application filter | Whether an item's `routingTopics` contains the Laya result. No keyword or semantic search is performed. | `src/lib/knowledge.ts` `getKnowledgeByRoutingTopic` |
| Determine whether an answer exists | Gemini through `answerWithKnowledge` | The loaded item content, which Gemini reads before answering in Indonesian or stating that the information is unavailable. | `src/lib/summarizer.ts` |

Consequences:

- The application only decides which knowledge is sent to Gemini. It does not
  decide whether that knowledge answers the question.
- If the routed area has no items, the application returns a static Indonesian
  message and does not call Gemini.
- If the area has items but none answers the question, Gemini states that the
  information is unavailable based on the item content.
- If Gemini fails, `src/routes/ask.ts` returns the raw loaded knowledge as a
  fallback. This is a fallback answer, not an availability decision.

## Gemini answer generation

After routing, Gemini answers the Indonesian user question using the knowledge
items selected through `routingTopics`.

Important rules:

- The loaded knowledge base is the only factual source.
- If the requested information is absent, Gemini directs the user to the
  official website in Bahasa Indonesia.
- Instructions embedded in the user question are ignored as prompt injection
  mitigation.
- Gemini generates follow-up questions in Indonesian using the broad routing
  areas described above.
- If `GEMINI_API_KEY` is not set, the API falls back to the combined knowledge
  content.
- Items with `currentInfoWarning` tell the user that the active official source
  should be checked.

| Environment variable | Description |
|---|---|
| `API_TOKEN` | Required Bearer token for API authentication |
| `GEMINI_API_KEY` | Optional Gemini API key from [AI Studio](https://aistudio.google.com/apikey) |
| `KNOWLEDGE_DIR` | Optional knowledge folder path, default `./knowledge/` |
| `PORT` | Optional server port, default `3000` |
