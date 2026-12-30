import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("../../", import.meta.url));
export const DEFAULT_CATALOG_PATH = join(
  ROOT,
  "exploration/polinema-site/source-catalog.json",
);
export const DEFAULT_SNAPSHOTS_ROOT = join(
  ROOT,
  "exploration/polinema-site/snapshots",
);
export const DEFAULT_KNOWLEDGE_DIR = join(ROOT, "knowledge");
export const DEFAULT_CANDIDATES_DIR = join(
  ROOT,
  "exploration/polinema-site/candidates",
);
export const DEFAULT_KNOWLEDGE_MANIFEST = join(
  ROOT,
  "knowledge/manifest.json",
);
export const SNAPSHOT_ID_RE = /^\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}\.\d{3}\+0700$/;

export type SourceKind = "html" | "json" | "pdf";

export type CatalogSource = {
  id: string;
  url: string;
  kind: SourceKind;
  section: string;
  note?: string;
};

export type Catalog = {
  schemaVersion: 1;
  catalogVersion: string;
  updatedAt: string;
  policy: string;
  sources: CatalogSource[];
};

export type KnowledgeItemRecord = {
  file: string;
  item: Record<string, unknown>;
};

export type CandidateItemRecord = {
  file: string;
  id: string;
  source: string;
};

export type CoverageReference = {
  kind: "knowledge" | "candidate";
  id: string;
  file: string;
};

export type SourceUsage = {
  url: string;
  normalizedUrl: string;
  references: CoverageReference[];
};

export type MissingCoverage = {
  url: string;
  references: CoverageReference[];
};

export type CoverageResult = {
  required: SourceUsage[];
  missing: MissingCoverage[];
};

export type ManifestSource = {
  id: string;
  url: string;
  finalUrl: string;
  httpStatus: number | null;
  contentType: string;
  fetchedAt: string;
  bytes: number;
  sha256: string | null;
  file: string;
  redirected: boolean;
  error: string | null;
};

export type SnapshotManifest = {
  schemaVersion: 2;
  snapshotId: string;
  snapshotPath: string;
  timezone: string;
  capturedAt: string;
  status: "complete" | "incomplete";
  policy: string;
  catalog: {
    path: string;
    sha256: string;
    catalogVersion: string;
    sourceCount: number;
  };
  summary: {
    total: number;
    succeeded: number;
    failed: number;
    redirected: number;
  };
  sources: ManifestSource[];
};

export type SnapshotRef = {
  snapshotId: string;
  sourceId: string;
  url: string;
  finalUrl: string;
  file: string;
  sha256: string;
  capturedAt: string;
};

export type ProvenanceAuditResult = {
  errors: string[];
  snapshotId: string;
  snapshotPath: string;
  snapshotManifestPath: string;
  snapshotManifestSha256: string;
  snapshotCapturedAt: string;
  catalogUsedPath: string;
  catalogUsedSha256: string;
  catalogVersion: string;
  catalogSourceCount: number;
  knowledgeItems: number;
  topicFolderCount: number;
  uniqueSourceCount: number;
  snapshotCoverage: { covered: number; missing: number };
  catalogCoverage: { covered: number; missing: number };
  candidateItems: number;
  candidateSnapshotCovered: number;
  candidateSnapshotMissing: number;
  appliedItemIds: string[];
};

/**
 * Parses a knowledge root item file selector (used by tests and CLI envs).
 */
export function resolveFromRoot(path: string): string {
  return isAbsolute(path) ? path : resolve(ROOT, path);
}

export function toRepoRelative(path: string): string | null {
  const rel = relative(ROOT, path);
  if (rel === "" || rel.startsWith("..") || isAbsolute(rel)) return null;
  return rel.split(sep).join("/");
}

export function normalizeUrl(url: string): string {
  return url.trim().replace(/\/+$/, "");
}

