/**
 * Deterministic Polinema snapshot capture.
 *
 * Reads an explicit source plan, performs polite read-only HTTP GET requests
 * sequentially, saves raw responses under snapshots/<date>/raw/, records
 * URL/status/time/size/SHA-256 in manifest.json, and derives
 * wordpress-pages-index.json when WordPress pages payloads are present.
 *
 * This is not a crawler. It never follows links, submits forms, logs in, or
 * reads private data. Every URL must be listed in the planner file.
 *
 * Usage:
 *   node scripts/capture-polinema-snapshot.ts --date 2026-12-29 \
 *     --plan exploration/polinema-site/snapshots/2026-12-29/plan.json
 *
 * Options:
 *   --date YYYY-MM-DD     Snapshot date in Asia/Jakarta (default: today)
 *   --plan PATH           Source plan JSON (default: snapshots/<date>/plan.json)
 *   --out DIR             Output directory (default: snapshots/<date>)
 *   --delay-ms N          Delay between requests (default: 1000)
 *   --timeout-ms N        Per-request timeout (default: 30000)
 *   --max-sources N       Hard limit for plan entries (default: 30)
 *   --force               Overwrite an existing manifest in the output dir
 *   --dry-run             Validate and print the plan without fetching
 */
import { createHash } from "node:crypto";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

type SourcePlanEntry = {
  id: string;
  url: string;
  file: string;
  note?: string;
};

type CapturePlan = {
  snapshotId?: string;
  policy?: string;
  note?: string;
  sources: SourcePlanEntry[];
};

type ManifestSource = {
  id: string;
  url: string;
  finalUrl: string;
  httpStatus: number;
  contentType: string;
  fetchedAt: string;
  bytes: number;
  sha256: string;
  file: string;
  note?: string;
};

type Manifest = {
  snapshotId: string;
  retrievedAt: string;
  timezone: string;
  policy: string;
  sources: ManifestSource[];
  note: string;
};

type Options = {
  date: string;
  planPath: string;
  outDir: string;
  delayMs: number;
  timeoutMs: number;
  maxSources: number;
  force: boolean;
  dryRun: boolean;
};

type FetchResult = {
  response: Response;
  bytes: Uint8Array;
};

const REPO_ROOT = fileURLToPath(new URL("../", import.meta.url));
const DEFAULT_POLICY =
  "Read-only targeted retrieval from an explicit source plan. Not an unrestricted crawl. No login, private data, form submission, or link following.";
const DEFAULT_NOTE =
  "Raw responses saved for auditability. Derived wordpress-pages-index.json is generated when WordPress pages payloads are present. Candidate knowledge is not promoted automatically.";
const USER_AGENT =
  "Mozilla/5.0 (compatible; HelloPolinemaResearchSnapshot/0.1; read-only targeted retrieval)";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ID_RE = /^[a-z0-9][a-z0-9-]*$/;
const FILE_RE = /^raw\/[a-z0-9][a-z0-9._-]*\.(html|json|txt|xml)$/;

function usage(): string {
  return [
    "Usage: node scripts/capture-polinema-snapshot.ts [options]",
    "",
    "Options:",
    "  --date YYYY-MM-DD   Snapshot date in Asia/Jakarta (default: today)",
    "  --plan PATH         Source plan JSON (default: snapshots/<date>/plan.json)",
    "  --out DIR           Output directory (default: snapshots/<date>)",
    "  --delay-ms N        Delay between requests (default: 1000)",
    "  --timeout-ms N      Per-request timeout (default: 30000)",
    "  --max-sources N     Hard limit for plan entries (default: 30)",
    "  --force             Overwrite an existing manifest in the output dir",
    "  --dry-run           Validate and print the plan without fetching",
    "  --help              Show this help",
  ].join("\n");
}

function todayInJakarta(): string {
  const shifted = new Date(Date.now() + 7 * 60 * 60 * 1000);
  return shifted.toISOString().slice(0, 10);
}

function nowInJakarta(): string {
  const shifted = new Date(Date.now() + 7 * 60 * 60 * 1000);
  return `${shifted.toISOString().slice(0, 19)}+07:00`;
}

function parsePositiveInt(raw: string, flag: string): number {
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`${flag} requires a non-negative integer`);
  }
  return value;
}

