"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Check, ChevronRight, Download,
  CircleDollarSign, FileText, FolderKanban, Globe2, LayoutDashboard, Lock,
  LockKeyhole, Mail, MessageSquareQuote, Pencil, Plus, Search, Settings2,
  ShieldCheck, Trash2, UnlockKeyhole, Users, Wallet, X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type RecordItem = { id: string; locked?: boolean; createdAt?: string; updatedAt?: string; [key: string]: any };
type Change = { id: string; action: string; section: string; title: string; detail: string; at: string };
type Field = { key: string; label: string; type?: "text" | "email" | "tel" | "url" | "number" | "date" | "textarea"; required?: boolean; placeholder?: string };
type Section = { id: string; label: string; icon: LucideIcon; fields?: Field[]; nameKey?: string };

const DATA_KEY = "ojas-admin-content-v2";
const CHANGE_KEY = "ojas-admin-change-log-v2";
const LOCK_KEY = "ojas-admin-lock-v1";

const sections: Section[] = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "teams", label: "Teams", icon: Users, nameKey: "name", fields: [
    { key: "name", label: "Name", required: true }, { key: "role", label: "Position / role", required: true }, { key: "team", label: "Team" },
    { key: "email", label: "Email", type: "email" }, { key: "phone", label: "Phone", type: "tel" }, { key: "photo", label: "Photo URL", type: "url" }, { key: "linkedin", label: "LinkedIn" },
    { key: "instagram", label: "Instagram" }, { key: "portfolio", label: "Portfolio / GitHub" }, { key: "notes", label: "Notes", type: "textarea" },
  ] },
  { id: "clients", label: "Clients", icon: BriefcaseBusiness, nameKey: "company", fields: [
    { key: "company", label: "Company", required: true }, { key: "contact", label: "Contact person", required: true }, { key: "position", label: "Contact position" },
    { key: "email", label: "Email", type: "email" }, { key: "phone", label: "Phone", type: "tel" }, { key: "website", label: "Company website", type: "url" }, { key: "logo", label: "Company logo URL", type: "url" },
    { key: "status", label: "Relationship status" }, { key: "notes", label: "Notes", type: "textarea" },
  ] },
  { id: "projects", label: "Our projects", icon: FolderKanban, nameKey: "name", fields: [
    { key: "name", label: "Project name", required: true }, { key: "client", label: "Client" }, { key: "service", label: "Service" },
    { key: "status", label: "Project status" }, { key: "budget", label: "Budget (NPR)", type: "number" }, { key: "due", label: "Target date", type: "date" },
    { key: "coverImage", label: "Cover image URL", type: "url" }, { key: "description", label: "Project details", type: "textarea" }, { key: "url", label: "Project URL", type: "url" },
  ] },
  { id: "leads", label: "Leads", icon: Activity, nameKey: "company", fields: [
    { key: "company", label: "Company / prospect", required: true }, { key: "contact", label: "Contact person" }, { key: "email", label: "Email", type: "email" },
    { key: "phone", label: "Phone", type: "tel" }, { key: "need", label: "Potential project" }, { key: "source", label: "Lead source" },
    { key: "response", label: "Latest response / follow-up" }, { key: "status", label: "Lead stage" }, { key: "notes", label: "Notes", type: "textarea" },
  ] },
  { id: "finance", label: "Finance / revenue", icon: CircleDollarSign, nameKey: "description", fields: [
    { key: "date", label: "Date", type: "date", required: true }, { key: "type", label: "Type (income, expense, salary, share)", required: true },
    { key: "category", label: "Category", required: true }, { key: "person", label: "Team member / vendor" }, { key: "amount", label: "Amount (NPR)", type: "number", required: true },
    { key: "project", label: "Related project" }, { key: "description", label: "Details", type: "textarea" },
  ] },
  { id: "contact", label: "Contact", icon: Mail, nameKey: "label", fields: [
    { key: "label", label: "Contact detail", required: true }, { key: "value", label: "Value", required: true }, { key: "group", label: "Group (public, social, hours)" },
    { key: "url", label: "Link URL", type: "url" }, { key: "notes", label: "Notes", type: "textarea" },
  ] },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote, nameKey: "client", fields: [
    { key: "client", label: "Client name", required: true }, { key: "role", label: "Role / company" }, { key: "project", label: "Project" },
    { key: "rating", label: "Rating (out of 5)", type: "number" }, { key: "status", label: "Approval / publish status" }, { key: "photo", label: "Client photo URL", type: "url" }, { key: "quote", label: "Testimonial", type: "textarea", required: true },
  ] },
  { id: "inquiries", label: "Inquiries", icon: Mail, nameKey: "sender", fields: [
    { key: "sender", label: "Sender", required: true }, { key: "email", label: "Email", type: "email" }, { key: "phone", label: "Phone", type: "tel" },
    { key: "channel", label: "Channel" }, { key: "subject", label: "Subject" }, { key: "status", label: "Status" }, { key: "message", label: "Message", type: "textarea" },
  ] },
  { id: "reports", label: "Reports & activity", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings2, nameKey: "key", fields: [
    { key: "key", label: "Setting name", required: true }, { key: "value", label: "Setting value", required: true, type: "textarea" },
    { key: "group", label: "Website area" }, { key: "notes", label: "Notes", type: "textarea" },
  ] },
  { id: "services", label: "Services", icon: Globe2, nameKey: "title", fields: [
    { key: "title", label: "Service name", required: true }, { key: "slug", label: "Page slug" }, { key: "status", label: "Status" },
    { key: "description", label: "Description", type: "textarea", required: true }, { key: "details", label: "Service details", type: "textarea" },
  ] },
  { id: "insights", label: "Insights / blog", icon: FileText, nameKey: "title", fields: [
    { key: "title", label: "Article title", required: true }, { key: "slug", label: "Page slug" }, { key: "author", label: "Author" },
    { key: "status", label: "Status" }, { key: "summary", label: "Summary", type: "textarea" }, { key: "content", label: "Article content", type: "textarea" },
  ] },
];

