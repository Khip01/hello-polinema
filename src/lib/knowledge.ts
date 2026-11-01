import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { TOPIC_LABELS, type TopicLabel } from "./cards.ts";

const KNOWLEDGE_DIR =
  process.env["KNOWLEDGE_DIR"] ?? fileURLToPath(new URL("../../knowledge/", import.meta.url));

export interface KnowledgeItem {
  id: string;
  title: string;
  /** Detailed website/content topic, not necessarily a routing label. */
  topic: string;
  /**
   * Broad choice-routing areas that can use this knowledge item. An item may
   * belong to more than one area so cross-topic questions remain answerable.
   */
  routingTopics: TopicLabel[];
  /** Optional metadata for semi-static or dynamic source review. */
  retrievedAt?: string;
  lastReviewed?: string;
  reviewInterval?: string;
  freshness?: "static" | "semi-static" | "date-scoped" | "dynamic" | "external";
  currentInfoWarning?: boolean;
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
      if (!Array.isArray(item.routingTopics) || item.routingTopics.length === 0) {
        throw new Error(
          `[knowledge] ${topic}/${file} harus memiliki routingTopics yang tidak kosong.`,
        );
      }
      if (item.routingTopics.some((route) => !(TOPIC_LABELS as readonly string[]).includes(route))) {
        throw new Error(`[knowledge] ${topic}/${file} memiliki routingTopics tidak dikenal.`);
      }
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

export function getKnowledgeByRoutingTopic(topic: TopicLabel): KnowledgeItem[] {
  const all = loadAllKnowledge();
  return all.filter((k) => k.routingTopics.includes(topic));
}

export function getKnowledgeByRoutingTopics(topics: TopicLabel[]): KnowledgeItem[] {
  const all = loadAllKnowledge();
  return all.filter((k) => k.routingTopics.some((route) => topics.includes(route)));
}

/** @deprecated Use getKnowledgeByRoutingTopic for one area or getKnowledgeByRoutingTopics for several. */
export const getKnowledgeByTopics = getKnowledgeByRoutingTopics;

export function getAllKnowledge(): KnowledgeItem[] {
  return loadAllKnowledge();
}

export function formatKnowledgeForPrompt(items: KnowledgeItem[]): string {
  return items
    .map((k) => {
      const freshness = k.currentInfoWarning
        ? `\nCatatan: informasi dapat berubah; periksa sumber resmi (ditinjau ${k.lastReviewed ?? "tanggal tidak tersedia"}).`
        : "";
      return `[${k.topic}] ${k.title}\n${k.content}${freshness}\nSumber: ${k.source}`;
    })
    .join("\n\n---\n\n");
}

/**
 * Susun katalog knowledge (judul + summary) untuk grounding generator follow-up.
 * Dikelompokkan per area routing agar batas cakupan tiap area terlihat jelas.
 * Tanpa summary, hanya judul yang tampil untuk item tersebut.
 */
export function formatKnowledgeCatalog(items: KnowledgeItem[]): string {
  const groups = new Map<string, KnowledgeItem[]>();
  for (const item of items) {
    for (const route of item.routingTopics) {
      const list = groups.get(route) ?? [];
      list.push(item);
      groups.set(route, list);
    }
  }

  const known = TOPIC_LABELS as readonly string[];
  const orderedTopics = [...known, ...[...groups.keys()].filter((t) => !known.includes(t))];

  const sections: string[] = [];
  for (const route of orderedTopics) {
    const list = groups.get(route);
    if (!list || list.length === 0) continue;
    const lines = list.map((k) => {
      const warning = k.currentInfoWarning ? " [perlu cek sumber resmi]" : "";
      return k.summary
        ? `- [${k.topic}] ${k.title}: ${k.summary}${warning}`
        : `- [${k.topic}] ${k.title}${warning}`;
    });
    sections.push(`[${route}]\n${lines.join("\n")}`);
  }
  return sections.join("\n");
}