function parseArgs(argv: string[]): Options {
  let date = todayInJakarta();
  let planPath = "";
  let outDir = "";
  let delayMs = 1000;
  let timeoutMs = 30000;
  let maxSources = 30;
  let force = false;
  let dryRun = false;

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === undefined) continue;
    if (arg === "--help" || arg === "-h") {
      console.log(usage());
      process.exit(0);
    }
    if (arg === "--force") {
      force = true;
      continue;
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
      case "--date":
        date = takeValue();
        break;
      case "--plan":
        planPath = takeValue();
        break;
      case "--out":
        outDir = takeValue();
        break;
      case "--delay-ms":
        delayMs = parsePositiveInt(takeValue(), flag);
        break;
      case "--timeout-ms":
        timeoutMs = parsePositiveInt(takeValue(), flag);
        break;
      case "--max-sources":
        maxSources = parsePositiveInt(takeValue(), flag);
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }

  if (!DATE_RE.test(date)) {
    throw new Error(`Invalid --date "${date}"; expected YYYY-MM-DD`);
  }
  if (!planPath) {
    planPath = resolve(
      REPO_ROOT,
      "exploration/polinema-site/snapshots",
      date,
      "plan.json",
    );
  }
  if (!outDir) {
    outDir = resolve(
      REPO_ROOT,
      "exploration/polinema-site/snapshots",
      date,
    );
  }

  return {
    date,
    planPath: isAbsolute(planPath) ? planPath : resolve(process.cwd(), planPath),
    outDir: isAbsolute(outDir) ? outDir : resolve(process.cwd(), outDir),
    delayMs,
    timeoutMs,
    maxSources,
    force,
    dryRun,
  };
}

function assertSafeRelativeFile(file: string): void {
  const normalized = file.replaceAll("\\", "/");
  if (!FILE_RE.test(normalized) || normalized.split("/").includes("..")) {
    throw new Error(
      `Unsafe plan file "${file}"; expected raw/<kebab-or-snake-name>.html|json|txt|xml`,
    );
  }
  const target = resolve("raw", normalized.slice("raw/".length));
  const root = resolve("raw");
  const rel = relative(root, target);
  if (rel === "" || rel.startsWith("..") || isAbsolute(rel) || rel.includes(sep)) {
    throw new Error(`Plan file escapes raw/: ${file}`);
  }
}

function validateUrl(raw: string): URL {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`Invalid URL: ${raw}`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`Only http/https URLs are allowed: ${raw}`);
  }
  if (url.username || url.password) {
    throw new Error(`URL must not contain credentials: ${raw}`);
  }
  const lowerPath = url.pathname.toLowerCase();
  const blocked = ["/login", "/signin", "/wp-admin", "/wp-login", "/logout"];
  if (blocked.some((pattern) => lowerPath.includes(pattern))) {
    throw new Error(`Refusing login or private endpoint in plan: ${raw}`);
  }
  if (url.searchParams.has("password") || url.searchParams.has("token")) {
    throw new Error(`Refusing credential-like query parameter in plan: ${raw}`);
  }
  return url;
}

