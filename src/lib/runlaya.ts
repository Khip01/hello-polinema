/**
 * Client for the runlaya inference API (see the runlaya repository).
 * hello-polinema does not run Laya directly. Broad-area routing is handled
 * through POST /v1/predict, so the model can change without changing the
 * chatbot runtime.
 *
 * Env:
 *   RUNLAYA_URL    runlaya base URL (default http://localhost:3000)
 *   RUNLAYA_TOKEN  Bearer token matching API_TOKEN in runlaya
 *   RUNLAYA_MODEL  model ID to use (default laya-base)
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
      `The runlaya service is unreachable at ${baseUrl()}. ` +
        `Ensure that runlaya is running (./run). ` +
        `Details: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  const text = await res.text();
  if (!res.ok) {
    logError(`RUNLAYA ${path}`, `status ${res.status}: ${text}`);
    throw new Error(`runlaya ${path} returned ${res.status}: ${text}`);
  }
  const parsed = JSON.parse(text) as T;
  logUpstream(`RUNLAYA ${path}`, `model ${String((body as Record<string, unknown>)["model"] ?? "?")}`, Date.now() - t0, parsed);
  return parsed;
}

/** Predict one text with an arbitrary question configuration. */
export async function predict(
  text: string,
  questions: Record<string, RunlayaQuestion>,
  model: string = runlayaModel(),
): Promise<RunlayaPredictResponse> {
  return post<RunlayaPredictResponse>("/v1/predict", { model, text, questions });
}

/** Predict multiple texts. Results preserve the input order. */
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

/** List models registered with runlaya. */
export async function listModels(): Promise<RunlayaModelInfo[]> {
  let res: Response;
  try {
    res = await fetch(`${baseUrl()}/v1/models`, {
      headers: { authorization: `Bearer ${apiToken()}` },
      signal: AbortSignal.timeout(30_000),
    });
  } catch (err) {
    throw new Error(
      `The runlaya service is unreachable at ${baseUrl()}. ` +
        `Details: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
  const text = await res.text();
  if (!res.ok) throw new Error(`runlaya /v1/models returned ${res.status}: ${text}`);
  return (JSON.parse(text) as { models: RunlayaModelInfo[] }).models;
}
