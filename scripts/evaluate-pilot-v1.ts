import "dotenv/config";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { CHOICE_QUESTION } from "../src/lib/laya.ts";
import { predictBatch, runlayaModel, type RunlayaAnswer } from "../src/lib/runlaya.ts";

type PilotLabel =
  | "profil-institusi"
  | "program-studi"
  | "calon-mahasiswa"
  | "akademik"
  | "layanan-kampus"
  | "kehidupan-kampus"
  | "informasi-institusi"
  | "luar-topik";

type PilotItem = {
  id: string;
  text: string;
  label: PilotLabel;
  group: string;
  style: string;
  source: string;
};

type PilotDataset = {
  meta: {
    status: string;
    taxonomy_version: string;
    [key: string]: unknown;
  };
  items: PilotItem[];
};

type PilotResult = {
  generated_at: string;
  dataset_version: string;
  dataset_status: string;
  label_status: "provisional_gold_pending_human";
  taxonomy_version: string;
  model: string;
  case_count: number;
  labels: PilotLabel[];
  cases: Array<{
    id: string;
    text: string;
    label: PilotLabel;
    group: string;
    style: string;
    choice: {
      predicted: string;
      confidence: number;
      probabilities: Record<string, number>;
    };
    correct: boolean;
  }>;
  summary: {
    correct: number;
    accuracy: number;
    per_label: Record<PilotLabel, { correct: number; total: number; accuracy: number }>;
    per_group: Record<string, { correct: number; total: number; accuracy: number }>;
    confusion_matrix: Record<PilotLabel, Record<string, number>>;
  };
  limitations: string[];
};

const DATASET_PATH = fileURLToPath(new URL("../data/pilot-v1/dataset-reviewed.json", import.meta.url));
const OUTPUT_PATH = fileURLToPath(new URL("../data/pilot-v1/laya-results.json", import.meta.url));
const LABELS: PilotLabel[] = [
  "profil-institusi",
  "program-studi",
  "calon-mahasiswa",
  "akademik",
  "layanan-kampus",
  "kehidupan-kampus",
  "informasi-institusi",
  "luar-topik",
];

function round(value: number): number {
  return Number(value.toFixed(6));
}

function emptyMatrix(): Record<PilotLabel, Record<string, number>> {
  return Object.fromEntries(
    LABELS.map((actual) => [actual, Object.fromEntries(LABELS.map((predicted) => [predicted, 0]))]),
  ) as Record<PilotLabel, Record<string, number>>;
}

function isLabel(value: unknown): value is PilotLabel {
  return typeof value === "string" && LABELS.includes(value as PilotLabel);
}

function loadDataset(raw: string): PilotDataset {
  const dataset = JSON.parse(raw) as Partial<PilotDataset>;
  if (!dataset.meta || dataset.meta.taxonomy_version !== "taxonomy-v1") {
    throw new Error("The pilot dataset must set meta.taxonomy_version to taxonomy-v1.");
  }
  if (!Array.isArray(dataset.items) || dataset.items.length === 0) {
    throw new Error("The pilot dataset must contain at least one item.");
  }
  for (const item of dataset.items) {
    if (!item || typeof item.id !== "string" || typeof item.text !== "string" || !isLabel(item.label)) {
      throw new Error("Every pilot item must have a valid id, text, and label.");
    }
  }
  return dataset as PilotDataset;
}

function printMatrix(matrix: Record<PilotLabel, Record<string, number>>): void {
  console.log("\nConfusion matrix (pilot-v1, provisional labels):");
  const pad = 24;
  console.log("  " + "".padEnd(pad) + LABELS.map((label) => label.slice(0, 18).padStart(20)).join(""));
  for (const actual of LABELS) {
    const row = LABELS.map((predicted) => String(matrix[actual]?.[predicted] ?? 0).padStart(20)).join("");
    console.log("  " + actual.padEnd(pad) + row);
  }
}

