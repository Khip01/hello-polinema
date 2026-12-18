# Routing criteria wording and the head budget

Research note, 2026-12-16. This records a measured problem in the taxonomy-v1
routing setup, the evidence for what actually causes it, and the constraints on
the fix. Every number here was produced by running the real model, not
estimated.

## The question being asked

The runtime asks Laya one `choice` question with eight options, the eight
`taxonomy-v1` labels. The criteria for those options live in
`src/lib/laya.ts` as `CHOICE_QUESTION.criteria`.

Laya renders a choice question as a fixed-length head:

```
[CLS] <type> question: <instructions> [SEP] [MASK] opt0 [MASK] opt1 ... [SEP]
```

The head budget is `head_max_len`, which is `256` in the checkpoint config
(`rl_agent_config.json`). Both the TypeScript inference path and the Python
training path compute the head the same way: every option is rendered in full,
the options are subtracted from the budget, and whatever is left over is the
number of instruction tokens that survive.

Measured with the actual tokenizer of the local `laya-base` checkpoint:

| Part | Tokens |
|---|---:|
| Instruction | 35 |
| Eight options, rendered in full | 262 |
| Budget (`head_max_len`) | 256 |
| Budget left after the options | -6 |
| Instruction tokens kept | 20 of 35 |
| Instruction tokens dropped | 15 |

The options do not collapse, so nothing fails loudly. But 15 of the 35
instruction tokens are cut, and the tail of the instruction is what goes:
`meskipun pertanyaan menyebut beberapa hal.` is never seen by the model. The
instruction says to pick one dominant area even when the question mentions
several things, and the model never receives that instruction.

The same run showed the per-option cap is applied as well. Options render at
27 to 37 tokens each, above the 16 tokens that remain per option once the
budget is divided, so every option is truncated to a flat 30 tokens. The
longest criteria lose the most, for example `informasi-institusi` keeps
`Penelitian, pengabdian, publikasi, kerja sama, dokumen resmi.` but drops
the trailing part of its own label description.

The cap slices inside each option, so the eight capped options occupy 236
tokens rather than 240, and 20 instruction tokens survive. That count was
verified against the library's own `buildQuestionPrefix`, and the resulting
prefix length matches exactly.

`runlaya` does not expose `headMaxLen` per request, so the budget cannot be
raised from the client. It is fixed by the checkpoint config. The fix has to
come from the criteria text itself.

## Evidence that this costs accuracy

The baseline reproduces the numbers already recorded in the project, which is
the check that the measurement is trustworthy:

| Recorded number | Source | Reproduced |
|---|---|---|
| 13/32 on the taxonomy-v1 evaluation set | `data/results/routing-v1-latest.json` | 13/32, identical probabilities |
| 43/80 on batch-001 | `reviews/laya-probe.json` | matches |
| 28/80 on batch-002 | `reviews/laya-probe.json` | matches |

The same 192 items (160 pool items from batch-001 and batch-002, plus the 32
evaluation items) were then scored with eight question variants. The model is
`laya-base`, the upstream `laya-multilingual` checkpoint byte for byte, and
the prediction path is the same `laya-ts` code the server uses.

| Variant | Instructions | Criteria | Head | Pool 160 | Eval 32 | Total 192 |
|---|---|---|---:|---:|---:|---:|
| A baseline | long | long | 256 | 68 (42.5%) | 13 (40.6%) | 81 (42.2%) |
| B short | short | short | 256 | 84 (52.5%) | 20 (62.5%) | 104 (54.2%) |
| C baseline, larger head | long | long | 512 | 69 (43.1%) | 15 (46.9%) | 84 (43.8%) |
| D short, larger head | short | short | 512 | 84 (52.5%) | 20 (62.5%) | 104 (54.2%) |
| E baseline, smaller head | long | long | 192 | 65 (40.6%) | 14 (43.8%) | 79 (41.2%) |
| F short, smaller head | short | short | 192 | 84 (52.5%) | 20 (62.5%) | 104 (54.2%) |
| G short instruction only | short | long | 256 | 72 (45.0%) | 18 (56.3%) | 90 (46.9%) |
| H short criteria only | long | short | 256 | 78 (48.8%) | 17 (53.1%) | 95 (49.5%) |

Shortening the criteria moves the pool from 68 to 84 correct and the evaluation
set from 13 to 20, with no change to the model and no change to the data.

### Two separate causes, not one

The first hypothesis was that truncation is the whole problem. Variant C
refutes it. At a head budget of 512 the long criteria fit completely, with no
truncation anywhere:

| Variant | Head | Instruction dropped | Option cap | Total 192 |
|---|---:|---:|---|---:|
| A baseline | 256 | 15 tokens | 30 tokens per option | 81 (42.2%) |
| C baseline | 512 | 0 | none | 84 (43.8%) |
| G short instruction, long criteria | 256 | 0 | 30 tokens per option | 90 (46.9%) |
| H long instruction, short criteria | 256 | 0 | none | 95 (49.5%) |
| B short instruction, short criteria | 256 | 0 | none | 104 (54.2%) |