async function loadPlan(path: string, maxSources: number): Promise<CapturePlan> {
  let raw: string;
  try {
    raw = await readFile(path, "utf-8");
  } catch {
    throw new Error(`Cannot read plan: ${path}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(`Invalid JSON in plan: ${path}`);
  }
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("Plan root must be a JSON object");
  }
  const root = parsed as Record<string, unknown>;
  const sourcesValue = root["sources"];
  if (!Array.isArray(sourcesValue) || sourcesValue.length === 0) {
    throw new Error("Plan must contain a non-empty sources array");
  }
  if (sourcesValue.length > maxSources) {
    throw new Error(
      `Plan has ${sourcesValue.length} sources; limit is ${maxSources}. Split into smaller targeted plans instead of crawling.`,
    );
  }

  const seenIds = new Set<string>();
  const seenFiles = new Set<string>();
  const seenUrls = new Set<string>();
  const sources: SourcePlanEntry[] = [];

  for (const [index, entry] of sourcesValue.entries()) {
    if (typeof entry !== "object" || entry === null) {
      throw new Error(`sources[${index}] must be an object`);
    }
    const obj = entry as Record<string, unknown>;
    const id = obj["id"];
    const url = obj["url"];
    const file = obj["file"];
    const note = obj["note"];
    if (typeof id !== "string" || !ID_RE.test(id)) {
      throw new Error(`sources[${index}].id must be kebab-case`);
    }
    if (typeof url !== "string") {
      throw new Error(`sources[${index}].url must be a string`);
    }
    validateUrl(url);
    if (typeof file !== "string" || file.trim() === "") {
      throw new Error(`sources[${index}].file must be a string`);
    }
    assertSafeRelativeFile(file);
    if (seenIds.has(id)) throw new Error(`Duplicate source id: ${id}`);
    if (seenFiles.has(file)) throw new Error(`Duplicate source file: ${file}`);
    if (seenUrls.has(url)) throw new Error(`Duplicate source URL: ${url}`);
    seenIds.add(id);
    seenFiles.add(file);
    seenUrls.add(url);
    const source: SourcePlanEntry = { id, url, file };
    if (typeof note === "string" && note.trim() !== "") source.note = note;
    sources.push(source);
  }

  const plan: CapturePlan = { sources };
  const snapshotId = root["snapshotId"];
  const policy = root["policy"];
  const note = root["note"];
  if (typeof snapshotId === "string" && snapshotId.trim() !== "") {
    plan.snapshotId = snapshotId;
  }
  if (typeof policy === "string" && policy.trim() !== "") {
    plan.policy = policy;
  }
  if (typeof note === "string" && note.trim() !== "") {
    plan.note = note;
  }
  return plan;
}

async function exists(path: string): Promise<boolean> {
  try {
    await access(path, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function fetchSource(url: string, timeoutMs: number): Promise<FetchResult> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/json;q=0.9,*/*;q=0.1",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Request failed for ${url}: ${message}`);
  }
  if (!response.ok) {
    throw new Error(`Request returned HTTP ${response.status} for ${url}`);
  }
  const buffer = await response.arrayBuffer();
  return { response, bytes: new Uint8Array(buffer) };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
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
  outDir: string,
  sources: ManifestSource[],
): Promise<number> {
  const wordpressFiles = sources
    .filter((source) => /^wordpress-pages-\d+$/.test(source.id))
    .map((source) => resolve(outDir, source.file));
  if (wordpressFiles.length === 0) return 0;

  const pages: WordPressPage[] = [];
  for (const file of wordpressFiles) {
    const parsed: unknown = JSON.parse(await readFile(file, "utf-8"));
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

  const indexPath = resolve(outDir, "wordpress-pages-index.json");
  await writeFile(indexPath, `${JSON.stringify(index, null, 2)}\n`, "utf-8");
  return index.length;
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  const plan = await loadPlan(options.planPath, options.maxSources);
  const manifestPath = resolve(options.outDir, "manifest.json");

  if (!options.dryRun && !options.force && (await exists(manifestPath))) {
    throw new Error(
      `Manifest already exists: ${manifestPath}. Use a new date or pass --force to overwrite.`,
    );
  }

  console.log(`Snapshot date: ${options.date}`);
  console.log(`Plan: ${options.planPath}`);
  console.log(`Output: ${options.outDir}`);
  console.log(`Sources: ${plan.sources.length} (max ${options.maxSources})`);

  if (options.dryRun) {
    for (const source of plan.sources) {
      console.log(`DRY ${source.id} ${source.url} -> ${source.file}`);
    }
    return;
  }

  const rawDir = resolve(options.outDir, "raw");
  await mkdir(rawDir, { recursive: true });

  const sources: ManifestSource[] = [];
  for (const [index, source] of plan.sources.entries()) {
    const url = validateUrl(source.url);
    const { response, bytes } = await fetchSource(url.toString(), options.timeoutMs);
    const buffer = Buffer.from(bytes);
    const hash = createHash("sha256").update(buffer).digest("hex");
    const target = resolve(options.outDir, source.file);
    await mkdir(resolve(target, ".."), { recursive: true });
    await writeFile(target, buffer);

    const entry: ManifestSource = {
      id: source.id,
      url: source.url,
      finalUrl: response.url || source.url,
      httpStatus: response.status,
      contentType: response.headers.get("content-type") ?? "",
      fetchedAt: nowInJakarta(),
      bytes: buffer.byteLength,
      sha256: hash,
      file: source.file,
    };
    if (source.note !== undefined) entry.note = source.note;
    sources.push(entry);
    console.log(
      `OK  ${source.id} status=${entry.httpStatus} bytes=${entry.bytes} sha256=${hash.slice(0, 12)} ${source.file}`,
    );

    if (index < plan.sources.length - 1 && options.delayMs > 0) {
      await sleep(options.delayMs);
    }
  }

  const manifest: Manifest = {
    snapshotId: plan.snapshotId ?? `polinema-site-${options.date}`,
    retrievedAt: options.date,
    timezone: "Asia/Jakarta",
    policy: plan.policy ?? DEFAULT_POLICY,
    sources,
    note: plan.note ?? DEFAULT_NOTE,
  };
  await writeFile(
    manifestPath,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf-8",
  );

  const indexed = await deriveWordPressPageIndex(options.outDir, sources);
  if (indexed > 0) {
    console.log(`Derived wordpress-pages-index.json: ${indexed} pages`);
  }
  console.log(`Wrote ${manifestPath}`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`capture-polinema-snapshot: ${message}`);
  process.exit(1);
});
