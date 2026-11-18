import "dotenv/config";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { CHOICE_QUESTION } from "../src/lib/laya.ts";
import { predictBatch, runlayaModel } from "../src/lib/runlaya.ts";

/**
 * Menjalankan Laya basis pada setiap item kandidat satu batch, lalu menyimpan
 * hasilnya sebagai metadata di reviews/. Data training (data.json) tidak diubah.
 * Pemakaian: node scripts/probe-training-v1-laya.ts batch-001
 */

const BATCH = process.argv[2] ?? "batch-001";
const POOL_DIR = fileURLToPath(new URL("../data/training-v1/", import.meta.url));
const DATA_PATH = `${POOL_DIR}${BATCH}/data.json`;
const OUT_PATH = `${POOL_DIR}${BATCH}/reviews/laya-probe.json`;

type Item = { id: string; text: string; label: string; group: string; confusable_with?: string | null };

const data = JSON.parse(await readFile(DATA_PATH, "utf8")) as { items: Item[] };
const model = runlayaModel();

const results = await predictBatch(
  data.items.map((i) => i.text),
  { topic: CHOICE_QUESTION },
  model,
);

const rows = data.items.map((item, idx) => {
  const answer = results[idx]?.answers["topic"];
  const predicted = answer?.choice ?? null;
  return {
    item_id: item.id,
    text: item.text,
    label: item.label,
    group: item.group,
    confusable_with: item.confusable_with ?? null,
    predicted,
    correct: predicted === item.label,
    confidence: answer?.confidence ?? null,
    probabilities: answer?.probabilities ?? {},
  };
});

const correct = rows.filter((r) => r.correct).length;
const summary = {
  total: rows.length,
  correct,
  accuracy: Number((correct / rows.length).toFixed(4)),
};

const doc = {
  batch: BATCH,
  model,
  probed_at: new Date().toISOString(),
  purpose:
    "Metadata pengukuran Laya basis per item. Tidak masuk training. Dipakai untuk menilai kesulitan item, bukan untuk mengubah label.",
  summary,
  items: rows,
};

await writeFile(OUT_PATH, JSON.stringify(doc, null, 2) + "\n", "utf8");
console.log(JSON.stringify({ batch: BATCH, model, ...summary, out: OUT_PATH }, null, 2));
