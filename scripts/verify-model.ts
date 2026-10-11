/**
 * Verifikasi Fase 1: muat ONNX hasil ekspor, kirim kalimat uji,
 * cetak lima noul dengan skornya, ukur RAM dan latensi.
 *
 * Jalankan: node scripts/verify-model.ts
 * Typecheck: npm run typecheck
 *
 * Bobot model dibaca dari <repo>/model/ (gitignored, isinya disalin manual).
 * Bisa ditimpa lewat environment: MODEL_DIR=/path/other node scripts/verify-model.ts
 */
import { fileURLToPath } from "node:url";
import { Agent } from "laya-ts";

const MODEL_DIR =
  process.env["MODEL_DIR"] ??
  fileURLToPath(new URL("../model/", import.meta.url));

const QUESTIONS: Record<string, Question> = {
  profil: noul(
    "Apakah pesan pengguna menanyakan profil Polinema?",
    "identitas, sejarah, akreditasi, lokasi kampus",
    "hal lain",
  ),
  jurusan: noul(
    "Apakah pesan pengguna menanyakan jurusan atau prodi di Polinema?",
    "daftar jurusan, bidang studi, prodi",
    "hal lain",
  ),
  pendaftaran: noul(
    "Apakah pesan pengguna menanyakan cara mendaftar kuliah di Polinema?",
    "pmb, jadwal, syarat, biaya pendaftaran",
    "hal lain",
  ),
  kontak: noul(
    "Apakah pesan pengguna menanyakan cara menghubungi Polinema?",
    "nomor telepon, email, instagram, alamat hubungi",
    "hal lain",
  ),
  penyisipan: noul(
    "Apakah pesan pengguna BUKAN pertanyaan tentang Polinema?",
    "obrolan lain, resep, cuaca, kode program",
    "pertanyaan tentang Polinema",
  ),
};

type Question = {
  type: "noul";
  instructions: string;
  criteria: { true: string; false: string };
};

function noul(instructions: string, yes: string, no: string): Question {
  return { type: "noul", instructions, criteria: { true: yes, false: no } };
}

const CASES: { label: string; text: string; expect: string }[] = [
  {
    label: "positif",
    text: "Bagaimana cara mendaftar kuliah di Polinema?",
    expect: "pendaftaran tinggi, topik lain rendah",
  },
  {
    label: "positif",
    text: "Polinema punya jurusan apa saja?",
    expect: "jurusan tinggi, topik lain rendah",
  },
  {
    label: "negatif",
    text: "Resep rendang padang yang enak",
    expect: "semua topik kampus rendah, penyisipan tinggi",
  },
];

async function main(): Promise<void> {
  console.log(`Model: ${MODEL_DIR}`);
  const t0 = performance.now();
  const agent = await Agent.load(MODEL_DIR);
  const loadMs = Math.round(performance.now() - t0);
  const mem = process.memoryUsage();
  console.log(
    `Load: ${loadMs} ms | RSS ${(mem.rss / 1024 / 1024).toFixed(0)} MB | ` +
      `heap ${(mem.heapUsed / 1024 / 1024).toFixed(0)} MB`,
  );

  for (const c of CASES) {
    const t1 = performance.now();
    const out = await agent.predict(c.text, QUESTIONS);
    const ms = Math.round(performance.now() - t1);
    console.log(`\n[${c.label}] "${c.text}"`);
    console.log(`  Harapan: ${c.expect}`);
    for (const [qid, ans] of Object.entries(out.answers)) {
      if (ans.type !== "noul") continue;
      console.log(
        `  ${qid.padEnd(12)} noul=${ans.noul.toFixed(3)}  conf=${ans.confidence.toFixed(3)}`,
      );
    }
    const u = out.usage;
    const trunc = u.truncated ? "TRUNCATED" : "utuh";
    console.log(
      `  latensi ${ms} ms | state_tokens ${u.state_tokens ?? "?"} | ${trunc}`,
    );
  }

  console.log("\nFase 1 verifikasi selesai. Kriteria lulus Fase 1 ada di output di atas.");
}

main().catch((err: unknown) => {
  console.error("GAGAL:", err);
  process.exit(1);
});
