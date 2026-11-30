/**
 * Verify a model through the runlaya API: check registration, send taxonomy-v1
 * examples, and print the routing choice with probabilities.
 *
 * Prerequisite: runlaya must be running with a registered model.
 *
 * Run: node scripts/verify-model.ts
 * Typecheck: npm run typecheck
 *
 * Env: RUNLAYA_URL, RUNLAYA_TOKEN, RUNLAYA_MODEL (see src/lib/runlaya.ts).
 */
import "dotenv/config";
import { CHOICE_QUESTION } from "../src/lib/laya.ts";
import { listModels, predict, runlayaModel, type RunlayaAnswer } from "../src/lib/runlaya.ts";

const QUESTIONS = { topic: CHOICE_QUESTION };

const CASES: { label: string; text: string; expect: string }[] = [
  {
    label: "in-scope",
    text: "Bagaimana cara mendaftar kuliah di Polinema?",
    expect: "calon-mahasiswa",
  },
  {
    label: "in-scope",
    text: "Polinema punya program studi apa saja?",
    expect: "program-studi",
  },
  {
    label: "out-of-scope",
    text: "Resep rendang padang yang enak",
    expect: "luar-topik",
  },
];

function printChoice(answer: RunlayaAnswer | undefined): void {
  if (!answer) {
    console.log("  topic: (missing)");
    return;
  }

  console.log(
    `  topic=${answer.choice ?? "(missing)"}  conf=${(answer.confidence ?? 0).toFixed(3)}`,
  );
  const probabilities = Object.entries(answer.probabilities ?? {})
    .sort(([, a], [, b]) => b - a)
    .map(([label, value]) => `${label}=${value.toFixed(3)}`)
    .join("  ");
  if (probabilities) console.log(`  probabilities: ${probabilities}`);
}

async function main(): Promise<void> {
  const model = runlayaModel();
  console.log(`Model: ${model}`);

  const models = await listModels();
  const info = models.find((m) => m.id === model);
  if (!info) {
    throw new Error(
      `Model "${model}" is not registered with runlaya. Registered models: ${models.map((m) => m.id).join(", ") || "(none)"}`,
    );
  }
  console.log(`Model state: ready=${info.ready} loaded=${info.loaded}`);
  if (!info.ready) {
    throw new Error(`Model is not ready. Missing files: ${info.missingFiles.join(", ")}`);
  }

  for (const testCase of CASES) {
    const t1 = performance.now();
    const out = await predict(testCase.text, QUESTIONS, model);
    const ms = Math.round(performance.now() - t1);
    console.log(`\n[${testCase.label}] "${testCase.text}"`);
    console.log(`  Expected: ${testCase.expect}`);
    printChoice(out.answers["topic"]);
    const usage = out.usage;
    const truncation = usage.truncated ? "TRUNCATED" : "complete";
    console.log(
      `  latency ${ms} ms | state_tokens ${usage.state_tokens ?? "?"} | ${truncation}`,
    );
  }

  console.log("\nVerification complete. Review the output above for pass criteria.");
}

main().catch((err: unknown) => {
  console.error("ERROR:", err);
  process.exit(1);
});
