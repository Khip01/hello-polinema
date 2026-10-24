/**
 * Verifikasi model lewat API runlaya: cek model terdaftar, kirim kalimat uji,
 * cetak lima noul dengan skornya, ukur latensi.
 *
 * Prasyarat: runlaya berjalan (./run di repo runlaya) dengan model terdaftar.
 *
 * Jalankan: node scripts/verify-model.ts
 * Typecheck: npm run typecheck
 *
 * Env: RUNLAYA_URL, RUNLAYA_TOKEN, RUNLAYA_MODEL (lihat src/lib/runlaya.ts).
 */
import "dotenv/config";
import { listModels, predict, runlayaModel, type RunlayaQuestion } from "../src/lib/runlaya.ts";

const QUESTIONS: Record<string, RunlayaQuestion> = {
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

function noul(instructions: string, yes: string, no: string): RunlayaQuestion {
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
  const model = runlayaModel();
  console.log(`Model: ${model}`);

  const models = await listModels();
  const info = models.find((m) => m.id === model);
  if (!info) {
    throw new Error(
      `Model "${model}" tidak terdaftar di runlaya. Terdaftar: ${models.map((m) => m.id).join(", ") || "(tidak ada)"}`,
    );
  }
  console.log(`Status: ready=${info.ready} loaded=${info.loaded}`);
  if (!info.ready) {
    throw new Error(`Model belum siap. File hilang: ${info.missingFiles.join(", ")}`);
  }

  for (const c of CASES) {
    const t1 = performance.now();
    const out = await predict(c.text, QUESTIONS, model);
    const ms = Math.round(performance.now() - t1);
    console.log(`\n[${c.label}] "${c.text}"`);
    console.log(`  Harapan: ${c.expect}`);
    for (const [qid, ans] of Object.entries(out.answers)) {
      if (ans.type !== "noul") continue;
      console.log(
        `  ${qid.padEnd(12)} noul=${(ans.noul ?? 0).toFixed(3)}  conf=${(ans.confidence ?? 0).toFixed(3)}`,
      );
    }
    const u = out.usage;
    const trunc = u.truncated ? "TRUNCATED" : "utuh";
    console.log(
      `  latensi ${ms} ms | state_tokens ${u.state_tokens ?? "?"} | ${trunc}`,
    );
  }

  console.log("\nVerifikasi selesai. Kriteria lulus ada di output di atas.");
}

main().catch((err: unknown) => {
  console.error("GAGAL:", err);
  process.exit(1);
});
