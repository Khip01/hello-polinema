/**
 * Regenerate knowledge/manifest.json deterministically after approved
 * knowledge changes. Refuses to write unless the candidate/current provenance
 * audit passes and --approved is supplied.
 *
 * Usage:
 *   node scripts/build-knowledge-manifest.ts --snapshot-id <id> --approved
 *   node scripts/build-knowledge-manifest.ts --approved
 */
import { access, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";
import {
  DEFAULT_CANDIDATES_DIR,
  DEFAULT_CATALOG_PATH,
  DEFAULT_KNOWLEDGE_DIR,
  DEFAULT_SNAPSHOTS_ROOT,
  ROOT,
  SNAPSHOT_ID_RE,
  auditProvenanceForSnapshot,
  isRecord,
  resolveFromRoot,
  stringValue,
  toRepoRelative,
} from "./lib/knowledge-provenance.ts";

type Options = {
  snapshotId: string | null;
  approved: boolean;
  changedIds: string[] | null;
};

function usage(): string {
  return [
    "Usage: node scripts/build-knowledge-manifest.ts [options]",
    "",
    "Options:",
    "  --snapshot-id ID     Snapshot to mark as applied (default: existing checkpoint)",
    "  --approved           Confirm researcher approval before writing manifest",
    "  --changed-ids A,B    Comma-separated item IDs for lastUpdate.changedIds",
    "  --help               Show this help",
  ].join("\n");
}

function parseArgs(argv: string[]): Options {
  let snapshotId: string | null = null;
  let approved = false;
  let changedIds: string[] | null = null;
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === undefined) continue;
    if (arg === "--help" || arg === "-h") {
      console.log(usage());
      process.exit(0);
    }
    if (arg === "--approved") {
      approved = true;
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
      case "--snapshot-id":
        snapshotId = takeValue();
        break;
      case "--changed-ids":
        changedIds = takeValue()
          .split(",")
          .map((id) => id.trim())
          .filter((id) => id !== "");
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }
  return { snapshotId, approved, changedIds };
}

function envPath(name: string, fallback: string): string {
  const value = process.env[name];
  if (value === undefined || value.trim() === "") return fallback;
  return isAbsolute(value) ? value : resolveFromRoot(value);
}

function nowIsoJakarta(): string {
  const shifted = new Date(Date.now() + 7 * 60 * 60 * 1000);
  return `${shifted.toISOString().slice(0, 23)}+07:00`;
}

async function readExistingSnapshotId(knowledgeDir: string): Promise<string | null> {
  try {
    const raw: unknown = JSON.parse(
      await readFile(join(knowledgeDir, "manifest.json"), "utf8"),
    );
    if (!isRecord(raw)) return null;
    const current = raw["currentSnapshot"];
    if (!isRecord(current)) return null;
    const id = stringValue(current["snapshotId"]).trim();
    return id === "" ? null : id;
  } catch {
    return null;
  }
}

async function exists(path: string): Promise<boolean> {
  try {
    await access(path, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  const knowledgeDir = envPath("KNOWLEDGE_DIR", DEFAULT_KNOWLEDGE_DIR);
  const candidatesDir = envPath("CANDIDATES_DIR", DEFAULT_CANDIDATES_DIR);
  const catalogPath = envPath("CATALOG_PATH", DEFAULT_CATALOG_PATH);
  const snapshotsRoot = envPath("SNAPSHOTS_ROOT", DEFAULT_SNAPSHOTS_ROOT);

  const snapshotId =
    options.snapshotId ?? (await readExistingSnapshotId(knowledgeDir));
  if (snapshotId === null || snapshotId === "") {
    throw new Error(
      "No snapshot selected. Pass --snapshot-id <id> on the first run.",
    );
  }
  if (!SNAPSHOT_ID_RE.test(snapshotId)) {
    throw new Error(
      `Invalid snapshot ID "${snapshotId}"; expected YYYY-MM-DDTHH-mm-ss.SSS+0700`,
    );
  }
  if (!options.approved) {
    throw new Error(
      "Refusing to write knowledge/manifest.json without --approved after explicit researcher approval.",
    );
  }

  const audit = await auditProvenanceForSnapshot({
    knowledgeDir,
    candidatesDir,
    catalogPath,
    snapshotsRoot,
    snapshotId,
  });
  if (audit.errors.length > 0) {
    console.error(`Provenance audit FAILED (${audit.errors.length} issues):`);
    for (const error of audit.errors.slice(0, 80)) console.error(`- ${error}`);
    if (audit.errors.length > 80) {
      console.error(`- ... and ${audit.errors.length - 80} more`);
    }
    process.exit(1);
  }

  const snapshotManifestPath = audit.snapshotManifestPath;
  const catalogUsedPath = audit.catalogUsedPath;
  if (
    isAbsolute(snapshotManifestPath) ||
    toRepoRelative(resolve(ROOT, snapshotManifestPath)) === null ||
    isAbsolute(catalogUsedPath) ||
    toRepoRelative(resolve(ROOT, catalogUsedPath)) === null
  ) {
    throw new Error("Snapshot and catalog paths must be inside the repository");
  }

  const promptPath = join(snapshotsRoot, snapshotId, "next-prompt.md");
  if (!(await exists(promptPath))) {
    throw new Error(`Next prompt file not found: ${promptPath}`);
  }
  const promptRelative = toRepoRelative(promptPath);
  if (promptRelative === null) {
    throw new Error(`Prompt path must be inside the repository: ${promptPath}`);
  }

  const changedIds = options.changedIds ?? audit.appliedItemIds;
  const manifest = {
    schemaVersion: 1,
    updatedAt: nowIsoJakarta(),
    currentSnapshot: {
      snapshotId: audit.snapshotId,
      snapshotPath: audit.snapshotPath,
      capturedAt: audit.snapshotCapturedAt,
      manifestPath: audit.snapshotManifestPath,
      manifestSha256: audit.snapshotManifestSha256,
    },
    catalogUsed: {
      path: audit.catalogUsedPath,
      sha256: audit.catalogUsedSha256,
      catalogVersion: audit.catalogVersion,
      sourceCount: audit.catalogSourceCount,
    },
    knowledgeState: {
      itemCount: audit.knowledgeItems,
      topicFolderCount: audit.topicFolderCount,
      uniqueSourceCount: audit.uniqueSourceCount,
      snapshotRefCoverage: audit.snapshotCoverage,
      catalogCoverage: audit.catalogCoverage,
    },
    lastUpdate: {
      appliedBy: "knowledge-collection",
      changedIds,
      humanApproved: true,
      promptPath: promptRelative,
    },
  };

  const outputPath = join(knowledgeDir, "manifest.json");
  await writeFile(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(`Wrote ${outputPath}`);
  console.log(
    `Snapshot: ${audit.snapshotId}, items: ${audit.knowledgeItems}, unique sources: ${audit.uniqueSourceCount}`,
  );
  console.log(
    `Snapshot coverage: ${audit.snapshotCoverage.covered}/${audit.knowledgeItems}, catalog coverage: ${audit.catalogCoverage.covered}/${audit.knowledgeItems}`,
  );
  console.log(`Changed IDs: ${changedIds.length}`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`build-knowledge-manifest: ${message}`);
  process.exit(1);
});