export function sha256Hex(data: Uint8Array | string): string {
  return createHash("sha256").update(data).digest("hex");
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function stringValue(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function validateCatalogUrl(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return `invalid URL: ${raw}`;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return `only http/https URLs are allowed: ${raw}`;
  }
  if (url.username || url.password) {
    return `URL must not contain credentials: ${raw}`;
  }
  if (url.hash !== "") {
    return `URL fragments are not supported: ${raw}`;
  }
  const host = url.hostname.toLowerCase();
  if (host !== "polinema.ac.id" && !host.endsWith(".polinema.ac.id")) {
    return `host is not an official Polinema host: ${host}`;
  }
  const lowerPath = url.pathname.toLowerCase();
  const blocked = ["/login", "/signin", "/wp-admin", "/wp-login", "/logout"];
  if (blocked.some((pattern) => lowerPath.includes(pattern))) {
    return `refusing login or private endpoint: ${raw}`;
  }
  if (url.searchParams.has("password") || url.searchParams.has("token")) {
    return `refusing credential-like query parameter: ${raw}`;
  }
  return null;
}

export function validateCatalogObject(raw: unknown): {
  catalog: Catalog | null;
  errors: string[];
} {
  const errors: string[] = [];
  if (!isRecord(raw)) {
    return { catalog: null, errors: ["catalog root must be a JSON object"] };
  }
  if (raw["schemaVersion"] !== 1) {
    errors.push("catalog schemaVersion must be 1");
  }
  const catalogVersion = stringValue(raw["catalogVersion"]).trim();
  if (catalogVersion === "") errors.push("catalogVersion is required");
  const updatedAt = stringValue(raw["updatedAt"]).trim();
  if (updatedAt === "") errors.push("updatedAt is required");
  const policy = stringValue(raw["policy"]).trim();
  if (policy === "") errors.push("policy is required");

  const sourcesRaw = raw["sources"];
  if (!Array.isArray(sourcesRaw) || sourcesRaw.length === 0) {
    errors.push("sources must be a non-empty array");
    return { catalog: null, errors };
  }

  const sources: CatalogSource[] = [];
  const seenIds = new Set<string>();
  const seenUrls = new Set<string>();

  for (const [index, entry] of sourcesRaw.entries()) {
    if (!isRecord(entry)) {
      errors.push(`sources[${index}] must be an object`);
      continue;
    }
    const id = stringValue(entry["id"]).trim();
    const urlRaw = stringValue(entry["url"]).trim();
    const kindRaw = stringValue(entry["kind"]).trim();
    const section = stringValue(entry["section"]).trim();
    const noteRaw = entry["note"];

    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
      errors.push(`sources[${index}].id must be lowercase kebab-case`);
    }
    if (seenIds.has(id)) errors.push(`duplicate catalog id: ${id}`);
    else if (id !== "") seenIds.add(id);

    const urlError = urlRaw === "" ? "url is required" : validateCatalogUrl(urlRaw);
    if (urlError) errors.push(`sources[${index}] (${id || "no id"}): ${urlError}`);
    const normalizedUrl = normalizeUrl(urlRaw);
    if (normalizedUrl !== "" && seenUrls.has(normalizedUrl)) {
      errors.push(`duplicate catalog URL: ${urlRaw}`);
    } else if (normalizedUrl !== "") {
      seenUrls.add(normalizedUrl);
    }

    if (kindRaw !== "html" && kindRaw !== "json" && kindRaw !== "pdf") {
      errors.push(`sources[${index}] (${id || "no id"}): kind must be html, json, or pdf`);
    }
    if (section === "") {
      errors.push(`sources[${index}] (${id || "no id"}): section is required`);
    }
    if (noteRaw !== undefined && typeof noteRaw !== "string") {
      errors.push(`sources[${index}] (${id || "no id"}): note must be a string`);
    }

    if (
      id !== "" &&
      urlRaw !== "" &&
      !urlError &&
      (kindRaw === "html" || kindRaw === "json" || kindRaw === "pdf") &&
      section !== ""
    ) {
      const source: CatalogSource = {
        id,
        url: urlRaw,
        kind: kindRaw,
        section,
      };
      if (typeof noteRaw === "string" && noteRaw.trim() !== "") {
        source.note = noteRaw;
      }
      sources.push(source);
    }
  }

  if (errors.length > 0) return { catalog: null, errors };
  return {
    catalog: {
      schemaVersion: 1,
      catalogVersion,
      updatedAt,
      policy,
      sources,
    },
    errors,
  };
}

