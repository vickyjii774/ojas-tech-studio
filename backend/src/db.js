import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
const here=path.dirname(fileURLToPath(import.meta.url));
const dataDir=path.resolve(process.env.DATA_DIR||path.join(here,"../data"));
const dataFile=path.join(dataDir,"db.json");
const defaults={adminUsers:[],services:[],projects:[],testimonials:[],insights:[],inquiries:[],team:[],siteSettings:[],outboundEmails:[]};
let writeQueue=Promise.resolve();
async function ensureStore(){await fs.mkdir(dataDir,{recursive:true});try{await fs.access(dataFile)}catch{await fs.writeFile(dataFile,JSON.stringify(defaults,null,2)+"\n","utf8")}}
export async function readStore(){await ensureStore();return {...defaults,...JSON.parse(await fs.readFile(dataFile,"utf8"))}}
export async function writeStore(data){const task=writeQueue.then(async()=>{await ensureStore();const temp=dataFile+".tmp";await fs.writeFile(temp,JSON.stringify(data,null,2)+"\n","utf8");await fs.rename(temp,dataFile)});writeQueue=task.catch(()=>{});await task;return data}
export const makeId=()=>randomUUID();
export const timestamp=()=>new Date().toISOString();
