import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(process.env.DATA_DIR || path.join(here, "../data"));
const dataFile = path.join(dataDir, "db.json");

const defaults = {
  adminUsers: [],
  services: [],
  projects: [],
  testimonials: [],
  insights: [],
  inquiries: [],
  siteSettings: []
};

let writeQueue = Promise.resolve();

async function ensureStore() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, JSON.stringify(defaults, null, 2) + "\n", "utf8");
  }
}

export async function readStore() {
  await ensureStore();
  const raw = await fs.readFile(dataFile, "utf8");
  const parsed = JSON.parse(raw);
  return { ...defaults, ...parsed };
}

export async function writeStore(data) {
  const task = writeQueue.then(async () => {
    await ensureStore();
    const tempFile = dataFile + ".tmp";
    await fs.writeFile(tempFile, JSON.stringify(data, null, 2) + "\n", "utf8");
    await fs.rename(tempFile, dataFile);
  });
  writeQueue = task.catch(() => {});
  await task;
  return data;
}

export function makeId() {
  return randomUUID();
}

export function timestamp() {
  return new Date().toISOString();
}