Removing every truncation (C) buys 3 items. Removing the truncation and
shortening the criteria (B) buys 23. So truncation is a real defect worth
fixing, but it accounts for a small part of the gap. The larger part is the
criteria text itself: long, overlapping criteria give the model a harder
discrimination problem, independent of token budgets.

This distinction matters for the thesis. If truncation were the only cause,
the fix would be a config change and fine-tuning would then work on a clean
question. Since the criteria wording dominates, the criteria have to be
designed as a research artifact, reviewed and frozen, and fine-tuning has to
run against the final wording.

The head budget is not a usable lever in practice. B, D and F are identical
even though the head budget is 256, 512 and 192, because with short criteria
the options fit inside the budget at every one of those sizes. And `runlaya`
does not expose `headMaxLen` per request, so the budget is fixed by the
checkpoint config in any case.

G and H separate the two halves of the change. A short instruction with long
criteria gives 90, a long instruction with short criteria gives 95, and both
short gives 104. Both halves help, and they are roughly additive.

Head arithmetic for the short variant, measured the same way:

| Part | Tokens |
|---|---:|
| Instruction | 15 |
| Eight options, rendered in full | 149 |
| Budget after the options | 107 |
| Instruction tokens dropped | 0 |

Nothing is truncated. The instruction arrives in full, every option arrives in
full, and no per-option cap is applied.

## What the baseline gets wrong

The confusion pattern in the baseline is not random. `akademik` is predicted
3.1 times more often than it occurs, and `profil-institusi` is predicted 20
times less often:

| Label | Times predicted | Times it occurs | Ratio |
|---|---:|---:|---:|
| `akademik` | 62 | 20 | 3.10x |
| `program-studi` | 29 | 20 | 1.45x |
| `informasi-institusi` | 20 | 20 | 1.00x |
| `calon-mahasiswa` | 17 | 20 | 0.85x |
| `luar-topik` | 16 | 20 | 0.80x |
| `layanan-kampus` | 10 | 20 | 0.50x |
| `kehidupan-kampus` | 5 | 20 | 0.25x |
| `profil-institusi` | 1 | 20 | 0.05x |

`profil-institusi` was predicted once in 160 items. With short criteria it is
predicted often enough to be correct 5 times out of 23. The dominant baseline
error, `profil-institusi` into `akademik`, happened 11 times.

Twelve of the twenty `luar-topik` items leak into a campus area. Off-topic
detection depends on the model recognising what is not about Polinema, and a
truncated instruction plus overlapping criteria makes that weaker. With short
criteria, `luar-topik` improves from 9 to 12 correct out of 24.

## Why this matters for the thesis

Three consequences for the research plan:

1. The recorded 40.6% baseline understates the base model. The problem is
   mostly in how the question is asked, not in the model. A fine-tuning run
   against the current criteria would be fine-tuning against a question the
   model can only partly see, and against criteria that overlap.
2. The criteria text is a research variable, not only a wording detail. It
   should be designed deliberately, reviewed, and frozen, with the measurement
   above as the reason.
3. The fix must be applied before any training data is frozen, because the
   criteria are part of every training item. A model fine-tuned on the current
   criteria would learn to work around the truncation, and that workaround
   would not transfer to the final runtime.

## Constraints on the fix

- The eight labels are the approved `taxonomy-v1` snapshot and do not change.
- The criteria must stay in Indonesian, because they describe Indonesian
  intents.
- The criteria must still be mutually distinguishable. A shorter criterion
  that no longer separates `layanan-kampus` from `kehidupan-kampus` would buy
  accuracy on this set and lose meaning. The short criteria used above are a
  measurement probe, not a proposed final wording.
- The measurement above uses the pool and the evaluation set that already
  exist. It is a tuning result, not a final result. The evaluation set was
  still `draft` and not frozen when measured on 2026-12-17. On 2026-12-19 it
  was expanded to 64 items (8 per label) and frozen, so a frozen independent
  test set is still required before any claim is made.

## Open questions

- The evaluation set had 32 items and 4 per label when this note was measured
  on 2026-12-17. That was too small to separate a real improvement from noise.
  The short-criteria gain is 7 items on that draft, which is large enough to be
  worth taking seriously, but not enough to be a result. On 2026-12-19 the set
  was expanded to 64 frozen items; a fresh measurement on it is pending.
- `max_prefixes: 6` in the checkpoint config does not appear anywhere in the
  inference code, Python or TypeScript. It is metadata, not a runtime limit,
  and it does not explain the failure.
- The short criteria in this note were written as a probe, not as a careful
  reading of each boundary. A researcher-written version that keeps every
  distinction the current criteria make should be measured against the same
  harness before it is adopted.