const seed: Record<string, RecordItem[]> = {
  teams: [
    { id: "team-1", name: "Maya Shrestha", role: "Product Designer", team: "Design", email: "maya@example.com", phone: "+977 980-000-0101", linkedin: "linkedin.com/in/maya", instagram: "@maya.design", portfolio: "maya.example.com" },
    { id: "team-2", name: "Rohan Karki", role: "Software Engineer", team: "Engineering", email: "rohan@example.com", phone: "+977 980-000-0102", linkedin: "linkedin.com/in/rohan", portfolio: "github.com/rohan" },
    { id: "team-3", name: "Sanjana Rai", role: "Project Coordinator", team: "Operations", email: "sanjana@example.com", phone: "+977 980-000-0103", linkedin: "linkedin.com/in/sanjana" },
  ],
  clients: [
    { id: "client-1", company: "Morrow Market", contact: "Anika Gurung", position: "Founder", email: "anika@example.com", phone: "+977 980-000-0201", website: "https://morrow.example.com", status: "Active" },
    { id: "client-2", company: "Atlas Flow", contact: "Niraj Thapa", position: "Product Lead", email: "niraj@example.com", phone: "+977 980-000-0202", status: "Active" },
    { id: "client-3", company: "Naya Care", contact: "Sujata K.C.", position: "Director", email: "sujata@example.com", phone: "+977 980-000-0203", status: "Completed" },
  ],
  projects: [
    { id: "project-1", name: "Morrow Market", client: "Morrow Market", service: "E-commerce", status: "In design", budget: 780000, due: "2027-01-18", description: "Storefront, product discovery and checkout." },
    { id: "project-2", name: "Atlas Flow", client: "Atlas Flow", service: "Product design", status: "Development", budget: 1120000, due: "2027-01-30", description: "Workflow dashboard and AI summaries." },
    { id: "project-3", name: "Naya Care", client: "Naya Care", service: "Mobile app", status: "Completed", budget: 940000, due: "2026-12-08", description: "Care discovery and appointment flows." },
  ],
  leads: [
    { id: "lead-1", company: "Aarohi Trading", contact: "Ritesh Bista", email: "ritesh@aarohi.example", phone: "+977 980-000-0301", need: "E-commerce website", source: "Website form", response: "Proposal requested", status: "In discussion" },
    { id: "lead-2", company: "Northstar Health", contact: "Prakriti Shah", email: "prakriti@northstar.example", phone: "+977 980-000-0302", need: "Mobile app and UX", source: "Instagram", response: "Intro message sent", status: "New" },
  ],
  finance: [
    { id: "fin-1", date: "2026-12-12", type: "Income", category: "Project milestone", person: "Morrow Market", amount: 420000, project: "Morrow Market", description: "Design approval milestone" },
    { id: "fin-2", date: "2026-12-10", type: "Expense", category: "Cloud and software", person: "Infrastructure", amount: 78500, project: "Studio overhead", description: "Monthly hosting and tools" },
    { id: "fin-3", date: "2026-12-01", type: "Salary", category: "Monthly salary", person: "Maya Shrestha", amount: 85000, project: "Studio team", description: "December base salary" },
    { id: "fin-4", date: "2026-12-01", type: "Project share", category: "Delivery bonus", person: "Rohan Karki", amount: 18500, project: "Atlas Flow", description: "Milestone delivery share" },
    { id: "fin-5", date: "2026-12-01", type: "Salary", category: "Monthly salary", person: "Rohan Karki", amount: 105000, project: "Studio team", description: "December base salary" },
    { id: "fin-6", date: "2026-12-01", type: "Project share", category: "Delivery bonus", person: "Maya Shrestha", amount: 12000, project: "Morrow Market", description: "Milestone delivery share" },
    { id: "fin-7", date: "2026-12-01", type: "Salary", category: "Monthly salary", person: "Sanjana Rai", amount: 62000, project: "Studio team", description: "December base salary" },
    { id: "fin-8", date: "2026-12-01", type: "Project share", category: "Delivery bonus", person: "Sanjana Rai", amount: 7500, project: "Naya Care", description: "Project handover share" },
  ],
  contact: [
    { id: "contact-1", label: "Public email", value: "hello@ojastechstudio.com", group: "Public contact", url: "mailto:hello@ojastechstudio.com" },
    { id: "contact-2", label: "Office phone", value: "+977 980-000-0000", group: "Public contact", url: "tel:+977980000000" },
    { id: "contact-3", label: "Office location", value: "Kathmandu, Nepal", group: "Office" },
    { id: "contact-4", label: "Instagram", value: "@ojastechstudio", group: "Social media", url: "https://instagram.com/ojastechstudio" },
    { id: "contact-5", label: "Careers email", value: "careers@ojastechstudio.com", group: "Hiring", url: "mailto:careers@ojastechstudio.com" },
    { id: "contact-6", label: "WhatsApp", value: "+977 980-000-0000", group: "Messaging", url: "https://wa.me/977980000000" },
    { id: "contact-7", label: "Business hours", value: "Sunday–Friday · 9:00–18:00", group: "Office" },
    { id: "contact-8", label: "LinkedIn", value: "Ojas Tech Studio", group: "Social media", url: "https://linkedin.com/company/ojastechstudio" },
    { id: "contact-9", label: "Facebook", value: "Ojas Tech Studio", group: "Social media", url: "https://facebook.com/ojastechstudio" },
  ],
  testimonials: [
    { id: "test-1", client: "Anika Gurung", role: "Founder · Morrow Market", project: "E-commerce experience", rating: 5, status: "Published", quote: "The team made a complicated launch feel clear and manageable. We always knew what was happening next." },
    { id: "test-2", client: "Niraj Thapa", role: "Product Lead · Atlas Flow", project: "Product strategy & design", rating: 5, status: "Published", quote: "Thoughtful product decisions, reliable delivery and a team that listened closely to our users." },
  ],
  inquiries: [
    { id: "inq-1", sender: "Samira Rai", email: "samira@example.com", phone: "+977 980-000-0401", channel: "Website form", subject: "New website for our business", status: "New", message: "We are planning a new website for our growing business." },
    { id: "inq-2", sender: "Nabin Thapa", email: "nabin@example.com", channel: "Instagram", subject: "Question about app development", status: "Replied", message: "I would like to discuss a mobile product idea." },
    { id: "inq-3", sender: "Aarohi Trading", email: "hello@aarohi.example", channel: "Email", subject: "E-commerce project details", status: "In progress", message: "Could you send more information about your e-commerce service?" },
  ],
  settings: [
    { id: "setting-1", key: "Company name", value: "Ojas Tech Studio", group: "Branding" },
    { id: "setting-2", key: "Public email", value: "hello@ojastechstudio.com", group: "Contact" },
    { id: "setting-3", key: "Office phone", value: "+977 980-000-0000", group: "Contact" },
    { id: "setting-4", key: "Office address", value: "Kathmandu, Nepal", group: "Contact" },
    { id: "setting-5", key: "Instagram URL", value: "https://instagram.com/ojastechstudio", group: "Social media" },
    { id: "setting-6", key: "Footer description", value: "Thoughtful design and dependable technology for ambitious teams.", group: "Footer" },
  ],
  services: [
    { id: "service-1", title: "Web Development", slug: "web-development", status: "Published", description: "Fast, reliable websites and web applications." },
    { id: "service-2", title: "Product & UI/UX", slug: "product-ui-ux", status: "Published", description: "Clear digital experiences shaped around real people." },
  ],
  insights: [
    { id: "insight-1", title: "Designing for the next useful step", slug: "next-useful-step", author: "Ojas Studio", status: "Draft", summary: "How clear interfaces help people move forward." },
  ],
};

