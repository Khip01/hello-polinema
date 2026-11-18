/**
 * Audit kesiapan beku knowledge (advisory, exit 1 bila kriteria wajib gagal).
 *
 * Kriteria wajib:
 *   K1 field wajib lengkap (id, title, topic, routingTopics, summary, content,
 *      source, retrievedAt, lastReviewed).
 *   K2 `source` harus menunjuk halaman yang benar-benar tersimpan di snapshot
 *      bertanggal. Tanpa ini klaim knowledge tidak bisa diaudit ulang.
 *   K3 id unik.
 *   K4 item `date-scoped` atau `dynamic` wajib `currentInfoWarning: true`.
 *
 * Kriteria saran (peringatan, tidak menggagalkan):
 *   S1 `content` minimal 300 karakter, karena item pendek biasanya hanya
 *      menyebut kategori, bukan subjek.
 *   S2 `summary` menyatakan batas cakupan dengan kalimat "Tidak memuat".
 *
 * Jalankan: npm run audit:knowledge:freeze
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const KNOWLEDGE_DIR = join(ROOT, "knowledge");
const SNAPSHOT_DIR = join(ROOT, "exploration/polinema-site/snapshots/2026-11-01");
const PAGE_FILES = ["wordpress-pages-1.json", "wordpress-selected-pages.json"];

const REQUIRED = [
  "id",
  "title",
  "topic",
  "routingTopics",
  "summary",
  "content",
  "source",
  "retrievedAt",
  "lastReviewed",
] as const;

const MIN_CONTENT = 300;

type KnowledgeItem = Record<string, unknown> & {
  id: string;
  routingTopics: string[];
  summary: string;
  content: string;
  source: string;
  freshness?: string;
  currentInfoWarning?: boolean;
};

function snapshotUrls(): Set<string> {
  const urls = new Set<string>();
  for (const file of PAGE_FILES) {
    const path = join(SNAPSHOT_DIR, file);
    if (!existsSync(path)) continue;
    const parsed = JSON.parse(readFileSync(path, "utf8")) as unknown;
    const list = Array.isArray(parsed)
      ? parsed
      : ((parsed as { items?: unknown[] }).items ?? []);
    for (const entry of list as Array<{ link?: string }>) {
      if (typeof entry.link === "string") urls.add(entry.link.replace(/\/+$/, ""));
    }
  }
  return urls;
}

function loadItems(): Array<{ file: string; item: KnowledgeItem }> {
  const out: Array<{ file: string; item: KnowledgeItem }> = [];
  for (const topic of readdirSync(KNOWLEDGE_DIR, { withFileTypes: true })) {
    if (!topic.isDirectory()) continue;
    const dir = join(KNOWLEDGE_DIR, topic.name);
    for (const file of readdirSync(dir)) {
      if (!file.endsWith(".json")) continue;
      const item = JSON.parse(readFileSync(join(dir, file), "utf8")) as KnowledgeItem;
      out.push({ file: `${topic.name}/${file}`, item });
    }
  }
  return out.sort((a, b) => a.file.localeCompare(b.file));
}

const urls = snapshotUrls();
const items = loadItems();

const k1: string[] = [];
const k2: string[] = [];
const k4: string[] = [];
const s1: string[] = [];
const s2: string[] = [];

const seen = new Map<string, string>();
for (const { file, item } of items) {
  const missing = REQUIRED.filter((key) => {
    const value = item[key];
    if (Array.isArray(value)) return value.length === 0;
    return typeof value !== "string" || value.trim() === "";
  });
  if (missing.length > 0) k1.push(`${file}: ${missing.join(", ")}`);

  const source = String(item.source ?? "").replace(/\/+$/, "");
  if (source === "" || (!urls.has(source) && !source.endsWith(".pdf"))) {
    k2.push(`${file}: ${source}`);
  }

  if (
    (item.freshness === "date-scoped" || item.freshness === "dynamic") &&
    item.currentInfoWarning !== true
  ) {
    k4.push(file);
  }

  if (String(item.content ?? "").length < MIN_CONTENT) {
    s1.push(`${file} (${String(item.content ?? "").length})`);
  }
  if (!/tidak (memuat|mencakup|menyebut)/i.test(String(item.summary ?? ""))) {
    s2.push(file);
  }

  const previous = seen.get(item.id);
  if (previous) k1.push(`${file}: id duplikat dengan ${previous}`);
  else seen.set(item.id, file);
}

const groups: Array<{ code: string; label: string; items: string[]; hard: boolean }> = [
  { code: "K1", label: "Field wajib dan id unik", items: k1, hard: true },
  { code: "K2", label: "Sumber ada di snapshot", items: k2, hard: true },
  { code: "K3", label: "Item date-scoped wajib currentInfoWarning", items: k4, hard: true },
  { code: "S1", label: `Content minimal ${MIN_CONTENT} karakter`, items: s1, hard: false },
  { code: "S2", label: "Summary menyatakan batas cakupan", items: s2, hard: false },
];

console.log(`audit knowledge freeze: ${items.length} item, ${urls.size} halaman snapshot`);
console.log("");

let hardFail = 0;
for (const group of groups) {
  const status = group.items.length === 0 ? "PASS" : group.hard ? "FAIL" : "WARN";
  console.log(`${status}  ${group.code}  ${group.label}  (${group.items.length})`);
  for (const line of group.items.slice(0, 40)) console.log(`        ${line}`);
  if (group.items.length > 40) console.log(`        ... dan ${group.items.length - 40} lainnya`);
  if (group.hard && group.items.length > 0) hardFail += 1;
}

console.log("");
if (hardFail > 0) {
  console.log(`Belum siap beku: ${hardFail} kriteria wajib gagal.`);
  process.exitCode = 1;
} else {
  console.log("Kriteria wajib lulus. Sisa peringatan ditinjau manusia sebelum beku.");
}