- Whether the criteria should be short-but-specific or long-and-truncated is
  an open question the researcher should decide. This note only shows that
  "short enough to fit" beats "long and cut".

## Candidate criteria measured on 2026-12-17

Three shorter wordings were drafted as candidates. All three fit the 256
token head budget with no truncation and no collapsed options:

| Code | Name | Instruction tokens | Option tokens | Cap |
|---|---|---:|---:|---|
| K1 | Kata kunci | 15 | 149 | none |
| K2 | Kalimat pendek | 17 | 200 | none |
| K3 | Pangkas asli | 29 | 221 | none |

K1 is the same wording as the probe variant above. K2 is a slightly fuller
sentence form. K3 is the current text with only filler words removed.

Measured on the same 192 items (160 pool items, 32 evaluation items):

| Wordset | Pool 160 | Eval 32 | Total 192 |
|---|---:|---:|---:|
| Current criteria | 68 (42.5%) | 13 (40.6%) | 81 (42.2%) |
| K1 Kata kunci | 84 (52.5%) | 20 (62.5%) | 104 (54.2%) |
| K2 Kalimat pendek | 79 (49.4%) | 19 (59.4%) | 98 (51.0%) |
| K3 Pangkas asli | 67 (41.9%) | 14 (43.8%) | 81 (42.2%) |
| K1 plus extra detail | 66 (41.3%) | 15 (46.9%) | 81 (42.2%) |

The extra-detail variant added back missing terms from the original criteria
(organisasi, pimpinan, prospek, SPMB, double degree, pedoman, KRS, nilai,
yudisium, bantuan teknis, organisasi mahasiswa, keamanan, akuntabilitas).
It fit the budget at 194 option tokens, but it scored the same as the current
long criteria. Adding detail back costs accuracy, so the shorter K1 wording
is the one to keep.

K1 wins on all three counts. K2 is close. K3 shows that removing filler words
alone does not help, because the criteria still list too many overlapping
topics.

Candidate texts:

| Label | K1 | K2 | K3 |
|---|---|---|---|
| `profil-institusi` | Identitas, sejarah, visi misi, akreditasi, lokasi Polinema. | Identitas, sejarah, visi misi, organisasi, akreditasi, lokasi, atau pimpinan Polinema. | Pertanyaan tentang identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, atau gambaran umum Polinema. |
| `program-studi` | Jurusan, program studi, jenjang, PSDKU. | Jurusan, program studi, jenjang pendidikan, bidang belajar, atau PSDKU. | Pertanyaan tentang jurusan, program studi, jenjang, bidang belajar, prospek, atau PSDKU Polinema. |
| `calon-mahasiswa` | Pendaftaran, jalur masuk, beasiswa, cara mendaftar. | Pendaftaran, jalur masuk, SPMB, beasiswa, kelas internasional, atau double degree. | Pertanyaan tentang pendaftaran, jalur masuk, SPMB, beasiswa, kelas internasional, atau cara mendaftar. |
| `akademik` | Kalender akademik, MBKM, jadwal kuliah, urusan mahasiswa. | Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, atau yudisium. | Pertanyaan tentang kalender akademik, pedoman, MBKM, jadwal kuliah, atau urusan akademik mahasiswa. |
| `layanan-kampus` | BAK, BAUK, PUSKOM, kontak unit, layanan administrasi. | BAK, BAUK, PUSKOM, kontak unit, layanan administrasi, atau bantuan teknis. | Pertanyaan tentang BAK, BAUK, PUSKOM, kontak unit, layanan administrasi, atau bantuan teknis. |
| `kehidupan-kampus` | Fasilitas, UKM, olahraga, kesehatan, kehidupan kampus. | Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, atau keamanan. | Pertanyaan tentang fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, atau keamanan. |
| `informasi-institusi` | Penelitian, pengabdian, publikasi, kerja sama, dokumen resmi. | Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, atau dokumen resmi. | Pertanyaan tentang penelitian, pengabdian, publikasi, kerja sama, atau dokumen resmi. |
| `luar-topik` | Bukan tentang Polinema. | Bukan tentang Polinema, misalnya resep, cuaca, laptop, kode, atau film. | Bukan pertanyaan tentang Polinema: resep, cuaca, laptop, kode, film, atau topik umum lain. |

Instructions used for each candidate:

- K1: `Area informasi utama dalam konteks Polinema. Pilih satu.`
- K2: `Pilih satu area utama pertanyaan tentang Polinema, meskipun menyebut beberapa hal.`
- K3: `Pesan pengguna termasuk area informasi utama yang mana dalam konteks Politeknik Negeri Malang (Polinema)? Pilih satu area utama.`

K1 is adopted in `src/lib/laya.ts` on 2026-12-17 after the researcher
reviewed the eight descriptions. The wording is the same probe used earlier.
The eight labels remain the approved `taxonomy-v1` snapshot.
