/**
 * Knowledge search for the review board.
 *
 * The researcher needs to check whether an item's label is actually supported
 * by the knowledge corpus. This module answers that question with plain
 * keyword search over the 75 knowledge files, and it returns enough context
 * for the UI to highlight why a document matched.
 *
 * Nothing here writes anything. It is read-only over `knowledge/`.
 */

import { getAllKnowledge, type KnowledgeItem } from "./knowledge.ts";

/** Question words are useful evidence for highlighting and matching. */
const QUESTION_WORDS = new Set([
  "apa",
  "apakah",
  "adakah",
  "siapa",
  "mana",
  "dimana",
  "kapan",
  "berapa",
  "mengapa",
  "kenapa",
  "bagaimana",
]);

/** Indonesian function words that carry no search signal. */
const STOPWORDS = new Set([
  "ada",
  "adakah",
  "adalah",
  "agar",
  "akan",
  "aku",
  "anda",
  "apa",
  "apakah",
  "bagaimana",
  "bagi",
  "bahwa",
  "banyak",
  "bawah",
  "begitu",
  "belum",
  "berapa",
  "berbagai",
  "biar",
  "bisa",
  "boleh",
  "buat",
  "bukan",
  "cara",
  "dan",
  "dari",
  "dalam",
  "dapat",
  "dengan",
  "di",
  "dimana",
  "di",
  "ia",
  "ini",
  "ingin",
  "itu",
  "jadi",
  "jika",
  "juga",
  "kalau",
  "kamu",
  "kami",
  "kapan",
  "karena",
  "ke",
  "kek",
  "kemana",
  "kenapa",
  "kepada",
  "kita",
  "kok",
  "lagi",
  "lain",
  "lalu",
  "maka",
  "mana",
  "masih",
  "mau",
  "melalui",
  "mengapa",
  "mengenai",
  "mereka",
  "minta",
  "mohon",
  "nya",
  "oleh",
  "pada",
  "para",
  "punya",
  "saat",
  "saja",
  "sama",
  "saya",
  "sebagai",
  "sebelum",
  "sedang",
  "seperti",
  "sesuai",
  "setelah",
  "siapa",
  "sih",
  "suatu",
  "sudah",
  "supaya",
  "tahu",
  "tanya",
  "tapi",
  "telah",
  "tentang",
  "terhadap",
  "tidak",
  "toko",
  "untuk",
  "ya",
  "yaitu",
  "yang",
]);

/**
 * Split text into searchable tokens.
 * Keeps numbers and hyphenated terms; drops very short noise.
 */
export function tokenize(text: string, includeQuestionWords = false): string[] {
  const raw = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .map((token) => token.replace(/^-+|-+$/g, ""))
    .filter((token) => token.length >= 3);

  const seen = new Set<string>();
  const tokens: string[] = [];
  for (const token of raw) {
    if (STOPWORDS.has(token) && !(includeQuestionWords && QUESTION_WORDS.has(token))) continue;
    if (seen.has(token)) continue;
    seen.add(token);
    tokens.push(token);
  }
  return tokens;
}

/**
 * How many documents contain each word. Cached because the corpus is small
 * and the board asks for keywords once per item.
 */
let documentFrequencyCache: Map<string, number> | null = null;

function documentFrequency(): Map<string, number> {
  if (documentFrequencyCache) return documentFrequencyCache;

  const counts = new Map<string, number>();
  for (const item of getAllKnowledge()) {
    const haystack = [
      item.id,
      item.title,
      item.summary ?? "",
      item.content,
      item.tags.join(" "),
    ]
      .join(" ")
      .toLowerCase();

    const seen = new Set<string>();
    for (const token of tokenize(haystack)) {
      if (seen.has(token)) continue;
      seen.add(token);
      counts.set(token, (counts.get(token) ?? 0) + 1);
    }
  }

  documentFrequencyCache = counts;
  return counts;
}

/**
 * Tokens taken from the item question, most distinctive first.
 *
 * Rarity beats length: a word that appears in no document is the most
 * interesting thing to show the researcher, because it means the corpus
 * cannot answer the question at all.
 */
export function keywordsFromQuestion(text: string, limit = 6): string[] {
  const tokens = tokenize(text);
  const df = documentFrequency();
  return tokens
    .map((token, index) => ({ token, index, frequency: df.get(token) ?? 0 }))
    .sort((a, b) => a.frequency - b.frequency || b.token.length - a.token.length || a.index - b.index)
    .slice(0, limit)
    .map((entry) => entry.token);
}

/**
 * Every meaningful word of a question, for highlighting.
 *
 * Search keywords are deliberately narrow: they drop question words and keep
 * only the rarest tokens, otherwise a search for "siapa" matches almost every
 * document. Highlighting needs the opposite: the researcher wants to see
 * every part of the question inside the answer, question words included,
 * because those words mark what the answer has to supply.
 */
