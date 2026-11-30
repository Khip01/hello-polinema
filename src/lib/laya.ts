/**
 * Broad-area routing for Hello Polinema.
 * Laya predictions are served by the runlaya API (see src/lib/runlaya.ts),
 * so the model and criteria can change without changing the chatbot runtime.
 */
import { TOPIC_LABELS, type TopicLabel } from "./cards.ts";
import { predict, type RunlayaQuestion } from "./runlaya.ts";

export const CHOICE_QUESTION: RunlayaQuestion = {
  type: "choice",
  instructions:
    "Pesan pengguna termasuk area informasi utama yang mana dalam konteks Politeknik Negeri Malang (Polinema)? Pilih satu area utama, meskipun pertanyaan menyebut beberapa hal.",
  criteria: {
    "profil-institusi":
      "Pertanyaan tentang identitas, sejarah, visi, misi, organisasi, senat, akreditasi, lokasi, atau gambaran umum Polinema.",
    "program-studi":
      "Pertanyaan tentang jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, atau PSDKU Polinema.",
    "calon-mahasiswa":
      "Pertanyaan dari calon mahasiswa tentang pendaftaran, jalur masuk, SPMB, beasiswa, kelas internasional, double degree, atau cara mendaftar.",
    akademik:
      "Pertanyaan tentang kalender akademik, pedoman akademik, MBKM, jadwal kuliah, program pendidikan, atau urusan akademik mahasiswa.",
    "layanan-kampus":
      "Pertanyaan tentang BAK, BAUK, PUSKOM, kontak unit, sistem eksternal, layanan administrasi, bantuan teknis, atau tujuan layanan resmi.",
    "kehidupan-kampus":
      "Pertanyaan tentang fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, atau kehidupan mahasiswa di kampus.",
    "informasi-institusi":
      "Pertanyaan tentang penelitian, pengabdian masyarakat, publikasi, kerja sama, akuntabilitas, dokumen resmi, atau informasi kelembagaan lain.",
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
  const isKnownTopic = (TOPIC_LABELS as readonly string[]).includes(predicted);
  const confidence = answer.confidence ?? 0;

  return {
    topic: isOffTopic || !isKnownTopic ? null : (predicted as TopicLabel),
    isOffTopic: isOffTopic || !isKnownTopic,
    probabilities,
    confidence,
  };
}
