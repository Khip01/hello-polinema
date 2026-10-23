import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Agent } from "laya-ts";

type Label = "profil" | "jurusan" | "pendaftaran" | "kontak" | "luar-topik";
type Case = { id: string; label: Label; text: string };

type Answer = {
  type: string;
  noul?: number;
  choice?: string;
  confidence?: number;
  probabilities?: Record<string, number>;
};

type EvaluationResult = {
  generatedAt: string;
  caseCount: number;
  cases: Array<{
    id: string;
    label: Label;
    text: string;
    noul: { predicted: Label; scores: Record<Label, number> };
    choice: { predicted: string; probabilities: Record<string, number> };
  }>;
  summary: {
    noulAccuracy: number;
    choiceAccuracy: number;
    noulCorrect: number;
    choiceCorrect: number;
  };
};

const MODEL_DIR = process.env["MODEL_DIR"] ?? fileURLToPath(new URL("../model/", import.meta.url));
const DATASET_PATH = fileURLToPath(new URL("../data/routing-evaluation.json", import.meta.url));
const OUTPUT_PATH = fileURLToPath(new URL("../data/results/routing-latest.json", import.meta.url));

const LABELS: Label[] = ["profil", "jurusan", "pendaftaran", "kontak", "luar-topik"];

const NOUL_QUESTIONS = {
  profil: noul("Apakah pesan pengguna menanyakan profil atau informasi umum tentang Polinema?", "profil Polinema, sejarah, identitas, akreditasi, lokasi", "topik lain"),
  jurusan: noul("Apakah pesan pengguna menanyakan jurusan atau program studi di Polinema?", "jurusan, prodi, program studi, bidang belajar", "topik lain"),
  pendaftaran: noul("Apakah pesan pengguna menanyakan pendaftaran atau cara masuk kuliah di Polinema?", "pendaftaran, syarat, jalur masuk, biaya daftar, mahasiswa baru", "topik lain"),
  kontak: noul("Apakah pesan pengguna menanyakan cara menghubungi Polinema?", "nomor telepon, email, media sosial, alamat kontak", "topik lain"),
  "luar-topik": noul("Apakah pesan pengguna bukan pertanyaan tentang Polinema?", "resep, cuaca, laptop, kode, film, atau topik umum lain", "pertanyaan tentang Polinema"),
};

const CHOICE_QUESTION = {
  type: "choice",
  instructions: "Topik utama pesan pengguna adalah apa? Pilih satu kategori yang paling sesuai.",
  criteria: {
    profil: "profil, sejarah, identitas, akreditasi, atau informasi umum Polinema",
    jurusan: "jurusan, program studi, prodi, atau bidang belajar di Polinema",
    pendaftaran: "pendaftaran, syarat masuk, jalur masuk, biaya daftar, atau mahasiswa baru",
    kontak: "nomor telepon, email, media sosial, alamat, atau cara menghubungi Polinema",
    "luar-topik": "bukan tentang Polinema, misalnya resep, cuaca, laptop, kode, atau film",
  },
} as const;

function noul(instructions: string, yes: string, no: string) {
  return { type: "noul" as const, instructions, criteria: { true: yes, false: no } };
}

function round(value: number): number {
  return Number(value.toFixed(6));
}

function argmax(scores: Record<Label, number>): Label {
  return LABELS.reduce((best, label) => (scores[label] > scores[best] ? label : best), "profil" as Label);
}

type Matrix = Record<string, Record<string, number>>;

function buildMatrix(results: EvaluationResult["cases"], method: "noul" | "choice"): Matrix {
  const m: Matrix = {};
  for (const l of LABELS) {
    m[l] = {};
    for (const p of LABELS) m[l][p] = 0;
  }
  for (const r of results) {
    const predicted = r[method].predicted;
    const row = m[r.label];
    if (!row) continue;
    row[predicted] = (row[predicted] ?? 0) + 1;
  }
  return m;
}

