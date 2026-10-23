import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import type { TopicLabel } from "./cards.ts";

const KNOWLEDGE_DIR =
  process.env["KNOWLEDGE_DIR"] ?? fileURLToPath(new URL("../../knowledge/", import.meta.url));

export interface KnowledgeItem {
  id: string;
  title: string;
  topic: string;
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
