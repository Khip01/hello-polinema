/**
 * Verify snapshot-based knowledge provenance.
 *
 * Run: npm run verify:provenance
 *
 * Hard checks:
 * - knowledge/manifest.json checkpoint exists and matches actual files
 * - active snapshot is complete and all raw file hashes match manifest
 * - every knowledge item has valid snapshotRefs matching the active snapshot
 * - every knowledge and candidate source exists in the central catalog and
 *   the active snapshot
 * - checkpoint counts match the actual knowledge tree
 */
import { readFile } from "node:fs/promises";
import { basename, dirname, isAbsolute, join, resolve } from "node:path";
import {
  DEFAULT_CANDIDATES_DIR,
  DEFAULT_CATALOG_PATH,
  DEFAULT_KNOWLEDGE_DIR,
  DEFAULT_SNAPSHOTS_ROOT,
  ROOT,
  auditProvenanceForSnapshot,
  isRecord,
  resolveFromRoot,
  sha256Hex,
  stringValue,
  toRepoRelative,
} from "./lib/knowledge-provenance.ts";

function envPath(name: string, fallback: string): string {
  const value = process.env[name];
  if (value === undefined || value.trim() === "") return fallback;
  return isAbsolute(value) ? value : resolveFromRoot(value);
}

function requireString(
  errors: string[],
  obj: Record<string, unknown>,
  key: string,
  label: string,
): string {
  const value = stringValue(obj[key]).trim();
  if (value === "") errors.push(`${label}.${key} is required`);
  return value;
}