export function highlightKeywordsFromQuestion(text: string): string[] {
  const raw = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .map((token) => token.replace(/^-+|-+$/g, ""))
    .filter((token) => token.length >= 3);

  const seen = new Set<string>();
  const tokens: string[] = [];
  for (const token of raw) {
    if (seen.has(token)) continue;
    if (!QUESTION_WORDS.has(token) && STOPWORDS.has(token)) continue;
    seen.add(token);
    tokens.push(token);
  }
  return tokens
    .map((token, index) => ({ token, index }))
    .sort((a, b) => b.token.length - a.token.length || a.index - b.index)
    .map((entry) => entry.token);
}

export type KnowledgeMatchField = "title" | "summary" | "content" | "tags" | "id";

export type KnowledgeHit = {
  id: string;
  title: string;
  /** Repository-relative path of the knowledge file. */
  path: string;
  topic: string;
  routing_topics: string[];
  tags: string[];
  summary: string;
  freshness: string;
  current_info_warning: boolean;
  last_reviewed: string | null;
  source: string;
  score: number;
  matched_fields: KnowledgeMatchField[];
  snippet: string;
  /** Which query tokens appear in this document, for highlighting. */
  matched_tokens: string[];
};

export type KnowledgeSearchResult = {
  query: string;
  tokens: string[];
  /** True when the strict search found nothing and the query was relaxed. */
  relaxed: boolean;
  /** Tokens that appear in no document at all, so the UI can say so. */
  missing_tokens: string[];
  total: number;
  hits: KnowledgeHit[];
  /**
   * Documents the machine used to decide the item's label. Always returned
   * when the caller passes their ids, regardless of the query, because they
   * are the first thing the researcher needs to verify.
   */
  pinned: KnowledgeHit[];
  facets: {
    routing_topics: { value: string; count: number }[];
    topics: { value: string; count: number }[];
  };
};

function countToken(haystack: string, token: string): number {
  if (!token) return 0;
  let count = 0;
  let index = haystack.indexOf(token);
  while (index !== -1) {
    count += 1;
    index = haystack.indexOf(token, index + token.length);
  }
  return count;
}

