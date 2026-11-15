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

type Batch2Item = {
  id: string;
  text: string;
  label: PilotLabel | null;
  group: "hard-negative" | "ambiguous";
  style: string;
  source: string;
  candidate_labels?: PilotLabel[];
};

type Batch2Dataset = {
  meta: { status: string; batch: string; taxonomy_version: string; [key: string]: unknown };
  items: Batch2Item[];
};

type Batch2Result = {
  generated_at: string;
  dataset_version: string;
  dataset_status: string;
  taxonomy_version: string;
  model: string;
  case_count: number;
  hard_negative: {
    correct: number;
    total: number;
    accuracy: number;
  };
  ambiguous: {
    total: number;
    predicted_in_candidate_set: number;
    candidate_hit_rate: number;
    accuracy: null;
    note: string;
  };
  cases: Array<{
    id: string;
    text: string;
    group: Batch2Item["group"];
    label: PilotLabel | null;
    candidate_labels?: PilotLabel[];
    choice: {
      predicted: string;
      confidence: number;
      probabilities: Record<string, number>;
    };
    correct: boolean | null;
    predicted_in_candidate_set: boolean | null;
  }>;
  limitations: string[];
};

const DATASET_PATH = fileURLToPath(new URL("../data/pilot-v1/batch-2-draft.json", import.meta.url));
const REPORT_PATH = fileURLToPath(new URL("../data/pilot-v1/batch-2-validation-report.json", import.meta.url));
const OUTPUT_PATH = fileURLToPath(new URL("../data/pilot-v1/batch-2-laya-results.json", import.meta.url));

function round(value: number): number {
  return Number(value.toFixed(6));
}

function isLabel(value: unknown): value is PilotLabel {
  return typeof value === "string" && [
    "profil-institusi",
    "program-studi",
    "calon-mahasiswa",
    "akademik",
    "layanan-kampus",
    "kehidupan-kampus",
    "informasi-institusi",
    "luar-topik",
  ].includes(value);
}

function loadDataset(raw: string): Batch2Dataset {
  const dataset = JSON.parse(raw) as Partial<Batch2Dataset>;
  if (!dataset.meta || dataset.meta.taxonomy_version !== "taxonomy-v1" || dataset.meta.batch !== "pilot-v1-batch-2") {
    throw new Error("Dataset batch kedua tidak memiliki metadata taxonomy-v1 yang benar.");
  }
  if (!Array.isArray(dataset.items) || dataset.items.length !== 16) {
    throw new Error("Dataset batch kedua harus memiliki 16 item.");
  }
  for (const item of dataset.items) {
    if (!item || typeof item.id !== "string" || typeof item.text !== "string") {
      throw new Error("Setiap item batch kedua harus memiliki id dan text.");
    }
    if (item.group === "hard-negative" && !isLabel(item.label)) {
      throw new Error(`Hard-negative ${item.id} tidak memiliki label rujukan sah.`);
    }
    if (item.group === "ambiguous" && (item.label !== null || !item.candidate_labels?.length)) {
      throw new Error(`Ambiguous ${item.id} harus memiliki label null dan kandidat label.`);
    }
  }
  return dataset as Batch2Dataset;
}

async function main(): Promise<void> {
  const dataset = loadDataset(await readFile(DATASET_PATH, "utf8"));
  const model = runlayaModel();
  const outputs = await predictBatch(dataset.items.map((item) => item.text), { topic: CHOICE_QUESTION }, model);
  const cases: Batch2Result["cases"] = [];
  let hardNegativeCorrect = 0;
  let hardNegativeTotal = 0;
  let ambiguousCandidateHit = 0;
  let ambiguousTotal = 0;

  console.log(`Model: ${model} lewat API runlaya`);
  console.log(`Taxonomy: ${dataset.meta.taxonomy_version}`);
  console.log(`Dataset: ${dataset.items.length} kalimat`);
  console.log("Ambiguous tidak dimasukkan ke akurasi karena tidak memiliki gold label tunggal.");

  for (const [index, item] of dataset.items.entries()) {
    const output = outputs[index];
    if (!output) throw new Error(`Prediksi hilang untuk ${item.id}`);
    const answer = output.answers["topic"] as RunlayaAnswer | undefined;
    const predicted = answer?.choice ?? "(missing)";
    const probabilities = Object.fromEntries(
      Object.entries(answer?.probabilities ?? {}).map(([label, probability]) => [label, round(probability)]),
    );
    const isHardNegative = item.group === "hard-negative";
    const correct = isHardNegative ? predicted === item.label : null;
    const candidateHit = item.group === "ambiguous" ? item.candidate_labels?.includes(predicted as PilotLabel) ?? false : null;
    if (isHardNegative) {
      hardNegativeTotal += 1;
      if (correct) hardNegativeCorrect += 1;
    } else {
      ambiguousTotal += 1;
      if (candidateHit) ambiguousCandidateHit += 1;
    }
    const resultCase: Batch2Result["cases"][number] = {
      id: item.id,
      text: item.text,
      group: item.group,
      label: item.label,
      choice: { predicted, confidence: round(answer?.confidence ?? 0), probabilities },
      correct,
      predicted_in_candidate_set: candidateHit,
    };
    if (item.candidate_labels) resultCase.candidate_labels = item.candidate_labels;
    cases.push(resultCase);
  }

  const report: Batch2Result = {
    generated_at: new Date().toISOString(),
    dataset_version: dataset.meta.batch,
    dataset_status: dataset.meta.status,
    taxonomy_version: dataset.meta.taxonomy_version,
    model,
    case_count: dataset.items.length,
    hard_negative: {
      correct: hardNegativeCorrect,
      total: hardNegativeTotal,
      accuracy: round(hardNegativeCorrect / hardNegativeTotal),
    },
    ambiguous: {
      total: ambiguousTotal,
      predicted_in_candidate_set: ambiguousCandidateHit,
      candidate_hit_rate: round(ambiguousCandidateHit / ambiguousTotal),
      accuracy: null,
      note: "Laya choice selalu memilih satu label; pilot belum memiliki mekanisme klarifikasi yang dievaluasi.",
    },
    cases,
    limitations: [
      "Label hard-negative masih provisional dan belum disahkan manusia.",
      "Ambiguous tidak memiliki gold label tunggal; candidate_hit bukan akurasi.",
      "Review semantik batch kedua belum independen dari generator.",
      "Hasil eksploratori ini bukan evaluasi final atau keputusan fine-tuning.",
    ],
  };

  await mkdir(fileURLToPath(new URL("../data/pilot-v1/", import.meta.url)), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(report, null, 2)}\n`);
  const validation = JSON.parse(await readFile(REPORT_PATH, "utf8")) as Record<string, unknown>;
  validation.laya_routing = {
    status: "completed_exploratory",
    model,
    hard_negative: report.hard_negative,
    ambiguous: report.ambiguous,
    accuracy_scope: "hard-negative only",
  };
  await writeFile(REPORT_PATH, `${JSON.stringify(validation, null, 2)}\n`);

  console.log(`\nHard-negative: ${hardNegativeCorrect}/${hardNegativeTotal} (${(report.hard_negative.accuracy * 100).toFixed(1)}%)`);
  console.log(`Ambiguous candidate hit: ${ambiguousCandidateHit}/${ambiguousTotal} (${(report.ambiguous.candidate_hit_rate * 100).toFixed(1)}%, bukan akurasi)`);
  console.log(`Detail: ${OUTPUT_PATH}`);
}

main().catch((error: unknown) => {
  console.error(`GAGAL: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
