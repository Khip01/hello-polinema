/**
 * Routing topik untuk chatbot Polinema.
 * Prediksi Laya dijalankan lewat API runlaya (lihat src/lib/runlaya.ts),
 * sehingga model dan criteria bisa diganti tanpa mengubah kode chatbot.
 */
import type { TopicLabel } from "./cards.ts";
import { predict, type RunlayaQuestion } from "./runlaya.ts";

const CHOICE_QUESTION: RunlayaQuestion = {
  type: "choice",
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

export async function routeMessage(message: string): Promise<RoutingResult> {
  const result = await predict(message, { topic: CHOICE_QUESTION });
  const answer = result.answers["topic"];
  if (!answer || answer.type !== "choice") {
    return { topic: null, isOffTopic: true, probabilities: {}, confidence: 0 };
  }

  const probabilities = (answer.probabilities ?? {}) as Record<string, number>;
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