function compact(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function freshNeeded(value: string | undefined): string {
  return value ?? "";
}

/**
 * Cut a readable window around the first hit.
 *
 * When the content itself contains no query token, the summary is used
 * instead, so the snippet always shows why the document matched.
 */
function makeSnippet(
  content: string,
  tokens: string[],
  summary = "",
  width = 132,
): string {
  const text = compact(content);
  const summaryText = compact(summary);

  const containsToken = (haystack: string): boolean =>
    tokens.some((token) => haystack.toLowerCase().includes(token));

  // Prefer content when it shows the match, otherwise fall back to summary.
  if (!containsToken(text) && containsToken(summaryText)) {
    return summaryText.length > width * 2
      ? `${summaryText.slice(0, width * 2)}...`
      : summaryText;
  }

  if (!text) {
    return summaryText.length > width * 2
      ? `${summaryText.slice(0, width * 2)}...`
      : summaryText;
  }

  let first = -1;
  for (const token of tokens) {
    const at = text.toLowerCase().indexOf(token);
    if (at !== -1 && (first === -1 || at < first)) first = at;
  }

  if (first === -1) {
    return text.length > width * 2 ? `${text.slice(0, width * 2)}...` : text;
  }

  let start = Math.max(0, first - width);
  let end = Math.min(text.length, first + width);

  // Move to word boundaries so the snippet does not start mid word.
  if (start > 0) {
    const space = text.indexOf(" ", start);
    if (space !== -1 && space < first) start = space + 1;
  }
  if (end < text.length) {
    const space = text.lastIndexOf(" ", end);
    if (space !== -1 && space > first) end = space;
  }

  const lead = start > 0 ? "... " : "";
  const tail = end < text.length ? " ..." : "";
  return `${lead}${text.slice(start, end)}${tail}`;
}

/**
 * Every query token that appears anywhere in one document.
 *
 * Ranking uses `scoreDocument`, which rejects a document when a strict search
 * needs every token and one is missing. That rejection throws the whole match
 * list away, so a document that does contain one of the tokens would be shown
 * as "no keyword matched" and nothing would be highlighted. This function
 * answers the narrower question the UI needs: which tokens are in this text.
 */
function tokensPresentIn(item: KnowledgeItem, tokens: string[]): string[] {
  if (tokens.length === 0) return [];
  const haystack = [
    item.id,
    item.title,
    item.summary ?? "",
    item.content,
    item.tags.join(" "),
  ]
    .join(" ")
    .toLowerCase();
  return tokens.filter((token) => haystack.includes(token.toLowerCase()));
}

/**
 * Strict search must be satisfied by the content words.
 *
 * Question words such as "siapa" or "berapa" are kept in the token list so
 * they can be highlighted in the answer, but they appear in nearly every
 * document. Requiring them would reject every document or relax the whole
 * search, which returns most of the corpus and hides the knowledge that
 * actually answers the question. A strict match therefore has to contain
 * every content word, and question words stay optional.
 */
function coversAllContentTokens(tokens: string[], matched: string[]): boolean {
  const contentTokens = tokens.filter((token) => !QUESTION_WORDS.has(token));
  if (contentTokens.length === 0) return matched.length > 0;
  return contentTokens.every((token) => matched.includes(token));
}

function scoreDocument(
  item: KnowledgeItem,
  tokens: string[],
  requireAll: boolean,
): { score: number; matched: string[]; fields: KnowledgeMatchField[] } | null {
  const id = item.id.toLowerCase();
  const title = item.title.toLowerCase();
  const summary = (item.summary ?? "").toLowerCase();
  const content = item.content.toLowerCase();
  const tags = item.tags.join(" ").toLowerCase();

  const matched: string[] = [];
  const fields = new Set<KnowledgeMatchField>();
  let score = 0;

  for (const token of tokens) {
    let hit = false;

    if (id.includes(token)) {
      score += 5;
      fields.add("id");
      hit = true;
    }
    if (title.includes(token)) {
      score += 8;
      fields.add("title");
      hit = true;
    }
    if (tags.includes(token)) {
      score += 6;
      fields.add("tags");
      hit = true;
    }
    if (summary.includes(token)) {
      score += 4;
      fields.add("summary");
      hit = true;
    }
    if (content.includes(token)) {
      // Repeated mentions are a weak signal that the topic is central.
      score += 2 + Math.min(countToken(content, token), 4);
      fields.add("content");
      hit = true;
    }

    if (hit) matched.push(token);
  }

  if (matched.length === 0) return null;
  if (requireAll && !coversAllContentTokens(tokens, matched)) return null;

  // A document that covers every token beats one that covers a single token,
  // even when the single token appears many times.
  score += matched.length * 6;

  return { score, matched, fields: [...fields] };
}

/**
 * Search the knowledge corpus.
 *
 * Strict mode requires every token to appear somewhere in the document.
 * When that yields nothing the search relaxes to any token, and the result
 * says so, so the UI can be honest instead of pretending there was a match.
 */
export function searchKnowledge(options: {
  query: string;
  routing?: string[];
  topic?: string;
  ids?: string[];
  /** Ids of the knowledge the item's label was built from. */
  pin?: string[];
  limit?: number;
}): KnowledgeSearchResult {
  const { query, routing = [], topic = "", ids = [], pin = [] } = options;
  const limit = options.limit ?? 40;
  const tokens = tokenize(query, true);

  const all = getAllKnowledge();

  // Scope is the hard boundary set by the caller: only the knowledge used by
  // one item, for example. Facet counts are computed inside this scope.
  const scoped = all.filter((item) => (ids.length > 0 ? ids.includes(item.id) : true));

  // Step 1: rank by the query only. Facet filters are applied afterwards, so
  // a facet count answers the question the researcher actually has: how many
  // results would I get if I picked this value.
  let ranked: { item: KnowledgeItem; score: number; matched: string[]; fields: KnowledgeMatchField[] }[];
  let relaxed = false;

  if (tokens.length === 0) {
    ranked = scoped.map((item) => ({ item, score: 0, matched: [], fields: [] }));
  } else {
    ranked = scoped
      .map((item) => {
        const result = scoreDocument(item, tokens, true);
        return result ? { item, ...result } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

    if (ranked.length === 0) {
      ranked = scoped
        .map((item) => {
          const result = scoreDocument(item, tokens, false);
          return result ? { item, ...result } : null;
        })
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
      // Relaxed only means something when it actually produced hits.
      relaxed = ranked.length > 0;
    }
  }

  // Step 2: facets. Every value in scope is listed, so the researcher can
  // still see the whole taxonomy and pick a label. The count comes from the
  // ranked set, so it answers "how many results if I pick this".
  const facetValues = {
    routing_topics: [...new Set(scoped.flatMap((item) => item.routingTopics))],
    topics: [...new Set(scoped.map((item) => item.topic))],
  };
  const rankedRouted = new Map<string, number>();
  const rankedTopic = new Map<string, number>();
  for (const entry of ranked) {
    for (const route of entry.item.routingTopics) {
      rankedRouted.set(route, (rankedRouted.get(route) ?? 0) + 1);
    }
    rankedTopic.set(entry.item.topic, (rankedTopic.get(entry.item.topic) ?? 0) + 1);
  }

  const facets = {
    routing_topics: facetValues.routing_topics
      .map((value) => ({ value, count: rankedRouted.get(value) ?? 0 }))
      .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value, "id")),
    topics: facetValues.topics
      .map((value) => ({ value, count: rankedTopic.get(value) ?? 0 }))
      .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value, "id")),
  };

  // Step 3: apply the facet filters to the final list.
  const filtered = ranked.filter((entry) => {
    if (topic && entry.item.topic !== topic) return false;
    if (routing.length > 0 && !entry.item.routingTopics.some((route) => routing.includes(route))) {
      return false;
    }
    return true;
  });

  // The pinned documents come from the item's own grounding, so they are
  // returned even when the query does not match them.
  const pinnedHits = pin
    .map((id) => {
      const item = scoped.find((candidate) => candidate.id === id);
      if (!item) return null;
      const rankedEntry = ranked.find((entry) => entry.item.id === id);
      // A pinned document is shown even when strict ranking rejected it, so
      // the match list cannot come from ranking. Recount it against the whole
      // document, otherwise the UI claims "no keyword matched" for a
      // document that plainly contains one of the words.
      const matched = rankedEntry?.matched?.length
        ? rankedEntry.matched
        : tokensPresentIn(item, tokens);
      return toHit(
        item,
        rankedEntry?.score ?? 0,
        matched,
        rankedEntry?.fields ?? [],
        tokens,
      );
    })
    .filter((hit): hit is KnowledgeHit => hit !== null);

  if (tokens.length === 0) {
    filtered.sort((a, b) => a.item.title.localeCompare(b.item.title, "id"));
    return {
      query,
      tokens,
      relaxed: false,
      missing_tokens: [],
      total: filtered.length,
      hits: filtered.slice(0, limit).map((entry) => toHit(entry.item, 0, [], [])),
      pinned: pinnedHits,
      facets,
    };
  }

  filtered.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.item.title.localeCompare(b.item.title, "id");
  });

  return {
    query,
    tokens,
    relaxed,
    missing_tokens: findMissingTokens(tokens, all),
    total: filtered.length,
    hits: filtered
      .slice(0, limit)
      .map((entry) => toHit(entry.item, entry.score, entry.matched, entry.fields, tokens)),
    pinned: pinnedHits,
    facets,
  };
}

