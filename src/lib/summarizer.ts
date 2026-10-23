import { GoogleGenAI } from "@google/genai";
import type { TopicCard } from "../types.ts";

const MODEL = "gemini-3.5-flash-lite";

let client: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  if (!client) {
    const apiKey = process.env["GEMINI_API_KEY"] ?? "";
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY tidak ditemukan di environment.");
    }
    client = new GoogleGenAI({ apiKey });
  }
  return client;
}

/**
 * Ringkas kartu topik dengan Gemini.
 *
 * ATURAN PENTING:
 * - Teks mentah pengguna TIDAK PERNAH dikirim ke model.
 *   Yang dikirim hanya label topik, misalnya "pengguna menanyakan pendaftaran".
 * - Model tidak diminta melarang pengguna.
 *   Kalimat tolak ditulis kode dan ditempel setelah ringkasan.
 */
export async function summarizeCard(card: TopicCard): Promise<string> {
  const ai = getClient();

  const prompt = [
    "Kamu adalah asisten informasi Politeknik Negeri Malang (Polinema).",
    "Tugasmu hanya meringkas kartu informasi berikut menjadi 2-3 kalimat yang natural dan ramah.",
    "Jangan menambah informasi yang tidak ada di kartu.",
    "Jangan melarang atau menghakimi pengguna.",
    "",
    `Topik: ${card.title}`,
    "",
    `Kartu informasi:`,
    card.body,
  ].join("\n");

  const response = await ai.models.generateContent({
    model: MODEL,
    contents: prompt,
    config: {
      maxOutputTokens: 200,
      temperature: 0.3,
    },
  });

  const text = response.text?.trim();
  if (!text) {
    return card.body;
  }
  return text;
}
