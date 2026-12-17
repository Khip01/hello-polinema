/**
 * Broad-area routing for Hello Polinema.
 * Laya predictions are served by the runlaya API (see src/lib/runlaya.ts),
 * so the model and criteria can change without changing the chatbot runtime.
 */
import { TOPIC_LABELS, type TopicLabel } from "./cards.ts";
import { predict, type RunlayaQuestion } from "./runlaya.ts";

export const CHOICE_QUESTION: RunlayaQuestion = {
  type: "choice",
  instructions: "Area informasi utama dalam konteks Polinema. Pilih satu.",
  criteria: {
    "profil-institusi":
      "Identitas, sejarah, visi misi, akreditasi, lokasi Polinema.",
    "program-studi": "Jurusan, program studi, jenjang, PSDKU.",
    "calon-mahasiswa":
      "Pendaftaran, jalur masuk, beasiswa, cara mendaftar.",
    akademik:
      "Kalender akademik, MBKM, jadwal kuliah, urusan mahasiswa.",
    "layanan-kampus":
      "BAK, BAUK, PUSKOM, kontak unit, layanan administrasi.",
    "kehidupan-kampus":
      "Fasilitas, UKM, olahraga, kesehatan, kehidupan kampus.",
    "informasi-institusi":
      "Penelitian, pengabdian, publikasi, kerja sama, dokumen resmi.",
    "luar-topik": "Bukan tentang Polinema.",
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