export function parseCatalogBuffer(buffer: Uint8Array | string): {
  catalog: Catalog | null;
  errors: string[];
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(
      typeof buffer === "string" ? buffer : Buffer.from(buffer).toString("utf8"),
    );
  } catch {
    return { catalog: null, errors: ["catalog is not valid JSON"] };
  }
  return validateCatalogObject(parsed);
}

export async function loadCatalog(path = DEFAULT_CATALOG_PATH): Promise<Catalog> {
  let buffer: Buffer;
  try {
    buffer = await readFile(path);
  } catch {
    throw new Error(`Cannot read source catalog: ${path}`);
  }
  const { catalog, errors } = parseCatalogBuffer(buffer);
  if (!catalog || errors.length > 0) {
    throw new Error(
      `Invalid source catalog ${path}:\n- ${errors.join("\n- ")}`,
    );
  }
  return catalog;
}

export async function scanKnowledgeItems(
  knowledgeDir = DEFAULT_KNOWLEDGE_DIR,
): Promise<KnowledgeItemRecord[]> {
  const out: KnowledgeItemRecord[] = [];
  const entries = await readdir(knowledgeDir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dir = join(knowledgeDir, entry.name);
    const files = await readdir(dir);
    for (const file of files.sort()) {
      if (!file.endsWith(".json")) continue;
      const full = join(dir, file);
      let parsed: unknown;
      try {
        parsed = JSON.parse(await readFile(full, "utf8"));
      } catch {
        throw new Error(`Invalid JSON in knowledge item: ${entry.name}/${file}`);
      }
      if (!isRecord(parsed)) {
        throw new Error(`Knowledge item root is not an object: ${entry.name}/${file}`);
      }
      out.push({ file: `${entry.name}/${file}`, item: parsed });
    }
  }
  return out.sort((a, b) => a.file.localeCompare(b.file));
}

export async function scanCandidateItems(
  candidatesDir = DEFAULT_CANDIDATES_DIR,
): Promise<CandidateItemRecord[]> {
  const files: string[] = [];

  async function walk(dir: string): Promise<void> {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else if (entry.isFile() && entry.name.endsWith(".json")) {
        files.push(full);
      }
    }
  }

  try {
    await walk(candidatesDir);
  } catch {
    return [];
  }

  const out: CandidateItemRecord[] = [];
  for (const full of files.sort()) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(await readFile(full, "utf8"));
    } catch {
      throw new Error(
        `Invalid JSON in candidate file: ${relative(candidatesDir, full)}`,
      );
    }
    if (!isRecord(parsed)) continue;
    const id = stringValue(parsed["id"]).trim();
    const source = stringValue(parsed["source"]).trim();
    if (id === "" || source === "") continue;
    out.push({
      file: relative(candidatesDir, full).split(sep).join("/"),
      id,
      source,
    });
  }
  return out;
}

export function itemIdOf(
  file: string,
  item: Record<string, unknown>,
): string {
  const id = stringValue(item["id"]).trim();
  return id === "" ? file : id;
}

export function checkCatalogCoverage(
  catalog: Catalog,
  knowledgeItems: KnowledgeItemRecord[],
  candidateItems: CandidateItemRecord[],
): CoverageResult {
  const catalogUrls = new Set(
    catalog.sources.map((source) => normalizeUrl(source.url)),
  );
  const usage = new Map<string, SourceUsage>();
  const missing = new Map<string, MissingCoverage>();

  function addReference(sourceRaw: string, reference: CoverageReference): void {
    const normalized = normalizeUrl(sourceRaw);
    let current = usage.get(normalized);
    if (!current) {
      current = { url: sourceRaw.trim(), normalizedUrl: normalized, references: [] };
      usage.set(normalized, current);
    }
    current.references.push(reference);

    if (normalized === "" || !catalogUrls.has(normalized)) {
      let gap = missing.get(normalized);
      if (!gap) {
        gap = { url: normalized === "" ? "(empty source)" : sourceRaw.trim(), references: [] };
        missing.set(normalized, gap);
      }
      gap.references.push(reference);
    }
  }

  for (const record of knowledgeItems) {
    const source = stringValue(record.item["source"]);
    addReference(source, {
      kind: "knowledge",
      id: itemIdOf(record.file, record.item),
      file: record.file,
    });
  }
  for (const candidate of candidateItems) {
    addReference(candidate.source, {
      kind: "candidate",
      id: candidate.id,
      file: candidate.file,
    });
  }

  const required = [...usage.values()].sort((a, b) =>
    a.normalizedUrl.localeCompare(b.normalizedUrl),
  );
  const missingList = [...missing.values()].sort((a, b) =>
    a.url.localeCompare(b.url),
  );
  return { required, missing: missingList };
}

