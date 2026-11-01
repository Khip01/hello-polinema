/**
 * Client untuk inference API runlaya (lihat repo runlaya).
 * hello-polinema tidak lagi menjalankan Laya sendiri; routing area broad
 * dilakukan lewat POST /v1/predict, sehingga model bisa diganti tanpa
 * mengubah kode chatbot.
 *
 * Env:
 *   RUNLAYA_URL    base URL runlaya (default http://localhost:3000)
 *   RUNLAYA_TOKEN  Bearer token, sama dengan API_TOKEN di runlaya
 *   RUNLAYA_MODEL  model_id yang dipakai (default laya-base)
 */

import { logUpstream, logError } from "./tui-log.ts";

export interface RunlayaQuestion {
  type: "choice" | "score" | "noul";
  instructions?: string;
  criteria?: unknown;
}

export interface RunlayaAnswer {
  type: string;
  choice?: string;
  noul?: number;
  score?: number;
  probabilities?: Record<string, number>;
  confidence?: number;
  answer_confidence?: number;
  legend?: Record<string, string>;
}

export interface RunlayaUsage {
  input_tokens: number;
  output_tokens: number;
  state_tokens?: number;
  truncated?: boolean;
}

export interface RunlayaPredictResponse {
  model: string;
  answers: Record<string, RunlayaAnswer>;
  usage: RunlayaUsage;
}

export interface RunlayaPredictBatchResponse {
  model: string;
  results: RunlayaPredictResponse[];
}

function baseUrl(): string {
  return (process.env["RUNLAYA_URL"] ?? "http://localhost:3000").replace(/\/+$/, "");
}

function apiToken(): string {
  return process.env["RUNLAYA_TOKEN"] ?? "";
}

export function runlayaModel(): string {
  return process.env["RUNLAYA_MODEL"] ?? "laya-base";
}

async function post<T>(path: string, body: unknown, timeoutMs = 120_000): Promise<T> {
  let res: Response;
  const t0 = Date.now();
  try {
    res = await fetch(`${baseUrl()}${path}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiToken()}`,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    logError(`RUNLAYA ${path}`, err);
    throw new Error(
      `Layanan runlaya tidak terjangkau di ${baseUrl()}. ` +
        `Pastikan runlaya sudah berjalan (./run). ` +
        `Detail: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  const text = await res.text();
  if (!res.ok) {
    logError(`RUNLAYA ${path}`, `status ${res.status}: ${text}`);
    throw new Error(`runlaya ${path} mengembalikan ${res.status}: ${text}`);
  }
  const parsed = JSON.parse(text) as T;
  logUpstream(`RUNLAYA ${path}`, `model ${String((body as Record<string, unknown>)["model"] ?? "?")}`, Date.now() - t0, parsed);
  return parsed;
}

/** Prediksi satu teks dengan konfigurasi pertanyaan apa pun. */
export async function predict(
  text: string,
  questions: Record<string, RunlayaQuestion>,
  model: string = runlayaModel(),
): Promise<RunlayaPredictResponse> {
  return post<RunlayaPredictResponse>("/v1/predict", { model, text, questions });
}

/** Prediksi banyak teks sekaligus. Urutan hasil sama dengan urutan teks. */
export async function predictBatch(
  texts: string[],
  questions: Record<string, RunlayaQuestion>,
  model: string = runlayaModel(),
): Promise<RunlayaPredictResponse[]> {
  const out = await post<RunlayaPredictBatchResponse>(
    "/v1/predict/batch",
    {
      model,
      texts,
      questions,
    },
    600_000,
  );
  return out.results;
}

export interface RunlayaModelInfo {
  id: string;
  name: string;
  description: string;
  ready: boolean;
  loaded: boolean;
  missingFiles: string[];
}

/** Daftar model terpasang di runlaya. */
export async function listModels(): Promise<RunlayaModelInfo[]> {
  let res: Response;
  try {
    res = await fetch(`${baseUrl()}/v1/models`, {
      headers: { authorization: `Bearer ${apiToken()}` },
      signal: AbortSignal.timeout(30_000),
    });
  } catch (err) {
    throw new Error(
      `Layanan runlaya tidak terjangkau di ${baseUrl()}. ` +
        `Detail: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
  const text = await res.text();
  if (!res.ok) throw new Error(`runlaya /v1/models mengembalikan ${res.status}: ${text}`);
  return (JSON.parse(text) as { models: RunlayaModelInfo[] }).models;
}
