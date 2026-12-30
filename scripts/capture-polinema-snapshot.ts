/**
 * Deterministic Polinema snapshot capture.
 *
 * Reads the central source catalog, checks that every knowledge and candidate
 * source is covered by the catalog, captures every catalog source into an
 * immutable timestamped snapshot directory, writes nested raw files and a v2
 * manifest with SHA-256 hashes, derives indexes, and prints a ready-to-paste
 * agent prompt.
 *
 * This is not a crawler. It only fetches explicit catalog URLs, never follows
 * discovered links, never logs in, and never writes to knowledge/.
 *
 * Usage:
 *   ./run-capture
 *   node scripts/capture-polinema-snapshot.ts --dry-run
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { access } from "node:fs/promises";
import { constants } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import {
  DEFAULT_CANDIDATES_DIR,
  DEFAULT_CATALOG_PATH,
  DEFAULT_KNOWLEDGE_DIR,
  DEFAULT_SNAPSHOTS_ROOT,
  SNAPSHOT_ID_RE,
  checkCatalogCoverage,
  normalizeUrl,
  parseCatalogBuffer,
  scanCandidateItems,
  scanKnowledgeItems,
  sha256Hex,
  toRepoRelative,
  type Catalog,
  type CatalogSource,
  type ManifestSource,
  type SnapshotManifest,
} from "./lib/knowledge-provenance.ts";

type Options = {
  catalogPath: string;
  snapshotsRoot: string;
  snapshotId: string;
  delayMs: number;
  timeoutMs: number;
  dryRun: boolean;
};

type FetchAttempt = {
  response: Response | null;
  bytes: Uint8Array | null;
  error: string | null;
};

const USER_AGENT =
  "Mozilla/5.0 (compatible; HelloPolinemaResearchSnapshot/0.2; read-only targeted retrieval)";

function usage(): string {
  return [
    "Usage: ./run-capture [options]",
    "",
    "Options:",
    "  --catalog PATH          Central source catalog JSON",
    "                          (default: exploration/polinema-site/source-catalog.json)",
    "  --snapshots-root DIR    Snapshot parent directory",
    "                          (default: exploration/polinema-site/snapshots)",
    "  --snapshot-id ID        Override generated snapshot ID (testing only)",
    "  --delay-ms N            Delay between requests (default: 1000)",
    "  --timeout-ms N          Per-request timeout (default: 30000)",
    "  --dry-run               Validate and print summary without network or writes",
    "  --help                  Show this help",
  ].join("\n");
}

function shiftToJakarta(date: Date): Date {
  return new Date(date.getTime() + 7 * 60 * 60 * 1000);
}

function formatSnapshotId(date: Date): string {
  const shifted = shiftToJakarta(date);
  const iso = shifted.toISOString();
  return `${iso.slice(0, 10)}T${iso.slice(11, 13)}-${iso.slice(14, 16)}-${iso.slice(17, 19)}.${iso.slice(20, 23)}+0700`;
}

function isoJakarta(date: Date): string {
  const shifted = shiftToJakarta(date);
  const iso = shifted.toISOString();
  return `${iso.slice(0, 23)}+07:00`;
}

function parseNonNegativeInt(raw: string, flag: string): number {
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`${flag} requires a non-negative integer`);
  }
  return value;
}

function parseArgs(argv: string[]): Options {
  let catalogPath = DEFAULT_CATALOG_PATH;
  let snapshotsRoot = DEFAULT_SNAPSHOTS_ROOT;
  let snapshotId = formatSnapshotId(new Date());
  let delayMs = 1000;
  let timeoutMs = 30000;
  let dryRun = false;

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === undefined) continue;
    if (arg === "--help" || arg === "-h") {
      console.log(usage());
      process.exit(0);
    }
    if (arg === "--dry-run") {
      dryRun = true;
      continue;
    }
    let flag = arg;
    let value: string | undefined;
    if (arg.includes("=")) {
      const eq = arg.indexOf("=");
      flag = arg.slice(0, eq);
      value = arg.slice(eq + 1);
    }
    const takeValue = (): string => {
      if (value !== undefined) return value;
      const next = argv[index + 1];
      if (next === undefined || next.startsWith("--")) {
        throw new Error(`${flag} requires a value`);
      }
      index += 1;
      return next;
    };
    switch (flag) {
      case "--catalog":
        catalogPath = takeValue();
        break;
      case "--snapshots-root":
        snapshotsRoot = takeValue();
        break;
      case "--snapshot-id":
        snapshotId = takeValue();
        break;
      case "--delay-ms":
        delayMs = parseNonNegativeInt(takeValue(), flag);
        break;
      case "--timeout-ms":
        timeoutMs = parseNonNegativeInt(takeValue(), flag);
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }

  if (!SNAPSHOT_ID_RE.test(snapshotId)) {
    throw new Error(
      `Invalid snapshot ID "${snapshotId}"; expected YYYY-MM-DDTHH-mm-ss.SSS+0700`,
    );
  }
  return {
    catalogPath: isAbsolute(catalogPath) ? catalogPath : resolve(process.cwd(), catalogPath),
    snapshotsRoot: isAbsolute(snapshotsRoot) ? snapshotsRoot : resolve(process.cwd(), snapshotsRoot),
    snapshotId,
    delayMs,
    timeoutMs,
    dryRun,
  };
}

async function exists(path: string): Promise<boolean> {
  try {
    await access(path, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

function sanitizeSegment(input: string): string {
  let decoded: string;
  try {
    decoded = decodeURIComponent(input);
  } catch {
    decoded = input;
  }
  const cleaned = decoded
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 80);
  return cleaned === "" ? "index" : cleaned;
}

function shortHash(value: string): string {
  return sha256Hex(value).slice(0, 8);
}

function appendSuffix(filename: string, suffix: string): string {
  const dot = filename.lastIndexOf(".");
  if (dot <= 0) return `${filename}-${suffix}`;
  return `${filename.slice(0, dot)}-${suffix}${filename.slice(dot)}`;
}

function planRawFile(source: CatalogSource, usedPaths: Set<string>): string {
  const url = new URL(source.url);
  const host = url.hostname.toLowerCase();
  const extension = source.kind;
  let segments = url.pathname
    .split("/")
    .filter((segment) => segment !== "")
    .map(sanitizeSegment);
  let filename = "";
  const pathNoSlash = url.pathname.replace(/\/+$/, "");

  if (
    host === "www.polinema.ac.id" &&
    pathNoSlash === "/wp-json/wp/v2/pages" &&
    url.searchParams.has("page")
  ) {
    const pageValue = Number.parseInt(url.searchParams.get("page") ?? "", 10);
    filename = Number.isFinite(pageValue)
      ? `page-${String(pageValue).padStart(4, "0")}.json`
      : `page-${shortHash(url.search)}.json`;
    segments = ["wp-json", "wp", "v2", "pages"];
  } else if (url.pathname.endsWith("/") || segments.length === 0) {
    filename = `index.${extension}`;
  } else {
    const last = segments.pop();
    if (last === undefined) {
      filename = `index.${extension}`;
    } else {
      filename = last.includes(".") ? last : `${last}.${extension}`;
    }
    if (url.search !== "") {
      filename = appendSuffix(filename, shortHash(url.search));
    }
  }

  let candidate = ["raw", host, ...segments, filename].join("/");
  if (usedPaths.has(candidate)) {
    const dir = candidate.slice(0, candidate.lastIndexOf("/"));
    const file = candidate.slice(candidate.lastIndexOf("/") + 1);
    candidate = `${dir}/${appendSuffix(file, shortHash(source.url))}`;
  }
  let counter = 2;
  while (usedPaths.has(candidate)) {
    const dir = candidate.slice(0, candidate.lastIndexOf("/"));
    const file = candidate.slice(candidate.lastIndexOf("/") + 1);
    candidate = `${dir}/${appendSuffix(file, shortHash(`${source.url}#${counter}`))}`;
    counter += 1;
  }
  usedPaths.add(candidate);
  return candidate;
}

async function fetchSource(url: string, timeoutMs: number): Promise<FetchAttempt> {
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/json,application/pdf;q=0.9,*/*;q=0.1",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    const finalHost = new URL(response.url).hostname.toLowerCase();
    if (finalHost !== "polinema.ac.id" && !finalHost.endsWith(".polinema.ac.id")) {
      return {
        response,
        bytes: null,
        error: `redirected outside official Polinema host: ${response.url}`,
      };
    }
    const arrayBuffer = await response.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    if (response.status < 200 || response.status >= 300) {
      return { response, bytes: null, error: `HTTP ${response.status}` };
    }
    if (bytes.byteLength === 0) {
      return { response, bytes: null, error: "empty response body" };
    }
    return { response, bytes, error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { response: null, bytes: null, error: message };
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolveSleep) => setTimeout(resolveSleep, ms));
}