function buildFacet(values: string[]): { value: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value, "id"));
}

function toHit(
  item: KnowledgeItem,
  score: number,
  matchedTokens: string[],
  fields: KnowledgeMatchField[],
  tokens: string[] = [],
): KnowledgeHit {
  return {
    id: item.id,
    title: item.title,
    path: item.path,
    topic: item.topic,
    routing_topics: item.routingTopics,
    tags: item.tags,
    summary: item.summary ?? "",
    freshness: freshNeeded(item.freshness),
    current_info_warning: item.currentInfoWarning === true,
    last_reviewed: item.lastReviewed ?? null,
    source: item.source,
    score,
    matched_fields: fields,
    snippet: makeSnippet(
      item.content,
      matchedTokens.length > 0 ? matchedTokens : tokens,
      item.summary ?? "",
    ),
    matched_tokens: matchedTokens,
  };
}

/** Which query tokens appear in at least one document. */
function findMissingTokens(tokens: string[], corpus: KnowledgeItem[]): string[] {
  if (tokens.length === 0) return [];
  return tokens.filter((token) => {
    const needle = token.toLowerCase();
    return !corpus.some((item) =>
      [
        item.id,
        item.title,
        item.summary ?? "",
        item.content,
        item.tags.join(" "),
      ].some((field) => field.toLowerCase().includes(needle)),
    );
  });
}

/** Full document, for the preview pane. */
export function getKnowledgeDocument(id: string): (KnowledgeHit & { content: string }) | null {
  const item = getAllKnowledge().find((candidate) => candidate.id === id);
  if (!item) return null;
  return {
    ...toHit(item, 0, [], []),
    content: item.content,
  };
}

/** Filter options for the search panel, computed once per request. */
export function knowledgeFacets(): {
  total: number;
  routing_topics: { value: string; count: number }[];
  topics: { value: string; count: number }[];
} {
  const all = getAllKnowledge();
  return {
    total: all.length,
    routing_topics: buildFacet(all.flatMap((item) => item.routingTopics)),
    topics: buildFacet(all.map((item) => item.topic)),
  };
}

/** Identifiers referenced by one or more board items, newest first. */
export function knowledgeSummaries(ids: string[]): KnowledgeHit[] {
  if (ids.length === 0) return [];
  const wanted = new Set(ids);
  return getAllKnowledge()
    .filter((item) => wanted.has(item.id))
    .map((item) => toHit(item, 0, [], []));
}