async function main(): Promise<void> {
  const dataset = loadDataset(await readFile(DATASET_PATH, "utf8"));
  const model = runlayaModel();
  const matrix = emptyMatrix();
  const results: PilotResult["cases"] = [];
  const counts = Object.fromEntries(LABELS.map((label) => [label, { correct: 0, total: 0 }])) as PilotResult["summary"]["per_label"];
  const groupCounts: Record<string, { correct: number; total: number }> = {};
  let correct = 0;

  console.log(`Model: ${model} through the runlaya API`);
  console.log(`Taxonomy: ${dataset.meta.taxonomy_version}`);
  console.log(`Dataset: ${dataset.items.length} utterances`);
  console.log(`Label status: provisional gold, human confirmation pending`);

  const outputs = await predictBatch(dataset.items.map((item) => item.text), { topic: CHOICE_QUESTION }, model);
  for (const [index, item] of dataset.items.entries()) {
    const output = outputs[index];
    if (!output) throw new Error(`Missing prediction for ${item.id}`);
    const answer = output.answers["topic"] as RunlayaAnswer | undefined;
    const predicted = answer?.choice ?? "(missing)";
    const isCorrect = predicted === item.label;
    const probabilities = Object.fromEntries(
      Object.entries(answer?.probabilities ?? {}).map(([label, probability]) => [label, round(probability)]),
    );
    if (isCorrect) correct += 1;
    counts[item.label].total += 1;
    if (isCorrect) counts[item.label].correct += 1;
    if (matrix[item.label]) matrix[item.label][predicted] = (matrix[item.label][predicted] ?? 0) + 1;
    const group = groupCounts[item.group] ?? { correct: 0, total: 0 };
    group.total += 1;
    if (isCorrect) group.correct += 1;
    groupCounts[item.group] = group;
    results.push({
      id: item.id,
      text: item.text,
      label: item.label,
      group: item.group,
      style: item.style,
      choice: {
        predicted,
        confidence: round(answer?.confidence ?? 0),
        probabilities,
      },
      correct: isCorrect,
    });
  }

  const perLabel = Object.fromEntries(
    LABELS.map((label) => {
      const count = counts[label];
      return [label, { correct: count.correct, total: count.total, accuracy: round(count.correct / count.total) }];
    }),
  ) as PilotResult["summary"]["per_label"];
  const perGroup = Object.fromEntries(
    Object.entries(groupCounts).map(([group, count]) => [
      group,
      { correct: count.correct, total: count.total, accuracy: round(count.correct / count.total) },
    ]),
  );
  const report: PilotResult = {
    generated_at: new Date().toISOString(),
    dataset_version: "pilot-v1-draft",
    dataset_status: dataset.meta.status,
    label_status: "provisional_gold_pending_human",
    taxonomy_version: dataset.meta.taxonomy_version,
    model,
    case_count: dataset.items.length,
    labels: LABELS,
    cases: results,
    summary: {
      correct,
      accuracy: round(correct / dataset.items.length),
      per_label: perLabel,
      per_group: perGroup,
      confusion_matrix: matrix,
    },
    limitations: [
      "Reference labels have not been confirmed by a human.",
      "Semantic review came from a first pass in the same session, not an independent LLM reviewer.",
      "This batch does not test hard-negative and ambiguous behavior.",
      "This is an exploratory pilot, not a final evaluation or fine-tuning decision.",
    ],
  };

  await mkdir(fileURLToPath(new URL("../data/pilot-v1/", import.meta.url)), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(report, null, 2)}\n`);
  console.log(`\nChoice: ${correct}/${dataset.items.length} (${(report.summary.accuracy * 100).toFixed(1)}%)`);
  for (const label of LABELS) {
    const item = perLabel[label];
    console.log(`  ${label}: ${item.correct}/${item.total} (${(item.accuracy * 100).toFixed(1)}%)`);
  }
  for (const [group, item] of Object.entries(perGroup)) {
    console.log(`  group:${group}: ${item.correct}/${item.total} (${(item.accuracy * 100).toFixed(1)}%)`);
  }
  printMatrix(matrix);
  console.log(`\nDetail: ${OUTPUT_PATH}`);
}

main().catch((error: unknown) => {
  console.error(`ERROR: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