type WordPressPage = {
  id?: unknown;
  slug?: unknown;
  title?: { rendered?: unknown };
  link?: unknown;
  modified?: unknown;
  content?: { rendered?: unknown };
};

async function deriveWordPressPageIndex(
  snapshotDir: string,
  sources: ManifestSource[],
): Promise<number> {
  const files = sources
    .filter((source) => /^wordpress-pages-\d+$/.test(source.id))
    .map((source) => resolve(snapshotDir, source.file));
  if (files.length === 0) return 0;
  const pages: WordPressPage[] = [];
  for (const file of files) {
    const parsed: unknown = JSON.parse(await readFile(file, "utf8"));
    if (!Array.isArray(parsed)) {
      throw new Error(`Expected JSON array in ${file}`);
    }
    for (const item of parsed) {
      if (typeof item === "object" && item !== null) {
        pages.push(item as WordPressPage);
      }
    }
  }
  const index = pages
    .map((page) => {
      const title = page.title?.rendered;
      const content = page.content?.rendered;
      return {
        id: typeof page.id === "number" ? page.id : null,
        slug: typeof page.slug === "string" ? page.slug : null,
        title: typeof title === "string" ? title : "",
        url: typeof page.link === "string" ? page.link : null,
        modified: typeof page.modified === "string" ? page.modified : null,
        hasRenderedContent:
          typeof content === "string" && content.trim() !== "",
        contentLength: typeof content === "string" ? content.length : 0,
      };
    })
    .sort((a, b) => (a.url ?? "").localeCompare(b.url ?? ""));
  await mkdir(resolve(snapshotDir, "index"), { recursive: true });
  await writeFile(
    resolve(snapshotDir, "index/wordpress-pages.json"),
    `${JSON.stringify(index, null, 2)}\n`,
    "utf8",
  );
  return index.length;
}