function normalizeSnapshotId(value: unknown): string {
  return stringValue(value);
}

function validateSnapshotShape(raw: unknown): {
  manifest: SnapshotManifest | null;
  errors: string[];
} {
  const errors: string[] = [];
  if (!isRecord(raw)) return { manifest: null, errors: ["snapshot manifest root is not an object"] };
  if (raw["schemaVersion"] !== 2) errors.push("snapshot manifest schemaVersion must be 2");
  const snapshotId = normalizeSnapshotId(raw["snapshotId"]);
  if (!SNAPSHOT_ID_RE.test(snapshotId)) {
    errors.push(`snapshot manifest snapshotId is invalid: ${snapshotId}`);
  }
  if (raw["status"] !== "complete" && raw["status"] !== "incomplete") {
    errors.push("snapshot manifest status must be complete or incomplete");
  }
  if (!Array.isArray(raw["sources"])) {
    errors.push("snapshot manifest sources must be an array");
  }
  if (errors.length > 0) return { manifest: null, errors };
  return { manifest: raw as unknown as SnapshotManifest, errors };
}

export async function auditProvenanceForSnapshot(options: {
  knowledgeDir?: string;
  candidatesDir?: string;
  catalogPath?: string;
  snapshotsRoot?: string;
  snapshotId: string;
}): Promise<ProvenanceAuditResult> {
  const knowledgeDir = options.knowledgeDir ?? DEFAULT_KNOWLEDGE_DIR;
  const candidatesDir = options.candidatesDir ?? DEFAULT_CANDIDATES_DIR;
  const catalogPath = options.catalogPath ?? DEFAULT_CATALOG_PATH;
  const snapshotsRoot = options.snapshotsRoot ?? DEFAULT_SNAPSHOTS_ROOT;
  const snapshotId = options.snapshotId;
  const errors: string[] = [];

  const snapshotDir = join(snapshotsRoot, snapshotId);
  const manifestPath = join(snapshotDir, "manifest.json");
  let manifestSha = "";
  let manifest: SnapshotManifest | null = null;
  try {
    const manifestBuffer = await readFile(manifestPath);
    manifestSha = sha256Hex(manifestBuffer);
    let parsed: unknown;
    try {
      parsed = JSON.parse(manifestBuffer.toString("utf8"));
    } catch {
      errors.push(`Snapshot manifest is not valid JSON: ${manifestPath}`);
    }
    if (parsed !== undefined) {
      const result = validateSnapshotShape(parsed);
      errors.push(...result.errors);
      manifest = result.manifest;
    }
  } catch {
    errors.push(`Snapshot manifest not found: ${manifestPath}`);
  }

  if (manifest) {
    if (manifest.status !== "complete") {
      errors.push(`Snapshot is not complete: ${snapshotId} (${manifest.status})`);
    }
    if (manifest.snapshotId !== snapshotId) {
      errors.push(
        `Snapshot id mismatch: folder ${snapshotId}, manifest ${manifest.snapshotId}`,
      );
    }
  }

  let snapshotCatalog: Catalog | null = null;
  let catalogUsedSha = "";
  if (manifest) {
    const catalogUsedPath = join(snapshotDir, manifest.catalog?.path ?? "catalog.used.json");
    try {
      const buffer = await readFile(catalogUsedPath);
      catalogUsedSha = sha256Hex(buffer);
      if (catalogUsedSha !== manifest.catalog?.sha256) {
        errors.push("Snapshot catalog.used.json hash does not match snapshot manifest");
      }
      const result = parseCatalogBuffer(buffer);
      snapshotCatalog = result.catalog;
      for (const error of result.errors) errors.push(`snapshot catalog: ${error}`);
    } catch {
      errors.push(`Snapshot catalog.used.json not found: ${catalogUsedPath}`);
    }
  }

  let centralCatalog: Catalog | null = null;
  try {
    centralCatalog = await loadCatalog(catalogPath);
  } catch (error) {
    errors.push(
      `Central source catalog: ${error instanceof Error ? error.message : String(error)}`,
    );
  }

  const manifestFileHashes = new Map<string, string | null>();
  const manifestSourceById = new Map<string, ManifestSource>();
  const manifestSourceByUrl = new Map<string, ManifestSource>();
  const manifestSourceByFinalUrl = new Map<string, ManifestSource>();

  if (manifest) {
    let succeeded = 0;
    let failed = 0;
    let redirected = 0;
    for (const source of manifest.sources) {
      manifestSourceById.set(source.id, source);
      const normalized = normalizeUrl(source.url);
      if (!manifestSourceByUrl.has(normalized)) manifestSourceByUrl.set(normalized, source);
      const normalizedFinal = normalizeUrl(source.finalUrl);
      if (normalizedFinal !== "" && !manifestSourceByFinalUrl.has(normalizedFinal)) {
        manifestSourceByFinalUrl.set(normalizedFinal, source);
      }
      if (source.redirected) redirected += 1;
      if (
        typeof source.httpStatus === "number" &&
        source.httpStatus >= 200 &&
        source.httpStatus < 300 &&
        typeof source.sha256 === "string" &&
        source.sha256 !== "" &&
        typeof source.file === "string" &&
        source.file.startsWith("raw/")
      ) {
        try {
          const filePath = resolve(snapshotDir, source.file);
          const buffer = await readFile(filePath);
          const actual = sha256Hex(buffer);
          if (actual !== source.sha256) {
            errors.push(`Snapshot file hash mismatch: ${source.file} (${source.id})`);
            manifestFileHashes.set(source.id, null);
            failed += 1;
          } else {
            manifestFileHashes.set(source.id, actual);
            succeeded += 1;
          }
        } catch {
          errors.push(`Snapshot file missing: ${source.file} (${source.id})`);
          manifestFileHashes.set(source.id, null);
          failed += 1;
        }
      } else {
        errors.push(
          `Snapshot source failed or incomplete: ${source.id} ${source.error ?? ""}`.trim(),
        );
        manifestFileHashes.set(source.id, null);
        failed += 1;
      }
    }
    if (manifest.summary) {
      if (manifest.summary.total !== manifest.sources.length) {
        errors.push("Snapshot manifest summary.total does not match sources length");
      }
      if (manifest.summary.succeeded !== succeeded) {
        errors.push(
          `Snapshot manifest summary.succeeded=${manifest.summary.succeeded} but audit found ${succeeded}`,
        );
      }
      if (manifest.summary.failed !== failed) {
        errors.push(
          `Snapshot manifest summary.failed=${manifest.summary.failed} but audit found ${failed}`,
        );
      }
      if (manifest.summary.redirected !== redirected) {
        errors.push(
          `Snapshot manifest summary.redirected=${manifest.summary.redirected} but audit found ${redirected}`,
        );
      }
    }
  }

  let knowledgeItems: KnowledgeItemRecord[] = [];
  let candidateItems: CandidateItemRecord[] = [];
  try {
    knowledgeItems = await scanKnowledgeItems(knowledgeDir);
  } catch (error) {
    errors.push(
      `Knowledge scan: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  try {
    candidateItems = await scanCandidateItems(candidatesDir);
  } catch (error) {
    errors.push(
      `Candidate scan: ${error instanceof Error ? error.message : String(error)}`,
    );
  }

  let topicFolderCount = 0;
  try {
    const entries = await readdir(knowledgeDir, { withFileTypes: true });
    topicFolderCount = entries.filter((entry) => entry.isDirectory()).length;
  } catch {
    topicFolderCount = 0;
  }

  const catalogCoverageUrls = new Set<string>();
  if (centralCatalog) {
    for (const source of centralCatalog.sources) {
      catalogCoverageUrls.add(normalizeUrl(source.url));
    }
  }
  const snapshotCatalogUrls = new Set<string>();
  if (snapshotCatalog) {
    for (const source of snapshotCatalog.sources) {
      snapshotCatalogUrls.add(normalizeUrl(source.url));
    }
  }

  if (centralCatalog && snapshotCatalog) {
    const coverage = checkCatalogCoverage(
      centralCatalog,
      knowledgeItems,
      candidateItems,
    );
    for (const gap of coverage.missing) {
      const refs = gap.references
        .map((ref) => `${ref.kind}:${ref.id} (${ref.file})`)
        .join(", ");
      errors.push(`Central catalog missing source ${gap.url}: ${refs}`);
    }
    for (const usage of coverage.required) {
      if (usage.normalizedUrl !== "" && !snapshotCatalogUrls.has(usage.normalizedUrl)) {
        const refs = usage.references
          .map((ref) => `${ref.kind}:${ref.id} (${ref.file})`)
          .join(", ");
        errors.push(
          `Snapshot catalog missing source ${usage.url}: ${refs}`,
        );
      }
    }
  }

  let snapshotCovered = 0;
  let snapshotMissing = 0;
  let catalogCovered = 0;
  let catalogMissing = 0;
  const appliedItemIds: string[] = [];
  const uniqueSources = new Set<string>();

  for (const record of knowledgeItems) {
    const source = stringValue(record.item["source"]).trim();
    const normalizedSource = normalizeUrl(source);
    const id = itemIdOf(record.file, record.item);
    if (normalizedSource !== "") uniqueSources.add(normalizedSource);

    const sourceInCatalog =
      normalizedSource !== "" && catalogCoverageUrls.has(normalizedSource);
    if (sourceInCatalog) catalogCovered += 1;
    else catalogMissing += 1;

    if (source === "") {
      errors.push(`Knowledge ${record.file}: source is empty`);
    }

    const refsRaw = record.item["snapshotRefs"];
    if (!Array.isArray(refsRaw) || refsRaw.length === 0) {
      errors.push(`Knowledge ${record.file}: snapshotRefs is missing or empty`);
      snapshotMissing += 1;
      continue;
    }

    let validRefCount = 0;
    let matchesSource = false;
    let itemHasError = false;
    for (const [refIndex, refRaw] of refsRaw.entries()) {
      if (!isRecord(refRaw)) {
        errors.push(`Knowledge ${record.file}: snapshotRefs[${refIndex}] is not an object`);
        itemHasError = true;
        continue;
      }
      const refSnapshotId = stringValue(refRaw["snapshotId"]);
      const refSourceId = stringValue(refRaw["sourceId"]);
      const refUrl = stringValue(refRaw["url"]);
      const refFinalUrl = stringValue(refRaw["finalUrl"]);
      const refFile = stringValue(refRaw["file"]);
      const refSha = stringValue(refRaw["sha256"]);
      const refCapturedAt = stringValue(refRaw["capturedAt"]);

      let refOk = true;
      if (refSnapshotId !== snapshotId) {
        errors.push(
          `Knowledge ${record.file}: snapshotRefs[${refIndex}] snapshotId ${refSnapshotId} does not match active snapshot ${snapshotId}`,
        );
        refOk = false;
      }
      const manifestSource = manifestSourceById.get(refSourceId);
      if (!manifestSource) {
        errors.push(
          `Knowledge ${record.file}: snapshotRefs[${refIndex}] sourceId ${refSourceId} not in snapshot manifest`,
        );
        refOk = false;
      } else {
        if (normalizeUrl(refUrl) !== normalizeUrl(manifestSource.url)) {
          errors.push(`Knowledge ${record.file}: snapshotRefs[${refIndex}] url mismatch`);
          refOk = false;
        }
        if (refFinalUrl !== manifestSource.finalUrl) {
          errors.push(`Knowledge ${record.file}: snapshotRefs[${refIndex}] finalUrl mismatch`);
          refOk = false;
        }
        if (refFile !== manifestSource.file) {
          errors.push(`Knowledge ${record.file}: snapshotRefs[${refIndex}] file mismatch`);
          refOk = false;
        }
        if (refSha !== manifestSource.sha256) {
          errors.push(`Knowledge ${record.file}: snapshotRefs[${refIndex}] sha256 mismatch`);
          refOk = false;
        }
        if (refCapturedAt !== manifestSource.fetchedAt) {
          errors.push(`Knowledge ${record.file}: snapshotRefs[${refIndex}] capturedAt mismatch`);
          refOk = false;
        }
        const actualHash = manifestFileHashes.get(refSourceId);
        if (!actualHash) {
          errors.push(
            `Knowledge ${record.file}: snapshotRefs[${refIndex}] points to missing or invalid snapshot file`,
          );
          refOk = false;
        }
      }

      if (source !== "" && (normalizeUrl(refUrl) === normalizedSource || normalizeUrl(refFinalUrl) === normalizedSource)) {
        matchesSource = true;
      }
      if (refOk) validRefCount += 1;
      if (!refOk) itemHasError = true;
    }

    if (validRefCount === 0) {
      errors.push(`Knowledge ${record.file}: no valid snapshotRefs entry`);
      snapshotMissing += 1;
    } else if (!matchesSource) {
      errors.push(
        `Knowledge ${record.file}: source ${source} does not match any snapshotRefs url or finalUrl`,
      );
      snapshotMissing += 1;
    } else if (!sourceInCatalog) {
      snapshotMissing += 1;
    } else if (itemHasError) {
      snapshotMissing += 1;
    } else {
      snapshotCovered += 1;
      appliedItemIds.push(id);
    }
  }

  let candidateSnapshotCovered = 0;
  let candidateSnapshotMissing = 0;
  const manifestByUrl = manifestSourceByUrl;
  const manifestByFinalUrl = manifestSourceByFinalUrl;

  for (const candidate of candidateItems) {
    const normalized = normalizeUrl(candidate.source);
    if (normalized === "" || !catalogCoverageUrls.has(normalized)) {
      errors.push(
        `Candidate ${candidate.file}: source not in central catalog: ${candidate.source}`,
      );
    }
    if (normalized === "" || !snapshotCatalogUrls.has(normalized)) {
      errors.push(
        `Candidate ${candidate.file}: source not in snapshot catalog: ${candidate.source}`,
      );
    }
    const sourceEntry =
      manifestByUrl.get(normalized) ?? manifestByFinalUrl.get(normalized);
    if (!sourceEntry) {
      errors.push(
        `Candidate ${candidate.file}: source not captured in snapshot: ${candidate.source}`,
      );
      candidateSnapshotMissing += 1;
    } else if (
      manifestFileHashes.get(sourceEntry.id) === null ||
      manifestFileHashes.get(sourceEntry.id) === undefined
    ) {
      candidateSnapshotMissing += 1;
    } else {
      candidateSnapshotCovered += 1;
    }
  }

  const knowledgeCount = knowledgeItems.length;
  return {
    errors,
    snapshotId,
    snapshotPath: `${toRepoRelative(snapshotDir) ?? snapshotDir}/`,
    snapshotManifestPath: toRepoRelative(manifestPath) ?? manifestPath,
    snapshotManifestSha256: manifestSha,
    snapshotCapturedAt: manifest?.capturedAt ?? "",
    catalogUsedPath:
      manifest !== null
        ? (toRepoRelative(join(snapshotDir, manifest.catalog?.path ?? "catalog.used.json")) ??
          join(snapshotDir, manifest.catalog?.path ?? "catalog.used.json"))
        : "",
    catalogUsedSha256: catalogUsedSha,
    catalogVersion: snapshotCatalog?.catalogVersion ?? "",
    catalogSourceCount: snapshotCatalog?.sources.length ?? 0,
    knowledgeItems: knowledgeCount,
    topicFolderCount,
    uniqueSourceCount: uniqueSources.size,
    snapshotCoverage: {
      covered: snapshotCovered,
      missing: Math.max(0, knowledgeCount - snapshotCovered),
    },
    catalogCoverage: {
      covered: catalogCovered,
      missing: catalogMissing,
    },
    candidateItems: candidateItems.length,
    candidateSnapshotCovered,
    candidateSnapshotMissing,
    appliedItemIds: appliedItemIds.sort(),
  };
}
