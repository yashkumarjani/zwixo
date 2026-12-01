// FILE: lib/membersFileStore.ts
import { promises as fs } from "fs";
import path from "path";
import type { MemberRecord } from "../types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE_PATH = path.join(DATA_DIR, "members.json");

/** Restricts local file persistence APIs strictly to local development mode. */
export function isLocalDevAllowed(): boolean {
  return process.env.NODE_ENV === "development";
}

async function ensureDataFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE_PATH);
  } catch {
    await fs.writeFile(DATA_FILE_PATH, "[]\n", "utf8");
  }
}

/** Reads all member records from the git-ignored local data/members.json file. */
export async function readMembersFromDisk(): Promise<MemberRecord[]> {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE_PATH, "utf8");
  const trimmed = raw.trim();
  if (!trimmed) return [];

  const parsed: unknown = JSON.parse(trimmed);
  if (!Array.isArray(parsed)) {
    throw new Error("Invalid members.json format: expected a JSON array.");
  }
  return parsed as MemberRecord[];
}

/** Atomically writes member records back to data/members.json. */
export async function writeMembersToDisk(members: MemberRecord[]): Promise<void> {
  await ensureDataFile();
  const tempPath = `${DATA_FILE_PATH}.tmp`;
  await fs.writeFile(tempPath, `${JSON.stringify(members, null, 2)}\n`, "utf8");
  await fs.rename(tempPath, DATA_FILE_PATH);
}
