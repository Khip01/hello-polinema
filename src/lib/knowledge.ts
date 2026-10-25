import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { TOPIC_LABELS, type TopicLabel } from "./cards.ts";

const KNOWLEDGE_DIR =
  process.env["KNOWLEDGE_DIR"] ?? fileURLToPath(new URL("../../knowledge/", import.meta.url));

export interface KnowledgeItem {
  id: string;
  title: string;
  topic: string;
  /**
   * Inti isi knowledge dalam 1-2 kalimat. Opsional, tapi sangat direkomendasikan:
   * dipakai sebagai pijakan generator follow-up agar tidak mengusulkan pertanyaan
   * yang tidak ada jawabannya. Tanpa summary, grounding memakai judul saja.
   */
  summary?: string;
  tags: string[];
  content: string;
  source: string;
}

let cache: KnowledgeItem[] | null = null;

function loadAllKnowledge(): KnowledgeItem[] {
  if (cache) return cache;

  const items: KnowledgeItem[] = [];
  const topics = readdirSync(KNOWLEDGE_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  for (const topic of topics) {
    const topicDir = join(KNOWLEDGE_DIR, topic);
    const files = readdirSync(topicDir).filter((f) => f.endsWith(".json"));

    for (const file of files) {
      const raw = readFileSync(join(topicDir, file), "utf-8");
      const item = JSON.parse(raw) as KnowledgeItem;
      if (typeof item.summary !== "string" || item.summary.trim() === "") {
        console.warn(
          `[knowledge] ${topic}/${file} belum punya "summary". ` +
            "Generator follow-up memakai judul saja, kualitas saran bisa menurun.",
        );
      }
      items.push(item);
    }
  }

  cache = items;
  return items;
}

export function getKnowledgeByTopic(topic: TopicLabel): KnowledgeItem[] {
  const all = loadAllKnowledge();
  return all.filter((k) => k.topic === topic);
}

export function getKnowledgeByTopics(topics: TopicLabel[]): KnowledgeItem[] {
  const all = loadAllKnowledge();
  return all.filter((k) => (topics as readonly string[]).includes(k.topic));
}

export function getAllKnowledge(): KnowledgeItem[] {
  return loadAllKnowledge();
}

export function formatKnowledgeForPrompt(items: KnowledgeItem[]): string {
  return items
    .map((k) => `[${k.title}]\n${k.content}\nSumber: ${k.source}`)
    .join("\n\n---\n\n");
}

/**
 * Susun katalog knowledge (judul + summary) untuk grounding generator follow-up.
 * Dikelompokkan per topik agar batas cakupan tiap topik terlihat jelas.
 * Tanpa summary, hanya judul yang tampil untuk item tersebut.
 */
export function formatKnowledgeCatalog(items: KnowledgeItem[]): string {
  const groups = new Map<string, KnowledgeItem[]>();
  for (const item of items) {
    const list = groups.get(item.topic) ?? [];
    list.push(item);
    groups.set(item.topic, list);
  }

  const known = TOPIC_LABELS as readonly string[];
  const orderedTopics = [...known, ...[...groups.keys()].filter((t) => !known.includes(t))];

  const sections: string[] = [];
  for (const topic of orderedTopics) {
    const list = groups.get(topic);
    if (!list || list.length === 0) continue;
    const lines = list.map((k) => (k.summary ? `- ${k.title}: ${k.summary}` : `- ${k.title}`));
    sections.push(`[${topic}]\n${lines.join("\n")}`);
  }
  return sections.join("\n");
}
