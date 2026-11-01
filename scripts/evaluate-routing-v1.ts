import "dotenv/config";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { CHOICE_QUESTION } from "../src/lib/laya.ts";
import { predictBatch, runlayaModel, type RunlayaAnswer } from "../src/lib/runlaya.ts";
import { TOPIC_LABELS, type TopicLabel } from "../src/lib/cards.ts";

type RoutingLabel = TopicLabel | "luar-topik";
type EvaluationCase = { id: string; label: RoutingLabel; text: string };
type EvaluationDataset = {
  meta: {
    taxonomyVersion: string;
    status: string;
    createdAt: string;
    purpose: string;
  };
  items: EvaluationCase[];
};

type EvaluationResult = {
  generatedAt: string;
  taxonomyVersion: string;
  model: string;
  caseCount: number;
  labels: RoutingLabel[];
  cases: Array<{
    id: string;
    label: RoutingLabel;
    text: string;
    choice: {
      predicted: string;
      confidence: number;
      probabilities: Record<string, number>;
    };
  }>;
  summary: {
    correct: number;
    accuracy: number;
    perLabel: Record<RoutingLabel, { correct: number; total: number; accuracy: number }>;
    confusionMatrix: Record<RoutingLabel, Record<string, number>>;
  };
};

const DATASET_PATH = fileURLToPath(new URL("../data/routing-evaluation-v1.json", import.meta.url));
const OUTPUT_PATH = fileURLToPath(new URL("../data/results/routing-v1-latest.json", import.meta.url));
const LABELS: RoutingLabel[] = [...TOPIC_LABELS, "luar-topik"];

function isRoutingLabel(value: unknown): value is RoutingLabel {
  return typeof value === "string" && LABELS.includes(value as RoutingLabel);
}

function round(value: number): number {
  return Number(value.toFixed(6));
}

function loadDataset(raw: string): EvaluationDataset {
  const parsed = JSON.parse(raw) as Partial<EvaluationDataset>;
  if (!parsed.meta || parsed.meta.taxonomyVersion !== "taxonomy-v1") {
    throw new Error("Dataset harus memiliki meta.taxonomyVersion = taxonomy-v1.");
  }
  if (!Array.isArray(parsed.items) || parsed.items.length === 0) {
    throw new Error("Dataset taxonomy-v1 harus memiliki items yang tidak kosong.");
  }
  if (parsed.items.length < LABELS.length) {
    throw new Error("Dataset taxonomy-v1 harus mencakup setiap label setidaknya sekali.");
  }

  const labelsPresent = new Set<RoutingLabel>();
  for (const item of parsed.items) {
    if (
      typeof item !== "object" ||
      item === null ||
      typeof item.id !== "string" ||
      typeof item.text !== "string" ||
      !isRoutingLabel(item.label)
    ) {
      throw new Error("Setiap item dataset harus memiliki id, text, dan label routing-v1 yang valid.");
    }
    labelsPresent.add(item.label);
  }
  for (const label of LABELS) {
    if (!labelsPresent.has(label)) {
      throw new Error(`Dataset taxonomy-v1 tidak memiliki contoh untuk label ${label}.`);
    }
  }

  return parsed as EvaluationDataset;
}

function emptyMatrix(): Record<RoutingLabel, Record<string, number>> {
  return Object.fromEntries(
    LABELS.map((actual) => [
      actual,
      Object.fromEntries(LABELS.map((predicted) => [predicted, 0])),
    ]),
  ) as Record<RoutingLabel, Record<string, number>>;
}

function printMatrix(matrix: Record<RoutingLabel, Record<string, number>>): void {
  const pad = 23;
  console.log("\nConfusion matrix (taxonomy-v1 choice):");
  console.log("  " + "".padEnd(pad) + LABELS.map((label) => label.slice(0, 18).padStart(20)).join(""));
  for (const actual of LABELS) {
    const row = LABELS.map((predicted) => String(matrix[actual]?.[predicted] ?? 0).padStart(20)).join("");
    console.log("  " + actual.padEnd(pad) + row);
  }
}

async function main(): Promise<void> {
  const dataset = loadDataset(await readFile(DATASET_PATH, "utf8"));
  const model = runlayaModel();
  const results: EvaluationResult["cases"] = [];
  const matrix = emptyMatrix();
  const counts = Object.fromEntries(
    LABELS.map((label) => [label, { correct: 0, total: 0 }]),
  ) as Record<RoutingLabel, { correct: number; total: number }>;
  let correct = 0;

  console.log(`Model: ${model} lewat API runlaya`);
  console.log(`Taxonomy: ${dataset.meta.taxonomyVersion}`);
  console.log(`Dataset: ${dataset.items.length} kalimat`);

  const outputs = await predictBatch(
    dataset.items.map((item) => item.text),
    { topic: CHOICE_QUESTION },
    model,
  );

  for (const [index, item] of dataset.items.entries()) {
    const output = outputs[index];
    if (!output) throw new Error(`Missing prediction for case ${item.id}`);

    const answer = output.answers["topic"] as RunlayaAnswer | undefined;
    const predicted = answer?.choice ?? "(missing)";
    const probabilities = Object.fromEntries(
      Object.entries(answer?.probabilities ?? {}).map(([label, probability]) => [label, round(probability)]),
    );
    const isCorrect = predicted === item.label;
    if (isCorrect) correct += 1;
    counts[item.label].total += 1;
    if (isCorrect) counts[item.label].correct += 1;
    if (matrix[item.label]) {
      matrix[item.label][predicted] = (matrix[item.label][predicted] ?? 0) + 1;
    }

    results.push({
      id: item.id,
      label: item.label,
      text: item.text,
      choice: {
        predicted,
        confidence: round(answer?.confidence ?? 0),
        probabilities,
      },
    });
  }

  const perLabel = Object.fromEntries(
    LABELS.map((label) => {
      const count = counts[label];
      return [
        label,
        {
          correct: count.correct,
          total: count.total,
          accuracy: round(count.total > 0 ? count.correct / count.total : 0),
        },
      ];
    }),
  ) as EvaluationResult["summary"]["perLabel"];

  const report: EvaluationResult = {
    generatedAt: new Date().toISOString(),
    taxonomyVersion: dataset.meta.taxonomyVersion,
    model,
    caseCount: dataset.items.length,
    labels: LABELS,
    cases: results,
    summary: {
      correct,
      accuracy: round(correct / dataset.items.length),
      perLabel,
      confusionMatrix: matrix,
    },
  };

  await mkdir(fileURLToPath(new URL("../data/results/", import.meta.url)), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(report, null, 2)}\n`);

  console.log(`\nChoice: ${correct}/${dataset.items.length} (${(report.summary.accuracy * 100).toFixed(1)}%)`);
  for (const label of LABELS) {
    const item = perLabel[label];
    console.log(`  ${label}: ${item.correct}/${item.total} (${(item.accuracy * 100).toFixed(1)}%)`);
  }
  printMatrix(matrix);
  console.log(`\nDetail: ${OUTPUT_PATH}`);
}

main().catch((error: unknown) => {
  console.error("GAGAL:", error);
  process.exit(1);
});
