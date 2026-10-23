import { Agent } from "laya-ts";
import { fileURLToPath } from "node:url";
import type { TopicLabel } from "./cards.ts";

function getModelDir(): string {
  return process.env["MODEL_DIR"] ?? fileURLToPath(new URL("../../model/", import.meta.url));
}

const CHOICE_QUESTION = {
  type: "choice" as const,
  instructions:
    "Pesan pengguna termasuk kategori topik yang mana dalam konteks informasi Politeknik Negeri Malang (Polinema)?",
  criteria: {
    profil:
      "Pertanyaan tentang profil atau informasi umum Polinema: sejarah, identitas, akreditasi, lokasi kampus.",
    jurusan:
      "Pertanyaan tentang jurusan atau program studi di Polinema: daftar prodi, bidang belajar, fakultas.",
    pendaftaran:
      "Pertanyaan tentang pendaftaran atau cara masuk kuliah di Polinema: syarat, jalur masuk, biaya daftar, mahasiswa baru.",
    kontak:
      "Pertanyaan tentang cara menghubungi Polinema: nomor telepon, email, media sosial, alamat kantor.",
    "luar-topik":
      "Bukan pertanyaan tentang Polinema: resep, cuaca, laptop, kode, film, atau topik umum lain.",
  },
};

export interface RoutingResult {
  topic: TopicLabel | null;
  isOffTopic: boolean;
  probabilities: Record<string, number>;
  confidence: number;
}

let agent: Agent | null = null;

export async function getAgent(): Promise<Agent> {
  if (!agent) {
    agent = await Agent.load(getModelDir());
  }
  return agent;
}

export async function routeMessage(message: string): Promise<RoutingResult> {
  const a = await getAgent();
  const result = await a.predict(message, { topic: CHOICE_QUESTION });
  const answer = result.answers["topic"];
  if (!answer || answer.type !== "choice") {
    return { topic: null, isOffTopic: true, probabilities: {}, confidence: 0 };
  }

  const probabilities = answer.probabilities as Record<string, number>;
  const predicted = answer.choice as string;
  const isOffTopic = predicted === "luar-topik";
  const confidence = answer.confidence ?? 0;

  return {
    topic: isOffTopic ? null : (predicted as TopicLabel),
    isOffTopic,
    probabilities,
    confidence,
  };
}
