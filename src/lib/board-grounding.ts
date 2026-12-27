/**
 * Map a training item to the knowledge items that can answer it.
 *
 * The rule in AGENTS.md is that a training label must correspond to knowledge
 * that can answer the question, and that the coverage test uses `content` and
 * `summary`, not `tags`. The recorded coverage notes in
 * `reviews/knowledge-coverage.json` are free text, so this module resolves the
 * knowledge ids they mention and reports whether the item label is grounded.
 */

import { readdir, readFile } from "node:fs/promises";
import { basename, dirname, join, relative } from "node:path";

export type KnowledgeItem = {
  id: string;
  title: string;
  /** Repository-relative path of the knowledge file, derived while loading. */
  path: string;
  /** Detailed knowledge topic, separate from routingTopics. */
  topic: string;
  routingTopics: string[];
  summary?: string;
  content?: string;
  tags?: string[];
  /** Absolute path of the source file, added while loading. */
  file?: string;
};

export type GroundingStatus =
  | "grounded"
  | "label_not_in_routing"
  | "no_knowledge_match"
  | "by_design";

export type Grounding = {
  item_id: string;
  label: string;
  group: string;
  knowledge_ids: string[];
  knowledge_paths: string[];
  routing_topics: string[];
  status: GroundingStatus;
  detail: string;
};

const BY_DESIGN_NOTE = /luar topik|tidak perlu knowledge/i;

/** Load every knowledge item under knowledge/, keyed by its declared id. */
export async function loadKnowledge(root: string): Promise<Map<string, KnowledgeItem>> {
  const knowledge = new Map<string, KnowledgeItem>();
  const directories = (await readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(root, entry.name));

  for (const directory of directories) {
    const files = (await readdir(directory, { withFileTypes: true }))
      .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
      .map((entry) => join(directory, entry.name));
    for (const file of files) {
      const item = JSON.parse(await readFile(file, "utf8")) as Omit<KnowledgeItem, "path" | "file">;
      knowledge.set(item.id, {
        ...item,
        file,
        path: `knowledge/${relative(root, file).replaceAll("\\", "/")}`,
      });
    }
  }
  return knowledge;
}

/**
 * Find the knowledge ids a coverage note refers to.
 *
 * Ids are matched longest first so that `program-studi-sarjana-terapan` wins
 * over `program-studi`. A note may also name a file such as `fasilitas.json`,
 * which is resolved through the file name of the knowledge item.
 */
export function resolveKnowledgeIds(note: string, knowledge: Map<string, KnowledgeItem>): string[] {
  const byId = [...knowledge.keys()].sort((left, right) => right.length - left.length);
  const matched = new Set<string>();
  for (const id of byId) {
    if (note.includes(id)) matched.add(id);
  }

  const fileNames = [...note.matchAll(/([\w-]+)\.json/g)].map((match) => match[1] ?? "");
  for (const fileName of fileNames) {
    for (const item of knowledge.values()) {
      if (!item.file) continue;
      if (basename(item.file, ".json") === fileName) matched.add(item.id);
    }
  }
  return [...matched];
}

/** Decide whether the item label is grounded in the knowledge that answers it. */
export function checkGrounding(
  item: { id: string; label: string; group: string },
  note: string,
  coverageStatus: string | undefined,
  knowledge: Map<string, KnowledgeItem>,
): Grounding {
  const ids = resolveKnowledgeIds(note, knowledge);

  if (item.group === "out-of-scope" || BY_DESIGN_NOTE.test(note)) {
    return {
      item_id: item.id,
      label: item.label,
      group: item.group,
      knowledge_ids: ids,
      knowledge_paths: [],
      routing_topics: [],
      status: "by_design",
      detail: "Di luar topik, memang tanpa knowledge.",
    };
  }

  if (ids.length === 0) {
    return {
      item_id: item.id,
      label: item.label,
      group: item.group,
      knowledge_ids: [],
      knowledge_paths: [],
      routing_topics: [],
      status: "no_knowledge_match",
      detail: `Catatan coverage tidak menyebut id knowledge yang valid: "${note}"`,
    };
  }

  const knowledgePaths = ids.map((id) => knowledge.get(id)?.path ?? "");
  const routing = [...new Set(ids.flatMap((id) => knowledge.get(id)?.routingTopics ?? []))];
  if (routing.includes(item.label)) {
    return {
      item_id: item.id,
      label: item.label,
      group: item.group,
      knowledge_ids: ids,
      knowledge_paths: knowledgePaths,
      routing_topics: routing,
      status: "grounded",
      detail: `Knowledge ${ids.join(", ")} dipakai untuk label ${routing.join(", ")}. Label item ini termasuk di dalamnya.`,
    };
  }

  return {
    item_id: item.id,
    label: item.label,
    group: item.group,
    knowledge_ids: ids,
    knowledge_paths: knowledgePaths,
    routing_topics: routing,
    status: "label_not_in_routing",
    detail:
      `Knowledge ${ids.join(", ")} dipakai untuk label ${routing.join(", ") || "kosong"}. ` +
      `Label item ini ${item.label}, jadi beda. ` +
      "Ini boleh saja: orang yang bertanya soal program studi bisa jadi calon mahasiswa. " +
      "Kalau buktinya terasa kurang pas, cari knowledge yang memang untuk label item ini." +
      (coverageStatus === "covered"
        ? ` Label ${item.label} sendiri sudah punya knowledge di batch ini, jadi cakupannya bukan masalah.`
        : ""),
  };
}

/** Load the recorded coverage notes for a batch. */
export async function loadCoverage(path: string): Promise<Map<string, { note: string; status?: string }>> {
  const raw = JSON.parse(await readFile(path, "utf8")) as {
    items?: { item_id: string; note: string; status?: string }[];
  };
  const coverage = new Map<string, { note: string; status?: string }>();
  for (const item of raw.items ?? []) {
    coverage.set(item.item_id, item.status === undefined ? { note: item.note } : { note: item.note, status: item.status });
  }
  return coverage;
}

/** Path of the knowledge folder that belongs to a batch, resolved from the repo root. */
export function knowledgeRoot(repoRoot: string): string {
  return join(repoRoot, "knowledge");
}

/** Path of a batch folder inside the training pool. */
export function batchDir(repoRoot: string, batch: string): string {
  return join(repoRoot, "data", "training-v1", batch);
}

/** Path of the knowledge directory, used by the scripts for messages. */
export function knowledgeDirName(dir: string): string {
  return dirname(dir);
}