const color = { blue: "bg-blue-50 text-blue-700", green: "bg-emerald-50 text-emerald-700", orange: "bg-orange-50 text-orange-700" };
const initials = (value: string) => value.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
const niceDate = (value: string) => new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

async function passwordHash(password: string, saltHex: string) {
  const salt = Uint8Array.from(saltHex.match(/.{1,2}/g) || [], (byte) => parseInt(byte, 16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, key, 256);
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function makeId() { return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`; }

export default function AdminConsole() {
  const [section, setSection] = useState("overview");
  const [records, setRecords] = useState<Record<string, RecordItem[]>>({});
  const [changes, setChanges] = useState<Change[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [editor, setEditor] = useState<RecordItem | null | false>(false);
  const [form, setForm] = useState<Record<string, any>>({});
  const [notice, setNotice] = useState("");
  const [lockCredential, setLockCredential] = useState<{ salt: string; hash: string } | null>(null);
  const [lockTarget, setLockTarget] = useState<{ section: string; record: RecordItem; action: "lock" | "unlock" } | null>(null);
  const [lockPassword, setLockPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [lockError, setLockError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(DATA_KEY);
    try { setRecords(saved ? JSON.parse(saved) : seed); } catch { setRecords(seed); }
    try { setChanges(JSON.parse(localStorage.getItem(CHANGE_KEY) || "[]")); } catch { setChanges([]); }
    try { setLockCredential(JSON.parse(localStorage.getItem(LOCK_KEY) || "null")); } catch { setLockCredential(null); }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(DATA_KEY, JSON.stringify(records));
    localStorage.setItem(CHANGE_KEY, JSON.stringify(changes));
  }, [records, changes, loaded]);

  const active = sections.find((item) => item.id === section) || sections[0];
  const rows = records[section] || [];
  const filtered = useMemo(() => rows.filter((row) => JSON.stringify(row).toLowerCase().includes(search.toLowerCase())), [rows, search]);
  const income = (records.finance || []).filter((row) => row.type?.toLowerCase() === "income").reduce((sum, row) => sum + Number(row.amount || 0), 0);
  const expense = (records.finance || []).filter((row) => row.type?.toLowerCase() !== "income").reduce((sum, row) => sum + Number(row.amount || 0), 0);

  function log(action: string, area: string, title: string, detail: string) {
    const entry: Change = { id: makeId(), action, section: area, title: title || "Untitled record", detail, at: new Date().toISOString() };
    setChanges((current) => [entry, ...current]);
  }

  function startCreate() {
    const values = Object.fromEntries((active.fields || []).map((field) => [field.key, field.type === "number" ? "" : ""]));
    setForm(values);
    setEditor(null);
    setNotice("");
  }

  function startEdit(record: RecordItem) {
    if (record.locked) return;
    setForm(Object.fromEntries((active.fields || []).map((field) => [field.key, record[field.key] ?? ""])));
    setEditor(record);
    setNotice("");
  }

  function saveRecord(event: FormEvent) {
    event.preventDefault();
    const config = sections.find((item) => item.id === section)!;
    const titleKey = config.nameKey || config.fields?.[0]?.key || "name";
    const title = String(form[titleKey] || "Untitled record");
    const now = new Date().toISOString();
    if (editor) {
      const oldTitle = String(editor[titleKey] || "Untitled record");
      const updated = { ...editor, ...form, updatedAt: now };
      setRecords((current) => ({ ...current, [section]: (current[section] || []).map((row) => row.id === editor.id ? updated : row) }));
      const edits = (config.fields || []).filter((field) => String(editor[field.key] ?? "") !== String(form[field.key] ?? "")).map((field) => `${field.label}: “${String(editor[field.key] ?? "empty").slice(0, 90)}” → “${String(form[field.key] ?? "empty").slice(0, 90)}”`);
      const rename = title !== oldTitle ? `Name changed from “${oldTitle}” to “${title}”. ` : "";
      log(title !== oldTitle ? "Renamed / edited" : "Edited", config.label, title, `${rename}${edits.length ? edits.join(" · ") : `Saved “${title}” without changing field values.`}`);
      setNotice("Changes saved to this browser.");
    } else {
      const created = { id: makeId(), ...form, createdAt: now, updatedAt: now, locked: false };
      setRecords((current) => ({ ...current, [section]: [created, ...(current[section] || [])] }));
      const details = (config.fields || []).filter((field) => String(form[field.key] ?? "").trim()).map((field) => `${field.label}: “${String(form[field.key]).slice(0, 80)}”`);
      log("Added", config.label, title, `Added “${title}”. ${details.join(" · ")}`);
      setNotice("Record added to this browser.");
    }
    setEditor(false);
  }

  function deleteRecord(record: RecordItem) {
    if (record.locked) return;
    const config = sections.find((item) => item.id === section)!;
    const title = String(record[config.nameKey || "name"] || "Untitled record");
    if (!window.confirm(`Delete “${title}”? This removes it from this browser.`)) return;
    setRecords((current) => ({ ...current, [section]: (current[section] || []).filter((row) => row.id !== record.id) }));
    log("Deleted", config.label, title, `Deleted “${title}”.`);
  }

  function updateStatus(record: RecordItem, value: string) {
    if (record.locked) return;
    const config = sections.find((item) => item.id === section)!;
    const title = String(record[config.nameKey || "name"] || "Untitled record");
    setRecords((current) => ({ ...current, [section]: (current[section] || []).map((row) => row.id === record.id ? { ...row, status: value, updatedAt: new Date().toISOString() } : row) }));
    log("Updated status", config.label, title, `Changed status for “${title}” to “${value}”.`);
  }

  async function applyLock(event: FormEvent) {
    event.preventDefault();
    if (!lockTarget) return;
    setLockError("");
    setBusy(true);
    try {
      let nextCredential = lockCredential;
      if (!nextCredential && lockTarget.action === "lock") {
        if (lockPassword.length < 8) throw new Error("Choose a password with at least 8 characters.");
        if (lockPassword !== confirmPassword) throw new Error("The passwords do not match.");
        const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
        nextCredential = { salt, hash: await passwordHash(lockPassword, salt) };
        localStorage.setItem(LOCK_KEY, JSON.stringify(nextCredential));
        setLockCredential(nextCredential);
      } else {
        if (!nextCredential || !lockPassword) throw new Error("Enter the lock password.");
        if (await passwordHash(lockPassword, nextCredential.salt) !== nextCredential.hash) throw new Error("That password is not correct.");
      }
      const { section: targetSection, record, action } = lockTarget;
      const isLocked = action === "lock";
      setRecords((current) => ({ ...current, [targetSection]: (current[targetSection] || []).map((row) => row.id === record.id ? { ...row, locked: isLocked, updatedAt: new Date().toISOString() } : row) }));
      const config = sections.find((item) => item.id === targetSection)!;
      const title = String(record[config.nameKey || "name"] || "Untitled record");
      log(isLocked ? "Locked" : "Unlocked", config.label, title, `${isLocked ? "Locked" : "Unlocked"} “${title}” with the admin password.`);
      setLockTarget(null);
      setLockPassword("");
      setConfirmPassword("");
    } catch (error) {
      setLockError(error instanceof Error ? error.message : "Could not update the lock.");
    } finally {
      setBusy(false);
    }
  }

  function askLock(record: RecordItem) {
    setLockTarget({ section, record, action: record.locked ? "unlock" : "lock" });
    setLockPassword("");
    setConfirmPassword("");
    setLockError("");
  }

  function resetPreview() {
    if (!window.confirm("Restore the original sample records? The activity report will remain intact.")) return;
    const lockedCount = Object.values(records).flat().filter((record) => record.locked).length;
    if (lockedCount) {
      window.alert(`Unlock ${lockedCount} protected record${lockedCount === 1 ? "" : "s"} before restoring the sample data.`);
      return;
    }
    const previousCount = Object.values(records).flat().length;
    setRecords(seed);
    localStorage.removeItem(DATA_KEY);
    log("Restored sample data", "System", "Local workspace", `Replaced ${previousCount} local records across the workspace with the sample dataset. The activity report was retained.`);
    setNotice("Sample content restored. Activity history was retained.");
  }

  function exportReport() {
    const quote = (value: string) => `"${String(value).replaceAll('"', '""')}"`;
    const csv = [["Timestamp", "Action", "Area", "Record", "Details"], ...changes.map((item) => [item.at, item.action, item.section, item.title, item.detail])].map((row) => row.map(quote).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `ojas-admin-activity-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const Icon = active.icon;
  const incomeLabel = new Intl.NumberFormat("en-NP", { style: "currency", currency: "NPR", maximumFractionDigits: 0 }).format(income);
  const expenseLabel = new Intl.NumberFormat("en-NP", { style: "currency", currency: "NPR", maximumFractionDigits: 0 }).format(expense);

  return <main className="min-h-screen bg-[#f5f7fc] text-slate-900 md:flex">
    <aside className="z-20 flex w-full shrink-0 flex-col bg-[#111c3a] text-white md:sticky md:top-0 md:h-screen md:w-64">
      <a href="/" className="flex h-[76px] items-center gap-3 border-b border-white/10 px-6" aria-label="Ojas Tech Studio"><img src="/images/ojastech-logo.png" alt="Ojas Tech Studio" className="h-10 w-auto rounded bg-white p-1"/><span className="text-xs font-bold tracking-[.16em] text-blue-100">ADMIN STUDIO</span></a>
      <p className="px-6 pb-2 pt-5 text-[10px] font-extrabold tracking-[.18em] text-blue-200/60">WORKSPACE</p>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:overflow-y-auto md:pb-5">{sections.map((item) => { const ItemIcon = item.icon; return <button key={item.id} onClick={() => { setSection(item.id); setSearch(""); setNotice(""); }} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold transition ${section === item.id ? "bg-blue-600 text-white shadow-md shadow-blue-950/30" : "text-blue-100/75 hover:bg-white/10 hover:text-white"}`}><ItemIcon size={16}/>{item.label}{item.id === "reports" && <span className="ml-auto rounded-full bg-white/15 px-2 py-0.5 text-[9px]">{changes.length}</span>}</button>; })}</nav>
      <div className="hidden border-t border-white/10 p-4 md:block"><p className="flex items-center gap-2 text-[11px] font-bold text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/>Local browser workspace</p><button onClick={resetPreview} className="mt-3 text-[10px] text-blue-100/60 hover:text-white">Restore sample data</button></div>
    </aside>

    <section className="min-w-0 flex-1">
      <header className="sticky top-0 z-10 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-10">
        <div><p className="flex items-center gap-1 text-[9px] font-extrabold tracking-[.15em] text-slate-400">OJAS TECH STUDIO <ChevronRight size={11}/> ADMIN</p><p className="mt-1 text-xs font-bold text-slate-700">Local content workspace</p></div>
        <div className="flex items-center gap-2"><span className="hidden rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[9px] font-extrabold tracking-wide text-orange-700 sm:inline-flex">BROWSER-SAVED PREVIEW</span><button onClick={resetPreview} className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-bold text-slate-600 hover:border-blue-200 hover:text-blue-700">Reset demo</button><span className="grid h-8 w-8 place-items-center rounded-full bg-blue-100 text-xs font-black text-blue-800">O</span></div>
      </header>

      <div className="mx-auto max-w-[1500px] space-y-6 p-4 pb-12 sm:p-7 lg:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] font-extrabold tracking-[.18em] text-blue-700">YOUR DIGITAL WORKSPACE</p><h1 className="mt-2 text-3xl font-black tracking-tight text-[#17254a] sm:text-4xl">{active.label}<span className="text-blue-600">.</span></h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{section === "overview" ? "Keep the studio information organized and see a clear history of every change." : section === "reports" ? "Append-only activity history for every create, edit, rename, delete, status change and lock action." : `Create, update, rename, remove and password-lock ${active.label.toLowerCase()} records.`}</p></div>{active.fields && <button onClick={startCreate} className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-orange-700"><Plus size={16}/> Add {active.label.replace(/s$/, "").toLowerCase()}</button>}</div>

        {section === "overview" && <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[
            ["Team members", String((records.teams || []).length), Users, "blue"], ["Clients", String((records.clients || []).length), BriefcaseBusiness, "green"],
            ["Active projects", String((records.projects || []).filter((row) => !/complete/i.test(row.status || "")).length), FolderKanban, "blue"],
            ["Open leads", String((records.leads || []).length), Activity, "orange"], ["Recorded income", incomeLabel, Wallet, "green"],
            ["Recorded outflow", expenseLabel, ArrowDownRight, "orange"], ["Inquiries", String((records.inquiries || []).length), Mail, "blue"],
            ["Change records", String(changes.length), FileText, "blue"],
          ].map(([label, value, CardIcon, accent]: any) => <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5" key={label}><div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-500">{label}</span><span className={`grid h-9 w-9 place-items-center rounded-lg ${color[accent as keyof typeof color]}`}><CardIcon size={17}/></span></div><strong className="mt-4 block break-words text-2xl font-black tracking-tight text-slate-900">{value}</strong><p className="mt-1 text-[10px] text-slate-400">Current local records</p></article>)}</div>
          <div className="grid gap-5 xl:grid-cols-[1.25fr_.75fr]"><section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><div><h2 className="text-lg font-extrabold text-slate-900">Recent changes</h2><p className="mt-1 text-xs text-slate-500">Each change is added to Reports and cannot be deleted here.</p></div><button onClick={() => setSection("reports")} className="text-xs font-bold text-blue-700">Open report <ArrowUpRight size={13} className="inline"/></button></div><div className="mt-5 space-y-2">{changes.slice(0, 6).map((item) => <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-3" key={item.id}><span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-700"><Activity size={14}/></span><div className="min-w-0 flex-1"><p className="text-xs font-bold text-slate-800">{item.action} · {item.title}</p><p className="mt-1 text-[11px] text-slate-500">{item.detail}</p></div><time className="shrink-0 text-[9px] text-slate-400">{new Date(item.at).toLocaleDateString()}</time></div>)}{!changes.length && <p className="rounded-lg bg-slate-50 p-5 text-center text-xs text-slate-500">No changes yet. Add or edit a record and its history will appear here.</p>}</div></section><section className="rounded-xl bg-gradient-to-br from-[#17295f] to-[#3052b0] p-6 text-white shadow-lg"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><ShieldCheck size={20}/></span><h2 className="mt-5 text-xl font-extrabold">Password locks</h2><p className="mt-2 text-xs leading-5 text-blue-100">Lock individual records to prevent accidental edits or deletion. The first lock creates a shared workspace password.</p><p className="mt-5 flex items-center gap-2 text-[10px] font-bold text-blue-100"><LockKeyhole size={14}/>{lockCredential ? "Lock password is configured" : "Set up when you lock your first record"}</p></section></div>
          <section className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-900"><b>Local preview note:</b> records and activity are saved in this browser only. They do not update the public website or a shared database.</section>
        </>}

        {section === "reports" && <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 sm:p-5"><div><h2 className="font-extrabold text-slate-900">Immutable activity report</h2><p className="mt-1 text-xs text-slate-500">{changes.length} logged changes · reports have no delete or edit action</p></div><div className="flex items-center gap-2"><button onClick={exportReport} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-bold text-slate-600 hover:border-blue-200 hover:text-blue-700"><Download size={13}/> Export CSV</button><span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700"><ShieldCheck size={13}/> Append-only</span></div></div><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-xs"><thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500"><tr><th className="px-4 py-3">When</th><th className="px-4 py-3">Action</th><th className="px-4 py-3">Area</th><th className="px-4 py-3">Record</th><th className="px-4 py-3">Change details</th></tr></thead><tbody className="divide-y divide-slate-100">{changes.map((item) => <tr key={item.id}><td className="whitespace-nowrap px-4 py-3 text-slate-500">{niceDate(item.at)}</td><td className="px-4 py-3"><span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">{item.action}</span></td><td className="px-4 py-3 font-semibold text-slate-700">{item.section}</td><td className="px-4 py-3 font-bold text-slate-900">{item.title}</td><td className="px-4 py-3 text-slate-600">{item.detail}</td></tr>)}</tbody></table></div>{!changes.length && <p className="p-12 text-center text-sm text-slate-500">No admin changes have been recorded yet.</p>}<p className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-[10px] leading-5 text-slate-500">Activity entries cannot be changed or deleted from this page. Restoring sample records retains the activity history.</p></section>}

        {active.fields && <>
          {notice && <p className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-xs font-semibold text-blue-800">{notice}</p>}
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-400"><Search size={15}/><input className="w-full border-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-400" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${active.label.toLowerCase()}...`}/></div><span className="rounded-lg bg-slate-50 px-3 py-2 text-[10px] font-bold text-slate-500">{filtered.length} records</span></div>
          {section === "finance" && <div className="grid gap-3 sm:grid-cols-2"><article className="rounded-xl border border-emerald-100 bg-emerald-50 p-4"><p className="text-[10px] font-bold uppercase tracking-wide text-emerald-700">Income recorded</p><p className="mt-2 text-2xl font-black text-emerald-950">{incomeLabel}</p></article><article className="rounded-xl border border-orange-100 bg-orange-50 p-4"><p className="text-[10px] font-bold uppercase tracking-wide text-orange-700">Expenses, salaries & shares</p><p className="mt-2 text-2xl font-black text-orange-950">{expenseLabel}</p></article></div>}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><div className="overflow-x-auto"><table className="w-full min-w-[860px] text-left text-xs"><thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500"><tr>{(active.fields || []).map((field) => <th className="px-4 py-3 font-bold" key={field.key}>{field.label}</th>)}<th className="px-4 py-3 text-right">Actions</th></tr></thead><tbody className="divide-y divide-slate-100">{filtered.map((record) => <tr className="transition hover:bg-blue-50/40" key={record.id}>{(active.fields || []).map((field) => <td className="max-w-[260px] px-4 py-3.5 text-slate-600" key={field.key}>{field.key === "status" ? <select disabled={record.locked} value={record[field.key] || "New"} onChange={(event) => updateStatus(record, event.target.value)} className="max-w-40 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-bold text-blue-800 disabled:opacity-60">{Array.from(new Set(["New","Active","In progress","In discussion","Qualified","Replied","Published","Draft","Completed","On hold","Awaiting approval","In design","Development",record[field.key] || "New"])).map((status) => <option key={status}>{status}</option>)}</select> : field.key === "amount" ? `NPR ${Number(record[field.key] || 0).toLocaleString()}` : <span className="line-clamp-3 break-words">{String(record[field.key] ?? "—") || "—"}</span>}</td>)}<td className="px-4 py-3.5"><div className="flex justify-end gap-1.5">{record.locked ? <button onClick={() => askLock(record)} className="inline-flex items-center gap-1 rounded-md bg-orange-50 px-2.5 py-2 text-[10px] font-bold text-orange-700 hover:bg-orange-100"><UnlockKeyhole size={13}/> Unlock</button> : <><button onClick={() => startEdit(record)} className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-2 text-[10px] font-bold text-slate-600 hover:border-blue-200 hover:text-blue-700"><Pencil size={12}/> Edit</button><button onClick={() => askLock(record)} title="Password lock" className="grid h-8 w-8 place-items-center rounded-md border border-slate-200 text-slate-500 hover:border-orange-200 hover:text-orange-700"><Lock size={13}/></button><button onClick={() => deleteRecord(record)} className="grid h-8 w-8 place-items-center rounded-md border border-slate-200 text-slate-500 hover:border-red-200 hover:text-red-600" title="Delete"><Trash2 size={13}/></button></>}</div></td></tr>)}</tbody></table></div>{!filtered.length && <p className="p-12 text-center text-sm text-slate-500">No records yet. Add one to start your list.</p>}</div>
          <p className="text-[10px] leading-5 text-slate-400">Changes are saved in local browser storage. Each add, edit, rename, delete, status change, lock and unlock action is added to Reports.</p>
        </>}

        
      </div>
    </section>

    {editor !== false && <div className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-slate-950/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditor(false); }}><form onSubmit={saveRecord} className="my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"><div className="mb-5 flex items-start justify-between gap-3"><div><p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-blue-700">{editor ? "Update record" : "New record"}</p><h2 className="mt-1 text-2xl font-black text-slate-900">{editor ? "Edit " + active.label.replace(/s$/, "").toLowerCase() : "Add " + active.label.replace(/s$/, "").toLowerCase()}</h2></div><button type="button" onClick={() => setEditor(false)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200"><X size={17}/></button></div><div className="grid gap-4 sm:grid-cols-2">{(active.fields || []).map((field) => <label className={`space-y-1.5 ${field.type === "textarea" ? "sm:col-span-2" : ""}`} key={field.key}><span className="block text-[11px] font-bold text-slate-700">{field.label}{field.required && <i className="ml-1 text-orange-600">*</i>}</span>{field.type === "textarea" ? <textarea required={field.required} rows={4} value={form[field.key] || ""} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} placeholder={field.placeholder} className="w-full rounded-lg border border-slate-200 p-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"/> : <input required={field.required} type={field.type || "text"} value={form[field.key] ?? ""} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} placeholder={field.placeholder} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"/>}</label>)}</div><div className="mt-6 flex flex-wrap justify-end gap-2"><button type="button" onClick={() => setEditor(false)} className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600">Cancel</button><button className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-blue-800"><Check size={15}/>{editor ? "Save changes" : "Add record"}</button></div></form></div>}

    {lockTarget && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 p-4"><form onSubmit={applyLock} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-50 text-orange-700">{lockTarget.action === "lock" ? <LockKeyhole size={20}/> : <UnlockKeyhole size={20}/>}</span><button type="button" onClick={() => setLockTarget(null)} className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100 text-slate-500"><X size={16}/></button></div><h2 className="mt-5 text-xl font-black text-slate-900">{lockTarget.action === "lock" ? "Password-lock this record" : "Unlock this record"}</h2><p className="mt-2 text-xs leading-5 text-slate-500">{lockTarget.action === "lock" ? lockCredential ? "Enter the workspace lock password to protect this record." : "Create the shared workspace password. You will use it to unlock protected records." : `Enter the workspace password to unlock “${lockTarget.record[sections.find((item) => item.id === lockTarget.section)?.nameKey || "name"] || "record"}”.`}</p><label className="mt-5 block text-[11px] font-bold text-slate-700">{lockCredential || lockTarget.action === "unlock" ? "Workspace password" : "Create password (8+ characters)"}<input autoFocus type="password" value={lockPassword} onChange={(event) => setLockPassword(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"/></label>{lockTarget.action === "lock" && !lockCredential && <label className="mt-3 block text-[11px] font-bold text-slate-700">Confirm password<input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"/></label>}{lockError && <p className="mt-3 rounded-lg bg-red-50 p-3 text-xs font-semibold text-red-700">{lockError}</p>}<button disabled={busy} className="mt-5 w-full rounded-lg bg-[#17295f] px-4 py-3 text-xs font-extrabold text-white hover:bg-blue-800">{busy ? "Working…" : lockTarget.action === "lock" ? "Lock record" : "Unlock record"}</button><p className="mt-3 text-[10px] leading-4 text-slate-400">This browser-only preview lock helps prevent accidental changes. It is not a production access-control system.</p></form></div>}
  </main>;
}
