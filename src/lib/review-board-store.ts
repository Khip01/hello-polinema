/**
 * Storage for the review board decisions.
 *
 * The web app writes only inside `reviews/`. `data.json` is never written here.
 * Every write is atomic: the content goes to a temporary file in the same
 * folder and is then renamed over the target, so a crash cannot leave a
 * half-written file. A timestamped backup is kept before each overwrite.
 *
 * Backups live in `reviews/backups/` and are not tracked by git, because they
 * are safety copies, not research data.
 */

import { mkdir, readFile, rename, writeFile, readdir, stat, copyFile, unlink } from "node:fs/promises";
import { join } from "node:path";

export type BoardChoice = "Gen" | string;

export type BoardItemDecision = {
  item_id: string;
  chosen_source: BoardChoice;
  chosen_reviewer: string | null;
  decision: string;
  final_text: string;
  final_label: string;
  final_group: string;
  final_confusable_with: string | null;
  reason: string;
  human_note: string;
};

export type BoardDecisionsFile = {
  dataset_version: string;
  batch: string;
  collected_at: string;
  status: "complete" | "incomplete";
  all_items_reviewed: boolean;
  pending_item_ids: string[];
  reviewers: { code: string; reviewer: string; file: string }[];
  summary: Record<string, number>;
  decisions: BoardItemDecision[];
};

/** Write a file atomically through a temporary file in the same folder. */
export async function writeFileAtomic(path: string, content: string): Promise<void> {
  const directory = path.slice(0, path.lastIndexOf("/")) || ".";
  await mkdir(directory, { recursive: true });
  const temporary = join(directory, `.${path.slice(path.lastIndexOf("/") + 1)}.${process.pid}.tmp`);
  await writeFile(temporary, content, "utf8");
  await rename(temporary, path);
}

/**
 * Keep one backup of a file before it is overwritten.
 * Backups go into a `backups/` subfolder so they stay out of git.
 */
export async function backupFile(path: string, stamp: string): Promise<void> {
  try {
    await stat(path);
  } catch {
    return;
  }
  const directory = path.slice(0, path.lastIndexOf("/")) || ".";
  const name = path.slice(path.lastIndexOf("/") + 1);
  const backupDirectory = join(directory, "backups");
  await mkdir(backupDirectory, { recursive: true });
  await copyFile(path, join(backupDirectory, `${name}.${stamp}.bak`));
}

/** Remove old backups, keeping the newest ones. */
export async function pruneBackups(directory: string, keep = 50): Promise<void> {
  const backupDirectory = join(directory, "backups");
  let entries: string[];
  try {
    entries = await readdir(backupDirectory);
  } catch {
    return;
  }
  const backups = entries.filter((name) => name.endsWith(".bak")).sort();
  for (const name of backups.slice(0, Math.max(0, backups.length - keep))) {
    await unlink(join(backupDirectory, name)).catch(() => undefined);
  }
}

/** Read a JSON file, returning null when it does not exist. */
export async function readJsonIfExists<T>(path: string): Promise<T | null> {
  try {
    return JSON.parse(await readFile(path, "utf8")) as T;
  } catch {
    return null;
  }
}

/** Timestamp used in backup names, safe for a filename. */
export function backupStamp(): string {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

/**
 * A batch that the researcher already validated is locked by default so the
 * recorded history is not overwritten by accident. The researcher can unlock
 * it explicitly; that choice is stored next to the decisions, not in
 * `data.json`, so the dataset metadata is never rewritten by the app.
 */
export type BoardAccessFile = {
  unlocked: boolean;
  updated_at: string;
};

export async function readBoardUnlocked(reviewsDir: string): Promise<boolean> {
  const data = await readJsonIfExists<BoardAccessFile>(join(reviewsDir, "board-access.json"));
  return data?.unlocked === true;
}

export async function writeBoardUnlocked(reviewsDir: string, unlocked: boolean): Promise<void> {
  const path = join(reviewsDir, "board-access.json");
  await backupFile(path, backupStamp());
  await writeFileAtomic(
    path,
    `${JSON.stringify({ unlocked, updated_at: new Date().toISOString() }, null, 2)}\n`,
  );
}