function printMatrix(method: string, matrix: Matrix): void {
  const pad = 12;
  console.log(`\nConfusion matrix (${method}):`);
  console.log("  " + "".padEnd(pad) + LABELS.map((l) => l.slice(0, 9).padStart(10)).join(""));
  for (const actual of LABELS) {
    const row = LABELS.map((p) => String(matrix[actual]?.[p] ?? 0).padStart(10)).join("");
    console.log("  " + actual.padEnd(pad) + row);
  }
  console.log("  " + "=".repeat(pad + 10 * LABELS.length));
  for (const l of LABELS) {
    const total = LABELS.reduce((s, p) => s + (matrix[l]?.[p] ?? 0), 0);
    const correct = matrix[l]?.[l] ?? 0;
    const pct = total > 0 ? ((correct / total) * 100).toFixed(0) : "0";
    console.log(`  ${l.padEnd(pad)} ${correct}/${total} benar (${pct}%)`);
  }
}

async function main(): Promise<void> {
  const cases = JSON.parse(await readFile(DATASET_PATH, "utf8")) as Case[];
  const agent = await Agent.load(MODEL_DIR);
  const results: EvaluationResult["cases"] = [];
  let noulCorrect = 0;
  let choiceCorrect = 0;

  console.log(`Memuat model dari ${MODEL_DIR}`);
  const outputs = await agent.predictBatch(
    cases.map((item) => item.text),
    { ...NOUL_QUESTIONS, topic_choice: CHOICE_QUESTION },
    { batchSize: 4 },
  );

  for (const [index, item] of cases.entries()) {
    const out = outputs[index];
    if (!out) throw new Error(`missing prediction for case ${item.id}`);
    const noulScores = Object.fromEntries(
      LABELS.map((label) => {
        const answer = out.answers[label] as Answer;
        return [label, answer.noul ?? 0];
      }),
    ) as Record<Label, number>;
    const choiceAnswer = out.answers.topic_choice as Answer;
    const noulPredicted = argmax(noulScores);
    const choicePredicted = choiceAnswer.choice ?? "(missing)";
    if (noulPredicted === item.label) noulCorrect += 1;
    if (choicePredicted === item.label) choiceCorrect += 1;
    results.push({
      id: item.id,
      label: item.label,
      text: item.text,
      noul: { predicted: noulPredicted, scores: Object.fromEntries(LABELS.map((label) => [label, round(noulScores[label])])) as Record<Label, number> },
      choice: { predicted: choicePredicted, probabilities: Object.fromEntries(Object.entries(choiceAnswer.probabilities ?? {}).map(([key, value]) => [key, round(value)])) },
    });
  }

  const report: EvaluationResult = {
    generatedAt: new Date().toISOString(),
    caseCount: cases.length,
    cases: results,
    summary: {
      noulAccuracy: round(noulCorrect / cases.length),
      choiceAccuracy: round(choiceCorrect / cases.length),
      noulCorrect,
      choiceCorrect,
    },
  };
  await mkdir(fileURLToPath(new URL("../data/results/", import.meta.url)), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(report, null, 2)}\n`);

  console.log(`\nDataset: ${cases.length} kalimat`);
  console.log(`noul:   ${noulCorrect}/${cases.length} (${(report.summary.noulAccuracy * 100).toFixed(1)}%)`);
  console.log(`choice: ${choiceCorrect}/${cases.length} (${(report.summary.choiceAccuracy * 100).toFixed(1)}%)`);

  const noulMatrix = buildMatrix(results, "noul");
  const choiceMatrix = buildMatrix(results, "choice");
  printMatrix("noul", noulMatrix);
  printMatrix("choice", choiceMatrix);

  console.log(`\nDetail: ${OUTPUT_PATH}`);
}

main().catch((error: unknown) => {
  console.error("GAGAL:", error);
  process.exit(1);
});
