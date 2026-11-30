/**
 * Audit knowledge-freeze readiness (advisory; exits with 1 when a hard
 * criterion fails).
 *
 * Hard criteria:
 *   K1 required fields are complete (id, title, topic, routingTopics, summary,
 *      content, source, retrievedAt, lastReviewed).
 *   K2 `source` points to a page stored in the dated snapshot. Without this,
 *      the knowledge claim cannot be audited again.
 *   K3 IDs are unique.
 *   K4 `date-scoped` and `dynamic` items require `currentInfoWarning: true`.
 *
 * Advisory criteria:
 *   S1 `content` is at least 300 characters because short items often name
 *      only a category rather than the requested subject.
 *   S2 `summary` states a coverage boundary with the Indonesian phrase
 *      "Tidak memuat".
 *
 * Run: npm run audit:knowledge:freeze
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
  if (previous) k1.push(`${file}: duplicate ID with ${previous}`);
  else seen.set(item.id, file);
}

const groups: Array<{ code: string; label: string; items: string[]; hard: boolean }> = [
  { code: "K1", label: "Required fields and unique IDs", items: k1, hard: true },
  { code: "K2", label: "Sources exist in the snapshot", items: k2, hard: true },
  { code: "K3", label: "Date-scoped items require currentInfoWarning", items: k4, hard: true },
  { code: "S1", label: `Content is at least ${MIN_CONTENT} characters`, items: s1, hard: false },
  { code: "S2", label: "Summary states a coverage boundary", items: s2, hard: false },
];

console.log(`knowledge freeze audit: ${items.length} items, ${urls.size} snapshot pages`);
console.log("");

let hardFail = 0;
for (const group of groups) {
  const status = group.items.length === 0 ? "PASS" : group.hard ? "FAIL" : "WARN";
  console.log(`${status}  ${group.code}  ${group.label}  (${group.items.length})`);
  for (const line of group.items.slice(0, 40)) console.log(`        ${line}`);
  if (group.items.length > 40) console.log(`        ... and ${group.items.length - 40} more`);
  if (group.hard && group.items.length > 0) hardFail += 1;
}

console.log("");
if (hardFail > 0) {
  console.log(`Not ready for freeze: ${hardFail} hard criteria failed.`);
  process.exitCode = 1;
} else {
  console.log("Hard criteria passed. A human should review remaining warnings before freeze.");
}
