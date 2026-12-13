import { Injectable } from "@nestjs/common";
import * as fs from "node:fs/promises";
import * as path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const defaults = { adminUsers: [], services: [], projects: [], testimonials: [], insights: [], inquiries: [], team: [], siteSettings: [], outboundEmails: [] };
@Injectable()
export class StorageService {
  private readonly dir = path.resolve(process.env.DATA_DIR || path.join(here, "../../data"));
  private readonly file = path.join(this.dir, "db.json");
  private queue: Promise<unknown> = Promise.resolve();
  async read(): Promise<any> {
    await fs.mkdir(this.dir, { recursive: true });
    try { await fs.access(this.file); } catch { await fs.writeFile(this.file, JSON.stringify(defaults, null, 2) + "\n"); }
    return { ...defaults, ...JSON.parse(await fs.readFile(this.file, "utf8")) };
  }
  async write(data: any): Promise<any> {
    const task = this.queue.then(async () => {
      await fs.mkdir(this.dir, { recursive: true });
      const temp = this.file + ".tmp";
      await fs.writeFile(temp, JSON.stringify(data, null, 2) + "\n");
      await fs.rename(temp, this.file);
    });
    this.queue = task.catch(() => undefined);
    await task;
    return data;
  }
  id() { return randomUUID(); }
  now() { return new Date().toISOString(); }
}