function buildNextPrompt(snapshotId: string, snapshotPath: string): string {
  const date = snapshotId.slice(0, 10);
  return [
    `Snapshot complete: ${snapshotPath}`,
    `Snapshot ID: ${snapshotId}`,
    "",
    "Use the @knowledge-collection skill and follow",
    ".opencode/skills/knowledge-collection/reference/protocol.md.",
    "Read manifest.json and catalog.used.json first.",
    "Update or create knowledge candidates for this snapshot, add or refresh",
    "snapshotRefs for every affected item, and verify retrievedAt and",
    `lastReviewed against the evidence date ${date}.`,
    "Run:",
    "npm run verify:provenance",
    "npm run verify:knowledge",
    "npm run audit:knowledge:freeze",
    "Show the diff and wait for researcher approval before writing to knowledge/.",
    "Do not invent facts or references.",
    "",
  ].join("\n");
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  const snapshotDir = join(options.snapshotsRoot, options.snapshotId);
  const manifestPath = join(snapshotDir, "manifest.json");

  if (!options.dryRun && (await exists(snapshotDir))) {
    throw new Error(
      `Snapshot directory already exists: ${snapshotDir}. Refusing to overwrite.`,
    );
  }

  const catalogBuffer = await readFile(options.catalogPath);
  const parsedCatalog = parseCatalogBuffer(catalogBuffer);
  if (!parsedCatalog.catalog || parsedCatalog.errors.length > 0) {
    const details = parsedCatalog.errors.map((error) => `- ${error}`).join("\n");
    throw new Error(`Invalid source catalog ${options.catalogPath}:\n${details}`);
  }
  const catalog: Catalog = parsedCatalog.catalog;
  const catalogSha = sha256Hex(catalogBuffer);

  const knowledgeDir = process.env["KNOWLEDGE_DIR"] ?? DEFAULT_KNOWLEDGE_DIR;
  const candidatesDir = process.env["CANDIDATES_DIR"] ?? DEFAULT_CANDIDATES_DIR;
  const knowledgeItems = await scanKnowledgeItems(knowledgeDir);
  const candidateItems = await scanCandidateItems(candidatesDir);
  const coverage = checkCatalogCoverage(catalog, knowledgeItems, candidateItems);

  console.log(`Snapshot ID: ${options.snapshotId}`);
  console.log(`Snapshot dir: ${snapshotDir}`);
  console.log(`Catalog: ${options.catalogPath} (${catalog.catalogVersion}, ${catalog.sources.length} sources)`);
  console.log(
    `Knowledge items: ${knowledgeItems.length}, candidate items: ${candidateItems.length}, required unique URLs: ${coverage.required.length}`,
  );

  if (coverage.missing.length > 0) {
    console.error("Catalog coverage preflight FAILED. Missing source URLs:");
    for (const gap of coverage.missing) {
      const refs = gap.references
        .map((ref) => `${ref.kind}:${ref.id} (${ref.file})`)
        .join(", ");
      console.error(`- ${gap.url}: ${refs}`);
    }
    process.exit(1);
  }
  console.log("Catalog coverage preflight: PASS");

  if (options.dryRun) {
    console.log("Dry run: no files written and no network requests made.");
    return;
  }

  const startedAt = isoJakarta(new Date());
  await mkdir(resolve(snapshotDir, "raw"), { recursive: true });
  await mkdir(resolve(snapshotDir, "index"), { recursive: true });
  await writeFile(join(snapshotDir, "catalog.used.json"), catalogBuffer);

  const usedPaths = new Set<string>();
  const planned = catalog.sources.map((source) => ({
    source,
    file: planRawFile(source, usedPaths),
  }));

  const manifestSources: ManifestSource[] = [];
  for (const [index, entry] of planned.entries()) {
    const { source, file } = entry;
    const attempt = await fetchSource(source.url, options.timeoutMs);
    const fetchedAt = isoJakarta(new Date());
    let error = attempt.error;
    let sha256: string | null = null;
    let bytesCount = 0;

    if (attempt.bytes && attempt.response && error === null) {
      if (source.kind === "json") {
        try {
          JSON.parse(Buffer.from(attempt.bytes).toString("utf8"));
        } catch {
          error = "invalid JSON response";
        }
      }
    }

    if (attempt.bytes && error === null) {
      try {
        const target = resolve(snapshotDir, file);
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, attempt.bytes);
        sha256 = sha256Hex(attempt.bytes);
        bytesCount = attempt.bytes.byteLength;
      } catch (writeError) {
        error =
          writeError instanceof Error
            ? `write failed: ${writeError.message}`
            : String(writeError);
        sha256 = null;
        bytesCount = 0;
      }
    }

    const finalUrl = attempt.response?.url || source.url;
    const redirected =
      attempt.response !== null &&
      normalizeUrl(finalUrl) !== normalizeUrl(source.url);
    const manifestSource: ManifestSource = {
      id: source.id,
      url: source.url,
      finalUrl,
      httpStatus: attempt.response?.status ?? null,
      contentType: attempt.response?.headers.get("content-type") ?? "",
      fetchedAt,
      bytes: bytesCount,
      sha256,
      file,
      redirected,
      error,
    };
    manifestSources.push(manifestSource);

    if (error) {
      console.error(`FAIL ${source.id}: ${error} (${source.url})`);
    } else {
      console.log(
        `OK   ${source.id} status=${attempt.response?.status ?? "?"} bytes=${bytesCount} ${file}`,
      );
    }

    if (index < planned.length - 1 && options.delayMs > 0) {
      await sleep(options.delayMs);
    }
  }

  const failed = manifestSources.filter((source) => source.error !== null).length;
  const succeeded = manifestSources.length - failed;
  const redirected = manifestSources.filter((source) => source.redirected).length;

  const manifest: SnapshotManifest = {
    schemaVersion: 2,
    snapshotId: options.snapshotId,
    snapshotPath: `${toRepoRelative(snapshotDir) ?? snapshotDir}/`,
    timezone: "Asia/Jakarta",
    capturedAt: startedAt,
    status: failed === 0 ? "complete" : "incomplete",
    policy: catalog.policy,
    catalog: {
      path: "catalog.used.json",
      sha256: catalogSha,
      catalogVersion: catalog.catalogVersion,
      sourceCount: catalog.sources.length,
    },
    summary: {
      total: manifestSources.length,
      succeeded,
      failed,
      redirected,
    },
    sources: manifestSources,
  };

  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  if (failed > 0) {
    console.error(
      `Snapshot incomplete: ${failed} of ${manifestSources.length} sources failed.`,
    );
    console.error("Incomplete snapshots cannot be applied to knowledge.");
    process.exit(1);
  }

  const snapshotSourceByUrl = new Map(
    manifestSources.map((source) => [normalizeUrl(source.url), source]),
  );
  const postCoverageErrors: string[] = [];
  for (const usage of coverage.required) {
    const source = snapshotSourceByUrl.get(usage.normalizedUrl);
    if (
      !source ||
      source.httpStatus === null ||
      source.httpStatus < 200 ||
      source.httpStatus >= 300 ||
      !source.sha256
    ) {
      const refs = usage.references
        .map((ref) => `${ref.kind}:${ref.id} (${ref.file})`)
        .join(", ");
      postCoverageErrors.push(
        `Required source not captured successfully in snapshot: ${usage.url}: ${refs}`,
      );
    }
  }
  if (postCoverageErrors.length > 0) {
    for (const error of postCoverageErrors) console.error(`FAIL ${error}`);
    process.exit(1);
  }

  const sourcesIndex = manifestSources
    .map((source) => ({
      id: source.id,
      url: source.url,
      file: source.file,
      httpStatus: source.httpStatus,
      bytes: source.bytes,
      sha256: source.sha256,
    }))
    .sort((a, b) => a.id.localeCompare(b.id));
  await writeFile(
    resolve(snapshotDir, "index/sources.json"),
    `${JSON.stringify(sourcesIndex, null, 2)}\n`,
    "utf8",
  );

  const wordPressPages = await deriveWordPressPageIndex(snapshotDir, manifestSources);

  const latestPath = join(options.snapshotsRoot, "LATEST.txt");
  let previousLatest = "";
  try {
    previousLatest = (await readFile(latestPath, "utf8")).trim();
  } catch {
    previousLatest = "";
  }
  if (previousLatest === "" || options.snapshotId >= previousLatest) {
    await writeFile(latestPath, `${options.snapshotId}\n`, "utf8");
  }

  const snapshotPath =
    manifest.snapshotPath ??
    `${toRepoRelative(snapshotDir) ?? snapshotDir}/`;
  const nextPrompt = buildNextPrompt(options.snapshotId, snapshotPath);
  await writeFile(join(snapshotDir, "next-prompt.md"), nextPrompt, "utf8");

  console.log(`Snapshot complete: ${snapshotPath}`);
  console.log(
    `Summary: ${succeeded} succeeded, ${redirected} redirected, ${wordPressPages} WordPress pages indexed`,
  );
  console.log("");
  console.log("Copy this prompt to your agent:");
  console.log("--------------------------------");
  console.log(nextPrompt);
  console.log("--------------------------------");
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`capture-polinema-snapshot: ${message}`);
  process.exit(1);
});