async function main(): Promise<void> {
  const knowledgeDir = envPath("KNOWLEDGE_DIR", DEFAULT_KNOWLEDGE_DIR);
  const candidatesDir = envPath("CANDIDATES_DIR", DEFAULT_CANDIDATES_DIR);
  const catalogPath = envPath("CATALOG_PATH", DEFAULT_CATALOG_PATH);
  const snapshotsRoot = envPath("SNAPSHOTS_ROOT", DEFAULT_SNAPSHOTS_ROOT);
  const checkpointPath = join(knowledgeDir, "manifest.json");
  const errors: string[] = [];

  let checkpointBuffer: Buffer;
  try {
    checkpointBuffer = await readFile(checkpointPath);
  } catch {
    console.error(`FAIL knowledge manifest not found: ${checkpointPath}`);
    process.exit(1);
  }

  let raw: unknown;
  try {
    raw = JSON.parse(checkpointBuffer.toString("utf8"));
  } catch {
    console.error(`FAIL knowledge manifest is not valid JSON: ${checkpointPath}`);
    process.exit(1);
  }
  if (!isRecord(raw)) {
    console.error(`FAIL knowledge manifest root is not an object: ${checkpointPath}`);
    process.exit(1);
  }

  if (raw["schemaVersion"] !== 1) {
    errors.push("knowledge/manifest.json schemaVersion must be 1");
  }
  requireString(errors, raw, "updatedAt", "manifest");

  const currentSnapshot = isRecord(raw["currentSnapshot"])
    ? raw["currentSnapshot"]
    : null;
  const catalogUsed = isRecord(raw["catalogUsed"]) ? raw["catalogUsed"] : null;
  const knowledgeState = isRecord(raw["knowledgeState"])
    ? raw["knowledgeState"]
    : null;
  const lastUpdate = isRecord(raw["lastUpdate"]) ? raw["lastUpdate"] : null;
  if (!currentSnapshot) errors.push("manifest.currentSnapshot must be an object");
  if (!catalogUsed) errors.push("manifest.catalogUsed must be an object");
  if (!knowledgeState) errors.push("manifest.knowledgeState must be an object");
  if (!lastUpdate) errors.push("manifest.lastUpdate must be an object");

  const snapshotId = currentSnapshot
    ? requireString(errors, currentSnapshot, "snapshotId", "currentSnapshot")
    : "";
  const snapshotPath = currentSnapshot
    ? requireString(errors, currentSnapshot, "snapshotPath", "currentSnapshot")
    : "";
  const capturedAt = currentSnapshot
    ? requireString(errors, currentSnapshot, "capturedAt", "currentSnapshot")
    : "";
  const manifestPathRaw = currentSnapshot
    ? requireString(errors, currentSnapshot, "manifestPath", "currentSnapshot")
    : "";
  const manifestShaExpected = currentSnapshot
    ? requireString(errors, currentSnapshot, "manifestSha256", "currentSnapshot")
    : "";

  const catalogPathRaw = catalogUsed
    ? requireString(errors, catalogUsed, "path", "catalogUsed")
    : "";
  const catalogShaExpected = catalogUsed
    ? requireString(errors, catalogUsed, "sha256", "catalogUsed")
    : "";
  const catalogVersionExpected = catalogUsed
    ? requireString(errors, catalogUsed, "catalogVersion", "catalogUsed")
    : "";
  const catalogSourceCountExpected =
    catalogUsed && typeof catalogUsed["sourceCount"] === "number"
      ? catalogUsed["sourceCount"]
      : -1;
  if (catalogSourceCountExpected < 0) {
    errors.push("catalogUsed.sourceCount must be a number");
  }

  if (manifestPathRaw !== "") {
    const resolvedManifest = resolve(ROOT, manifestPathRaw);
    if (isAbsolute(manifestPathRaw) || toRepoRelative(resolvedManifest) === null) {
      errors.push(
        `currentSnapshot.manifestPath must be repo-relative: ${manifestPathRaw}`,
      );
    }
    try {
      const actualManifestSha = sha256Hex(await readFile(resolvedManifest));
      if (actualManifestSha !== manifestShaExpected) {
        errors.push(
          "currentSnapshot.manifestSha256 does not match the actual snapshot manifest",
        );
      }
      const resolvedSnapshotDir = dirname(resolvedManifest);
      if (basename(resolvedSnapshotDir) !== snapshotId) {
        errors.push(
          `snapshot manifest directory name ${basename(resolvedSnapshotDir)} does not match snapshotId ${snapshotId}`,
        );
      }
    } catch {
      errors.push(`Snapshot manifest file not found: ${resolvedManifest}`);
    }
  }

  if (snapshotId === "") {
    for (const error of errors) console.error(`FAIL ${error}`);
    process.exit(1);
  }

  const audit = await auditProvenanceForSnapshot({
    knowledgeDir,
    candidatesDir,
    catalogPath,
    snapshotsRoot,
    snapshotId,
  });
  errors.push(...audit.errors);

  if (audit.snapshotPath !== snapshotPath) {
    errors.push(
      `currentSnapshot.snapshotPath mismatch: manifest ${snapshotPath}, actual ${audit.snapshotPath}`,
    );
  }
  if (audit.snapshotCapturedAt !== capturedAt) {
    errors.push(
      `currentSnapshot.capturedAt mismatch: manifest ${capturedAt}, snapshot ${audit.snapshotCapturedAt}`,
    );
  }
  if (audit.snapshotManifestPath !== manifestPathRaw) {
    errors.push(
      `currentSnapshot.manifestPath mismatch: manifest ${manifestPathRaw}, actual ${audit.snapshotManifestPath}`,
    );
  }
  if (audit.snapshotManifestSha256 !== manifestShaExpected) {
    errors.push("currentSnapshot.manifestSha256 mismatch with audited snapshot");
  }
  if (audit.catalogUsedPath !== catalogPathRaw) {
    errors.push(
      `catalogUsed.path mismatch: manifest ${catalogPathRaw}, actual ${audit.catalogUsedPath}`,
    );
  }
  if (audit.catalogUsedSha256 !== catalogShaExpected) {
    errors.push("catalogUsed.sha256 mismatch with snapshot catalog");
  }
  if (audit.catalogVersion !== catalogVersionExpected) {
    errors.push(
      `catalogUsed.catalogVersion mismatch: manifest ${catalogVersionExpected}, snapshot ${audit.catalogVersion}`,
    );
  }
  if (audit.catalogSourceCount !== catalogSourceCountExpected) {
    errors.push(
      `catalogUsed.sourceCount mismatch: manifest ${catalogSourceCountExpected}, snapshot ${audit.catalogSourceCount}`,
    );
  }

  if (knowledgeState) {
    const expected: Array<[string, number, number]> = [
      ["itemCount", knowledgeState["itemCount"] as number, audit.knowledgeItems],
      [
        "topicFolderCount",
        knowledgeState["topicFolderCount"] as number,
        audit.topicFolderCount,
      ],
      [
        "uniqueSourceCount",
        knowledgeState["uniqueSourceCount"] as number,
        audit.uniqueSourceCount,
      ],
    ];
    for (const [key, actualValue, expectedValue] of expected) {
      if (
        typeof actualValue !== "number" ||
        actualValue !== expectedValue
      ) {
        errors.push(
          `knowledgeState.${key} mismatch: manifest ${String(actualValue)}, actual ${expectedValue}`,
        );
      }
    }
    const refCoverage = isRecord(knowledgeState["snapshotRefCoverage"])
      ? knowledgeState["snapshotRefCoverage"]
      : null;
    const catCoverage = isRecord(knowledgeState["catalogCoverage"])
      ? knowledgeState["catalogCoverage"]
      : null;
    if (!refCoverage) {
      errors.push("knowledgeState.snapshotRefCoverage must be an object");
    } else {
      if (refCoverage["covered"] !== audit.snapshotCoverage.covered) {
        errors.push(
          `snapshotRefCoverage.covered mismatch: manifest ${String(refCoverage["covered"])}, actual ${audit.snapshotCoverage.covered}`,
        );
      }
      if (refCoverage["missing"] !== audit.snapshotCoverage.missing) {
        errors.push(
          `snapshotRefCoverage.missing mismatch: manifest ${String(refCoverage["missing"])}, actual ${audit.snapshotCoverage.missing}`,
        );
      }
      if (audit.snapshotCoverage.missing !== 0) {
        errors.push(
          `Snapshot provenance coverage incomplete: ${audit.snapshotCoverage.missing} knowledge items missing valid snapshotRefs`,
        );
      }
    }
    if (!catCoverage) {
      errors.push("knowledgeState.catalogCoverage must be an object");
    } else {
      if (catCoverage["covered"] !== audit.catalogCoverage.covered) {
        errors.push(
          `catalogCoverage.covered mismatch: manifest ${String(catCoverage["covered"])}, actual ${audit.catalogCoverage.covered}`,
        );
      }
      if (catCoverage["missing"] !== audit.catalogCoverage.missing) {
        errors.push(
          `catalogCoverage.missing mismatch: manifest ${String(catCoverage["missing"])}, actual ${audit.catalogCoverage.missing}`,
        );
      }
      if (audit.catalogCoverage.missing !== 0) {
        errors.push(
          `Catalog coverage incomplete: ${audit.catalogCoverage.missing} knowledge items missing source in central catalog`,
        );
      }
    }
  }

  if (lastUpdate) {
    if (lastUpdate["humanApproved"] !== true) {
      errors.push("lastUpdate.humanApproved must be true");
    }
    if (stringValue(lastUpdate["appliedBy"]).trim() === "") {
      errors.push("lastUpdate.appliedBy is required");
    }
    if (!Array.isArray(lastUpdate["changedIds"])) {
      errors.push("lastUpdate.changedIds must be an array");
    }
  }

  if (stringValue(raw["updatedAt"]).trim() === "") {
    errors.push("manifest.updatedAt is required");
  }

  console.log("Knowledge provenance audit");
  console.log(`Knowledge dir: ${knowledgeDir}`);
  console.log(`Active snapshot: ${snapshotId}`);
  console.log(
    `Items: ${audit.knowledgeItems}, unique sources: ${audit.uniqueSourceCount}, topic folders: ${audit.topicFolderCount}`,
  );
  console.log(
    `Candidates: ${audit.candidateItems}, snapshot-covered: ${audit.candidateSnapshotCovered}, missing: ${audit.candidateSnapshotMissing}`,
  );
  console.log(
    `Snapshot refs: covered ${audit.snapshotCoverage.covered}, missing ${audit.snapshotCoverage.missing}`,
  );
  console.log(
    `Catalog coverage: covered ${audit.catalogCoverage.covered}, missing ${audit.catalogCoverage.missing}`,
  );

  if (errors.length > 0) {
    console.log("");
    console.log(`FAIL ${errors.length} provenance issue(s):`);
    for (const error of errors.slice(0, 80)) console.log(`- ${error}`);
    if (errors.length > 80) {
      console.log(`- ... and ${errors.length - 80} more`);
    }
    process.exit(1);
  }

  console.log("");
  console.log("PASS knowledge provenance audit.");
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`verify-knowledge-provenance: ${message}`);
  process.exit(1);
});
