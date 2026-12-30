# Hello Polinema

Hello Polinema is an Indonesian-language campus information chatbot prototype
for Politeknik Negeri Malang. It is a research project, not an official
institutional service.

The system uses Laya to select one broad routing area, loads the matching
curated knowledge, and generates a grounded answer. The architecture is
**routing area, curated knowledge, then answer generation**, not RAG.

The chatbot interface, prompts, knowledge content, routing criteria, training
utterances, and evaluation data are intentionally written in Bahasa Indonesia.
The repository's public technical documentation, source comments, identifiers,
and command output use English.

## Architecture

The `hello-polinema` repository does not run Laya directly. Broad-area routing
is provided by the separate **runlaya** inference API, so the Laya model can be
changed without changing this chatbot runtime.

```
User -> hello-polinema (POST /v1/ask)
          -> runlaya (POST /v1/predict)  <- Laya choice routing
          -> knowledge + Gemini          <- grounded Indonesian answer
```

Facts are kept in the curated knowledge layer rather than in Laya. Website
detail topics and broad routing areas remain separate through `topic` and
`routingTopics`.

## Repository structure

| Folder | Contents | Runtime |
|---|---|---|
| `src/` | Fastify `POST /v1/ask` API and TypeScript runtime | Local machine, permanent |
| `knowledge/` | Indonesian factual knowledge items and routing metadata | Local machine |
| `tools/export-onnx/` | Python tools for exporting Laya checkpoints to ONNX | One-time per checkpoint |
| `data/` | Indonesian routing evaluations and training artifacts | Local or Kaggle |

The ONNX model and inference engine are managed by the separate `runlaya`
repository. Model weights are intentionally excluded from this repository.

## Documentation

| File | Contents |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Project decisions and contribution constraints |
| [`API.md`](API.md) | `POST /v1/ask` request, response, and runtime reference |
| [`flowchart.md`](flowchart.md) | Mermaid diagrams for the chatbot and export workflows |
| [`tools/export-onnx/README.md`](tools/export-onnx/README.md) | ONNX export workflow and reproducibility notes |

## Running the API

Shortcuts from the repository root:

```sh
./help        # show available commands
./run-api     # start the chatbot API (same as npm start)
./run-board   # start the training review board
./run-capture --dry-run  # validate catalog coverage without network access
./run-capture            # capture all catalog sources into a new snapshot
```

`./run-capture` reads the central catalog at
`exploration/polinema-site/source-catalog.json`, creates a timestamped snapshot
directory, prints a ready-to-paste agent prompt, and never writes to
`knowledge/`. Use `npm run verify:provenance` and `npm run knowledge:manifest`
after approved knowledge updates.

Manual setup and details:

Prerequisite: **runlaya** must be running with a registered model. Start it
from the runlaya repository before starting this service.

```sh
# Install dependencies. The ignore-scripts flag is required on this machine.
npm install --ignore-scripts

# Create configuration from the example file.
# Set API_TOKEN, GEMINI_API_KEY, PORT,
# RUNLAYA_URL, RUNLAYA_TOKEN, and RUNLAYA_MODEL as needed.
cp .env.example .env

npm start     # or ./run-api
```

The server listens at `http://localhost:3000` by default. Interactive Scalar
documentation is available at `http://localhost:PORT/docs/`.

If runlaya is unavailable, `POST /v1/ask` returns
`503 routing_unavailable`. There is no local Laya fallback. Routing inference
is intentionally delegated to runlaya. Run the taxonomy-v1 evaluation with
`npm run evaluate:routing:v1` after runlaya is available.

See [`API.md`](API.md) for the complete endpoint reference and examples.

## Current status

| Phase | State | Notes |
|---|---|---|
| 0. ONNX export | Complete | The ONNX model is managed by the runlaya repository |
| 1. Model verification | Complete | Verified with taxonomy-v1 examples through the runlaya API |
| 2. Historical routing evaluation | Complete | `choice` 80% versus `noul` 50% on the five-label historical taxonomy |
| 2b. Taxonomy-v1 pilot dataset | In progress | Human review is recorded; ambiguous items require clarification behavior |
| 2a. Taxonomy-v1 evaluation | Frozen at 64 items | `laya-base` 13/32 (40.6%) on the earlier 32-item draft; fresh baseline on the frozen set pending |
| 3. Fastify API | Complete | `POST /v1/ask`, Bearer authentication, and Scalar docs |
| 4. Gemini answer generation | Complete | `gemini-3.5-flash-lite` with a knowledge fallback |
| 5. runlaya integration | Complete | Routing through the runlaya API, with no local Laya runtime |

The evaluation numbers are exploratory baselines, not final research results.
With the K1 criteria adopted on 2026-12-17, the evaluation set scored 20/32
(62.5%) and the 160-item pool scored 84/160 (52.5%), 104/192 combined. Those
evaluation numbers used the earlier 32-item draft. On 2026-12-19 the evaluation
set was expanded to 64 items (8 per label) and frozen; a fresh baseline on it is
pending. The dataset, knowledge freeze, and fine-tuning decision still require
researcher review.
