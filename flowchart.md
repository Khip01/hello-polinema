# Hello Polinema flowcharts

The runtime serves Indonesian users in both current designs. Training does not
store campus facts in Laya or change the decision table.

Runtime routing uses one `choice` question to select one broad area. Routing
criteria and Indonesian user utterances remain unchanged for evaluation. The
repository documentation and diagram labels use English.

## Architecture and export flow

ONNX export runs once on the export machine. The laptop does not load PyTorch
or download the model from Hugging Face. runlaya loads the exported model.

```mermaid
flowchart LR
  subgraph export_machine["Export machine, one-time workflow"]
    A["convaiinnovations/laya, multilingual subfolder"] --> B["laya-ts/scripts/export_onnx.py"]
    B --> C{"Verify PyTorch versus ONNX, difference below 1e-4?"}
    C -->|no| D["Export failed, stop"]
    C -->|yes| E["encoder.onnx + encoder.onnx.data<br/>head.onnx + head.onnx.data<br/>tokenizer.json, rl_agent_config.json"]
  end
  subgraph laptop["Laptop, permanent runtime"]
    F["Hello Polinema, Fastify"] --> G["runlaya, ONNX model"]
    G --> H["runlaya/models/<model-id>/"]
  end
  E -->|"Copy approximately 1.3 GB"| H
```

Notes:

- The multilingual checkpoint is smaller than the English checkpoint because
  it uses mmBERT-base with 322 million parameters rather than ModernBERT-large
  with 421 million parameters.
- The export produces six files: encoder and head graphs, their external data
  files, `tokenizer.json`, and `rl_agent_config.json`.
- After fine-tuning, repeat the export with the new checkpoint directory.

## Runtime without training

The model is selected through `RUNLAYA_MODEL`. The taxonomy-v1 baseline must be
tested on a separate evaluation dataset before a threshold or training plan is
approved.

```mermaid
flowchart TD
  A["POST /v1/ask"] --> B{"Valid Bearer authorization?"}
  B -->|no| C["401, do not call Laya"]
  B -->|yes| D["runlaya /v1/predict, one forward pass"]
  D --> E["One choice: broad routing area or luar-topik"]
  E --> F{"Known area and not luar-topik?"}
  F -->|no| G["Static Indonesian rejection message and area menu"]
  F -->|yes| H["Load knowledge with matching routingTopics"]
  H --> I{"Knowledge available?"}
  I -->|no| J["Static Indonesian unavailable message and follow-up"]
  I -->|yes| K["Answer in Indonesian from the selected knowledge"]
  K --> L["Generate grounded Indonesian follow-up or use static fallback"]
  L --> M["Response: answer, sources, follow-up, and area status"]
  G --> N["Finish, do not call the answer model"]
  J --> O["Finish"]
  M --> P["Finish"]
```

The first demo may use the raw knowledge fallback without Gemini. Use the
answer model after routing and loaded knowledge have been verified.

## Runtime with training

Training happens outside user requests. The dataset and evaluation must use the
same taxonomy snapshot. Any broad-area change creates a new taxonomy version.

```mermaid
flowchart TD
  A["Frozen taxonomy-v1 dataset"] --> B["Independent train, validation, and test split"]
  B --> C["Fine-tune on Kaggle 2x T4"]
  C --> D["Checkpoint directory"]
  D --> E["Export ONNX once on the export machine"]
  E --> F["Re-measure criteria and threshold on validation"]
  F --> G["Install the fine-tuned model in runlaya"]
  G --> H["POST /v1/ask"]
  H --> I["One taxonomy-v1 choice"]
  I --> J["Select one routing area or luar-topik"]
  J --> K["Knowledge items with matching routingTopics"]
  K --> L["Grounded Indonesian answer and follow-up"]
  L --> M["Evaluate on the same independent test set"]
```

## Routing format decision

Runtime and taxonomy-v1 evaluation use one `choice`, not several independent
`noul` questions. `choice` returns one winner, so multi-topic questions route
to the dominant area. `luar-topik` is one of the choices for rejection.

`noul` remains available in runlaya and historical experiment notes, but the
historical `noul` result must not be compared directly with taxonomy-v1 runtime.

```mermaid
flowchart TD
  A["Taxonomy-v1 dataset"] --> B["Evaluate choice with taxonomy-v1 criteria"]
  B --> C{"Correct dominant area and off-topic rejection?"}
  C -->|yes| D["Freeze the snapshot and use it as the baseline"]
  C -->|no| E["Revise the dataset or criteria, then evaluate again"]
  D --> F["Fine-tune only when the error analysis justifies it"]
```

## Invariants

- Campus facts remain in the knowledge layer, not in Laya.
- `choice` selects one dominant area, while detail can cross areas through
  `routingTopics`.
- The answer model uses only the selected knowledge and its official sources.
- Off-topic messages are rejected by application logic, not by the generative
  answer model.
- Final evaluation numbers come only from an independent test set after the
  taxonomy and criteria are frozen.
