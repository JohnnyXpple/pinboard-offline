import { localApi, exportBackup, importBackup } from "/local_db.js";

const THEMES = [
  { id: "cork-ink", label: "Cork and ink", swatches: ["#f0eadf", "#d4b896", "#2b4fa8", "#eec96b"] },
  { id: "sea-sand", label: "Sea and sand", swatches: ["#ecf0ee", "#c8d6dd", "#3f7a8a", "#edd99c"] },
  { id: "plum-bone", label: "Plum and bone", swatches: ["#f0e9f0", "#d0b8d8", "#6e3a80", "#ede0a5"] },
  { id: "moss-clay", label: "Moss and clay", swatches: ["#eceee6", "#c0d4b4", "#3f6e3a", "#ede0a5"] },
  { id: "indigo-saffron", label: "Indigo and saffron", swatches: ["#eef0f8", "#d4d8ec", "#2e3a8c", "#eed88a"] },
  { id: "rose-slate", label: "Rose and slate", swatches: ["#f0e8e8", "#dcc0c0", "#585068", "#ede0a5"] },
];

const LANGUAGES = [
  { label: "C#", color: "#8e4ec6" },
  { label: "C++", color: "#cf3897" },
  { label: "C", color: "#386af5" },
  { label: "JavaScript", color: "#ffe629" },
  { label: "JSX", color: "#00a2c7" },
  { label: "TypeScript", color: "#1c487e" },
  { label: "TSX", color: "#b5e9f0" },
  { label: "HTML", color: "#ef5f00" },
  { label: "CSS", color: "#b0e64c" },
  { label: "JSON", color: "#a07553" },
  { label: "Python", color: "#20956f" },
  { label: "Java", color: "#d92626" },
  { label: "Go", color: "#c9e4ff" },
  { label: "Rust", color: "#723823" },
  { label: "Markdown", color: "#e7e8eb" },
  { label: "Text", color: "#cccfd4" },
  { label: "Other", color: "#5a5d63" },
];

const NOTE_COLORS = {
  yellow: "bg-note-1 text-note-foreground",
  pink: "bg-note-2 text-note-foreground",
  blue: "bg-note-3 text-note-foreground",
  green: "bg-note-4 text-note-foreground",
  white: "bg-note-5 text-note-foreground",
};

const INK_COLORS = [
  { id: "ink-1", cls: "stroke-ink-1", fill: "fill-ink-1", bg: "bg-ink-1", hex: "#1e3a8a" },
  { id: "ink-2", cls: "stroke-ink-2", fill: "fill-ink-2", bg: "bg-ink-2", hex: "#dc2626" },
  { id: "ink-3", cls: "stroke-ink-3", fill: "fill-ink-3", bg: "bg-ink-3", hex: "#15803d" },
  { id: "ink-4", cls: "stroke-ink-4", fill: "fill-ink-4", bg: "bg-ink-4", hex: "#d97706" },
  { id: "ink-5", cls: "stroke-ink-5", fill: "fill-ink-5", bg: "bg-ink-5", hex: "#1e293b" },
];

const ICONS = {
  pin: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>`,
  sidebar: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>`,
  home: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`,
  boards: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
  projects: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><path d="M18 19c-2.8 0-5-2.2-5-5v8"/><circle cx="20" cy="19" r="2"/></svg>`,
  files: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>`,
  settings: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
  plus: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  minus: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>`,
  search: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  back: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  hand: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`,
  pointer: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l7.07 17 2.51-7.39L21 11.07z"/></svg>`,
  pen: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  highlighter: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>`,
  marker: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`,
  eraser: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>`,
  sticky: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/></svg>`,
  text: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/></svg>`,
  image: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
  link: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  undo: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>`,
  redo: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"/></svg>`,
  fit: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>`,
  trash: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  upload: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
  copy: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  download: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  dots: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`,
  sun: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  folder: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`,
  folderOpen: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>`,
  chevronRight: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  chevronDown: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  moon: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
};

const state = {
  route: "/",
  sidebarCollapsed: false,
  mobileExplorerOpen: false,
  dashboard: null,
  settings: { theme: "indigo-saffron", color_mode: "dark", user_name: "Johnathon", user_email: "johnathonxlile@gmail.com" },
  boardQuery: "",
  projectQuery: "",
  fileQuery: "",
  fileLangFilter: "",
  fileProjectFilter: "",
  selectedFileRecord: null,
  activeBoard: null,
  boardUndo: [],
  boardRedo: [],
  boardTool: "select",
  boardInk: "ink-1",
  boardStrokeWidth: 3,
  boardSaveLabel: "Saved",
  selectedItemId: null,
  selectedStrokeId: null,
  boardDrawOver: true,
  activeProject: null,
  projectOpenTabs: [],
  projectActiveTab: "README.md",
  projectFileFilter: "",
  expandedFolders: {},
  explorerCollapsed: false,
  readmeEditMode: false,
};


function calcNoteFontSize(it) {
  const scale = Math.min((it.width || 220) / 220, (it.height || 160) / 160);
  return Math.max(11, Math.min(42, Math.round(14 * scale)));
}

function getProjectFolders(pid) {
  try {
    const all = JSON.parse(localStorage.getItem("pinboard_folders_v1") || "{}");
    return Array.isArray(all[pid]) ? all[pid] : [];
  } catch {
    return [];
  }
}

function saveProjectFolders(pid, list) {
  try {
    const all = JSON.parse(localStorage.getItem("pinboard_folders_v1") || "{}");
    all[pid] = Array.from(new Set(list.filter(Boolean)));
    localStorage.setItem("pinboard_folders_v1", JSON.stringify(all));
  } catch {}
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function fmtDateTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
}

function langColor(lang) {
  return (LANGUAGES.find((l) => l.label === lang) || {}).color || "#5a5d63";
}

function detectLanguage(filename) {
  const ext = (filename.split(".").pop() || "").toLowerCase();
  const map = {
    cs: "C#", cpp: "C++", cc: "C++", h: "C++", c: "C",
    js: "JavaScript", mjs: "JavaScript", jsx: "JSX",
    ts: "TypeScript", tsx: "TSX", html: "HTML", htm: "HTML",
    css: "CSS", json: "JSON", py: "Python", java: "Java",
    go: "Go", rs: "Rust", md: "Markdown", txt: "Text",
  };
  return map[ext] || "Text";
}

async function api(method, url, body) {
  return localApi(method, url, body);
}

function toast(msg) {
  const root = document.getElementById("toast-root");
  const el = document.createElement("div");
  el.className = "toast-pill";
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; }, 2200);
  setTimeout(() => { el.remove(); }, 2500);
}

const DEFAULT_TOUCHBINDS = {
  pinchZoom: true,
  twoFingerPan: true,
  doubleTapNote: true,
  singleFingerHandPan: true,
  doubleTapCanvasAction: "sticky",
  doubleTapItemAction: "edit",
  longPressAction: "sticky",
  wheelBehavior: "zoom-pan",
};

function getTouchBinds() {
  try {
    return { ...DEFAULT_TOUCHBINDS, ...JSON.parse(localStorage.getItem("pinboard_touchbinds_v1") || "{}") };
  } catch {
    return { ...DEFAULT_TOUCHBINDS };
  }
}

function saveTouchBinds(tb) {
  localStorage.setItem("pinboard_touchbinds_v1", JSON.stringify(tb));
}

function applyTheme(settings) {
  const theme = settings.theme || "indigo-saffron";
  const mode = settings.color_mode || "dark";
  if (theme === "cork-ink") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  document.documentElement.classList.toggle("dark", mode === "dark");
  document.documentElement.classList.toggle("light", mode !== "dark");
  document.documentElement.style.colorScheme = mode === "dark" ? "dark" : "light";
  document.body.style.backgroundColor = "var(--background)";
  document.body.style.color = "var(--foreground)";
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
    if (bg) metaTheme.setAttribute("content", bg);
  }
}

function navigate(path) {
  window.history.pushState({}, "", path);
  routeChanged();
}

async function routeChanged() {
  const full = window.location.pathname + window.location.search;
  state.route = full;
  state.dashboard = await api("GET", "/api/dashboard");
  state.settings = state.dashboard.settings;
  applyTheme(state.settings);

  const path = window.location.pathname;
  const params = new URLSearchParams(window.location.search);

  if (path.startsWith("/boards/") && path.length > "/boards/".length) {
    const id = path.slice("/boards/".length);
    state.activeBoard = await api("GET", `/api/boards/${id}`);
    state.boardUndo = [];
    state.boardRedo = [];
    state.selectedItemId = null;
  } else {
    state.activeBoard = null;
  }

  if (path.startsWith("/projects/") && path.length > "/projects/".length) {
    const id = path.slice("/projects/".length);
    state.activeProject = await api("GET", `/api/projects/${id}`);
    state.projectOpenTabs = ["README.md"];
    state.projectActiveTab = "README.md";
    state.readmeEditMode = false;
    state.projectFileFilter = "";
  } else {
    state.activeProject = null;
  }

  if (path === "/files" && params.get("record")) {
    const fid = params.get("record");
    state.selectedFileRecord = state.dashboard.files.find((f) => f.id === fid) || null;
  } else if (path !== "/files") {
    state.selectedFileRecord = null;
  }

  render();
}

function renderSidebar() {
  const path = window.location.pathname;
  const isHome = path === "/";
  const isBoards = path === "/boards" || path.startsWith("/boards/");
  const isProjects = path === "/projects" || path.startsWith("/projects/");
  const isFiles = path === "/files";
  const isSettings = path === "/settings" || path === "/shortcuts";
  const c = state.sidebarCollapsed;

  const navBtn = (active, icon, label, href) => `
    <button data-nav="${href}" class="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
      active
        ? "bg-sidebar-primary text-sidebar-primary-foreground"
        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
    }" title="${esc(label)}">
      <span class="shrink-0">${icon}</span>
      ${c ? "" : `<span class="truncate">${esc(label)}</span>`}
    </button>
  `;

  const name = state.settings.user_name || "Johnathon";
  const email = state.settings.user_email || "johnathonxlile@gmail.com";
  const initials = (name[0] || "J").toUpperCase();

  return `
    <aside class="desktop-sidebar h-full shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all ${c ? "w-14" : "w-60"}">
      <div class="flex h-13 items-center justify-between px-3">
        <button data-nav="/" class="flex items-center gap-2 font-semibold text-sidebar-foreground cursor-pointer truncate">
          <span class="text-sidebar-primary">${ICONS.pin}</span>
          ${c ? "" : `<span class="truncate text-sm">PinBoard</span>`}
        </button>
        <button id="toggle-sidebar-btn" class="rounded-md p-1.5 text-sidebar-foreground/70 hover:bg-sidebar-accent cursor-pointer" title="Toggle Sidebar">
          ${ICONS.sidebar}
        </button>
      </div>
      <div class="flex-1 overflow-y-auto px-2 py-2 space-y-4">
        <div class="space-y-0.5">
          ${navBtn(isHome, ICONS.home, "Home", "/")}
        </div>
        <div class="space-y-1">
          ${c ? "" : `<div class="px-2.5 text-[11px] font-semibold tracking-wider text-sidebar-foreground/60 uppercase">Canvas</div>`}
          ${navBtn(isBoards, ICONS.boards, "Boards", "/boards")}
        </div>
        <div class="space-y-1">
          ${c ? "" : `<div class="px-2.5 text-[11px] font-semibold tracking-wider text-sidebar-foreground/60 uppercase">Code vault</div>`}
          ${navBtn(isProjects, ICONS.projects, "Projects", "/projects")}
          ${navBtn(isFiles, ICONS.files, "All files", "/files")}
        </div>
        <div class="space-y-1">
          ${c ? "" : `<div class="px-2.5 text-[11px] font-semibold tracking-wider text-sidebar-foreground/60 uppercase">Account</div>`}
          ${navBtn(isSettings, ICONS.settings, "Settings", "/settings")}
        </div>
      </div>
      <div class="border-t border-sidebar-border p-2">
        <button data-nav="/settings" class="flex w-full items-center gap-2.5 rounded-md p-2 text-left hover:bg-sidebar-accent cursor-pointer">
          <div class="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-xs font-semibold">${esc(initials)}</div>
          ${c ? "" : `
            <div class="min-w-0 flex-1">
              <div class="truncate text-sm font-medium">${esc(name)}</div>
              <div class="truncate text-xs text-sidebar-foreground/60">${esc(email)}</div>
            </div>
          `}
        </button>
      </div>
    </aside>
  `;
}


function renderMobileTabBar() {
  const path = window.location.pathname;
  const isHome = path === "/";
  const isBoards = path === "/boards" || path.startsWith("/boards/");
  const isProjects = path === "/projects" || path.startsWith("/projects/");
  const isFiles = path === "/files";
  const isSettings = path === "/settings";

  const tab = (active, icon, label, href) => `
    <button data-nav="${href}" class="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium cursor-pointer ${
      active ? "text-primary" : "text-muted-foreground"
    }">
      <span>${icon}</span>
      <span class="truncate max-w-full">${esc(label)}</span>
      ${active ? '<span style="width:4px;height:4px;border-radius:50%;background:var(--primary);margin-top:2px"></span>' : '<span style="width:4px;height:4px;margin-top:2px"></span>'}
    </button>
  `;

  return `
    <nav class="ios-tabbar w-full shrink-0 border-t border-border bg-card/95 backdrop-blur">
      ${tab(isHome, ICONS.home, "Home", "/")}
      ${tab(isBoards, ICONS.boards, "Boards", "/boards")}
      ${tab(isProjects, ICONS.projects, "Projects", "/projects")}
      ${tab(isFiles, ICONS.files, "Files", "/files")}
      ${tab(isSettings, ICONS.settings, "Settings", "/settings")}
    </nav>
  `;
}

function renderHome() {
  const d = state.dashboard;
  const name = state.settings.user_name || "Johnathon";
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const latestFile = d.files[0];
  const maxLang = Math.max(1, ...d.files_by_language.map((l) => l.count));

  return `
    <div class="h-full overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-10">
      <div class="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Welcome back, ${esc(name)}</h1>
          <p class="mt-1 text-sm text-primary">${esc(today)} &middot; What you worked on last, and what your vault holds.</p>
        </div>

        <div class="grid gap-4 md:grid-cols-3">
          <button data-nav="/boards" class="rounded-xl border border-border bg-card p-5 text-left cursor-pointer">
            <div class="flex items-center justify-between text-sm text-muted-foreground"><span>Boards</span>${ICONS.boards}</div>
            <div class="mt-3 text-3xl font-bold">${d.boards.length}</div>
            <div class="mt-1 text-xs text-muted-foreground">Boards on your canvas</div>
          </button>
          <button data-nav="/projects" class="rounded-xl border border-border bg-card p-5 text-left cursor-pointer">
            <div class="flex items-center justify-between text-sm text-muted-foreground"><span>Projects</span>${ICONS.projects}</div>
            <div class="mt-3 text-3xl font-bold">${d.projects.length}</div>
            <div class="mt-1 text-xs text-muted-foreground">Projects in the vault</div>
          </button>
          <button data-nav="/files" class="rounded-xl border border-border bg-card p-5 text-left cursor-pointer">
            <div class="flex items-center justify-between text-sm text-muted-foreground"><span>Files</span>${ICONS.files}</div>
            <div class="mt-3 text-3xl font-bold">${d.files.length}</div>
            <div class="mt-1 text-xs text-muted-foreground">${d.total_bytes} bytes stored</div>
          </button>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <div class="rounded-xl border border-border bg-card p-5 space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="font-semibold">Recent boards</h2>
              <div class="flex items-center gap-2">
                <button id="home-new-board" class="rounded-md border border-border px-2.5 py-1 text-xs font-medium hover:bg-accent cursor-pointer">New board</button>
                <button data-nav="/boards" class="text-xs text-muted-foreground hover:text-foreground cursor-pointer">All boards</button>
              </div>
            </div>
            <div class="space-y-2">
              ${d.boards.slice(0, 4).map((b) => `
                <button data-nav="/boards/${esc(b.id)}" class="flex w-full items-center gap-3 rounded-lg border border-border p-3 text-left hover:bg-accent/50 cursor-pointer">
                  <div class="relative shrink-0 size-10">
                    <div class="absolute top-0 left-0 size-7 rounded-md" style="background:#f59e0b;"></div>
                    <div class="absolute bottom-0 right-0 size-7 rounded-md border-2 border-card" style="background:#fb923c;"></div>
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="truncate text-sm font-medium">${esc(b.name)}</div>
                    <div class="text-xs text-muted-foreground">Edited ${fmtDate(b.last_edited)}</div>
                  </div>
                </button>
              `).join("") || `<p class="text-sm text-muted-foreground">No boards yet.</p>`}
            </div>
          </div>

          <div class="rounded-xl border border-border bg-card p-5 space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="font-semibold">Recent projects</h2>
              <div class="flex items-center gap-2">
                <button id="home-new-project" class="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-xs font-medium hover:bg-accent cursor-pointer">${ICONS.plus} New project</button>
                <button data-nav="/projects" class="text-xs text-muted-foreground hover:text-foreground cursor-pointer">All projects</button>
              </div>
            </div>
            <div class="space-y-2">
              ${d.projects.slice(0, 4).map((p) => `
                <button data-nav="/projects/${esc(p.id)}" class="flex w-full items-center gap-3 rounded-lg border border-border p-3 text-left hover:bg-accent/50 cursor-pointer">
                  <div class="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-primary">${ICONS.projects}</div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="truncate text-sm font-semibold text-primary">${esc(p.name)}</span>
                      <span class="shrink-0 text-xs text-muted-foreground">${p.file_count} files</span>
                    </div>
                    <div class="mt-1 flex flex-wrap gap-1.5">
                      ${(p.languages || []).map((l) => `<span class="rounded bg-secondary px-1.5 py-0.5 text-[11px] font-medium text-secondary-foreground">${esc(l)}</span>`).join("")}
                    </div>
                  </div>
                </button>
              `).join("") || `<p class="text-sm text-muted-foreground">No projects yet.</p>`}
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-border bg-card p-5 space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="font-semibold">Files by language</h2>
              <p class="text-xs text-muted-foreground">What the vault holds</p>
            </div>
            <button data-nav="/files" class="text-xs text-muted-foreground hover:text-foreground cursor-pointer">See all &rarr;</button>
          </div>
          <div class="space-y-3">
            ${d.files_by_language.map((row) => `
              <div class="space-y-1">
                <div class="flex items-center justify-between text-xs font-medium">
                  <span class="text-primary">${esc(row.language)}</span>
                  <span class="text-primary">${row.count}</span>
                </div>
                <div class="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div class="h-full w-full rounded-full bg-primary"></div>
                </div>
              </div>
            `).join("") || `<p class="text-sm text-muted-foreground">No files yet.</p>`}
          </div>
        </div>

        ${latestFile ? `
          <div class="text-xs text-muted-foreground">
            Latest file: <button data-nav="/files?record=${esc(latestFile.id)}" class="font-medium text-primary hover:underline cursor-pointer">${esc(latestFile.file_name)}</button> &middot; added ${fmtDate(latestFile.created_at)}
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

function renderBoardsList() {
  const q = state.boardQuery.trim().toLowerCase();
  const list = state.dashboard.boards.filter((b) =>
    !q || b.name.toLowerCase().includes(q) || (b.description || "").toLowerCase().includes(q)
  );
  return `
    <div class="h-full overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-10">
      <div class="mx-auto max-w-5xl space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <h1 class="text-2xl font-bold tracking-tight">Boards</h1>
          <button id="add-board-btn" class="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 cursor-pointer">
            ${ICONS.plus} Add board
          </button>
        </div>
        <div class="relative max-w-sm">
          <span class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground">${ICONS.search}</span>
          <input id="boards-search" type="search" value="${esc(state.boardQuery)}" placeholder="Search boards" class="h-9 w-full rounded-lg border border-input bg-background pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          ${list.map((b) => `
            <div class="group relative flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition hover:border-primary/50">
              <div class="flex items-start justify-between gap-2">
                <button data-nav="/boards/${esc(b.id)}" class="text-left font-semibold hover:underline cursor-pointer">${esc(b.name)}</button>
                <div class="flex items-center gap-1">
                  <button data-rename-board="${esc(b.id)}" class="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer" title="Rename board">${ICONS.pen}</button>
                  <button data-delete-board="${esc(b.id)}" class="rounded p-1 text-muted-foreground hover:bg-destructive/15 hover:text-destructive cursor-pointer" title="Delete board">${ICONS.trash}</button>
                </div>
              </div>
              <p class="mt-2 line-clamp-2 text-xs text-muted-foreground">${esc(b.description || "Blank canvas")}</p>
              <div class="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>${b.item_count || 0} items</span>
                <span>Edited ${fmtDate(b.last_edited)}</span>
              </div>
            </div>
          `).join("") || `<p class="text-sm text-muted-foreground">No matching boards.</p>`}
        </div>
      </div>
    </div>
  `;
}

function renderProjectsList() {
  const q = state.projectQuery.trim().toLowerCase();
  const list = state.dashboard.projects.filter((p) =>
    !q || p.name.toLowerCase().includes(q) || (p.description || "").toLowerCase().includes(q)
  );
  return `
    <div class="h-full overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-10">
      <div class="mx-auto max-w-5xl space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <h1 class="text-2xl font-bold tracking-tight">Projects</h1>
          <button id="add-project-btn" class="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 cursor-pointer">
            ${ICONS.plus} Add project
          </button>
        </div>
        <div class="relative max-w-sm">
          <span class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground">${ICONS.search}</span>
          <input id="projects-search" type="search" value="${esc(state.projectQuery)}" placeholder="Search projects" class="h-9 w-full rounded-lg border border-input bg-background pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div class="w-full overflow-x-auto rounded-xl border border-border bg-card">
          <table class="w-full min-w-[520px] text-left text-sm">
            <thead class="border-b border-border bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th class="px-4 py-3 font-medium">Name</th>
                <th class="px-4 py-3 font-medium">Description</th>
                <th class="px-4 py-3 font-medium">Languages</th>
                <th class="px-4 py-3 font-medium">File Count</th>
                <th class="px-4 py-3 font-medium">Last Updated</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              ${list.map((p) => `
                <tr class="hover:bg-accent/40">
                  <td class="px-4 py-3 font-medium">
                    <button data-nav="/projects/${esc(p.id)}" class="hover:underline cursor-pointer">${esc(p.name)}</button>
                  </td>
                  <td class="px-4 py-3 text-muted-foreground">${esc(p.description)}</td>
                  <td class="px-4 py-3">
                    <div class="flex flex-wrap gap-1.5">
                      ${(p.languages || []).map((l) => `<span class="rounded bg-secondary px-1.5 py-0.5 text-xs font-medium text-secondary-foreground">${esc(l)}</span>`).join("")}
                    </div>
                  </td>
                  <td class="px-4 py-3">${p.file_count}</td>
                  <td class="px-4 py-3 text-muted-foreground">${fmtDateTime(p.last_updated)}</td>
                </tr>
              `).join("") || `<tr><td colspan="5" class="px-4 py-6 text-center text-muted-foreground">No projects found.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderFilesList() {
  const q = state.fileQuery.trim().toLowerCase();
  const list = state.dashboard.files.filter((f) => {
    if (q && !f.file_name.toLowerCase().includes(q) && !(f.description || "").toLowerCase().includes(q)) return false;
    if (state.fileLangFilter && f.language !== state.fileLangFilter) return false;
    if (state.fileProjectFilter && f.project_id !== state.fileProjectFilter) return false;
    return true;
  });

  const rec = state.selectedFileRecord;
  return `
    <div class="h-full overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-10">
      <div class="mx-auto max-w-5xl space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <h1 class="text-2xl font-bold tracking-tight">Project files</h1>
          <button id="add-file-global-btn" class="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 cursor-pointer">
            ${ICONS.plus} Add project file
          </button>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <div class="relative min-w-[220px] flex-1 max-w-sm">
            <span class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground">${ICONS.search}</span>
            <input id="files-search" type="search" value="${esc(state.fileQuery)}" placeholder="Search project files" class="h-9 w-full rounded-lg border border-input bg-background pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <select id="files-lang-filter" class="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none">
            <option value="">Any language</option>
            ${LANGUAGES.map((l) => `<option value="${esc(l.label)}" ${state.fileLangFilter === l.label ? "selected" : ""}>${esc(l.label)}</option>`).join("")}
          </select>
          <select id="files-project-filter" class="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none">
            <option value="">Any project</option>
            ${state.dashboard.projects.map((p) => `<option value="${esc(p.id)}" ${state.fileProjectFilter === p.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
          </select>
        </div>

        <div class="w-full overflow-x-auto rounded-xl border border-border bg-card">
          <table class="w-full min-w-[520px] text-left text-sm">
            <thead class="border-b border-border bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th class="px-4 py-3 font-medium">File Name</th>
                <th class="px-4 py-3 font-medium">Project</th>
                <th class="px-4 py-3 font-medium">Language</th>
                <th class="px-4 py-3 font-medium">Size</th>
                <th class="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              ${list.map((f) => `
                <tr class="hover:bg-accent/40">
                  <td class="px-4 py-3 font-medium">
                    <button data-open-file-sheet="${esc(f.id)}" class="hover:underline cursor-pointer">${esc(f.file_name)}</button>
                  </td>
                  <td class="px-4 py-3 text-muted-foreground">${esc(f.project_name)}</td>
                  <td class="px-4 py-3">
                    <span class="inline-flex items-center gap-1.5">
                      <span class="size-2 rounded-full" style="background:${langColor(f.language)}"></span>
                      <span>${esc(f.language)}</span>
                    </span>
                  </td>
                  <td class="px-4 py-3 text-muted-foreground">${f.size}</td>
                  <td class="px-4 py-3 text-right">
                    <button data-delete-file="${esc(f.id)}" class="rounded p-1 text-muted-foreground hover:bg-destructive/15 hover:text-destructive cursor-pointer" title="Delete file">${ICONS.trash}</button>
                  </td>
                </tr>
              `).join("") || `<tr><td colspan="5" class="px-4 py-6 text-center text-muted-foreground">No files found.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    ${rec ? `
      <div id="file-sheet-backdrop" class="sheet-backdrop">
        <div class="flex h-full w-full max-w-lg flex-col border-l border-border bg-background p-6 shadow-2xl overflow-y-auto">
          <div class="flex items-center justify-between border-b border-border pb-4">
            <div>
              <h2 class="text-lg font-semibold">${esc(rec.file_name)}</h2>
              <p class="text-xs text-muted-foreground">${esc(rec.project_name)} &middot; ${rec.size} bytes &middot; ${fmtDate(rec.created_at)}</p>
            </div>
            <button id="close-file-sheet" class="rounded-md p-1.5 hover:bg-accent cursor-pointer">${ICONS.x}</button>
          </div>
          <div class="mt-5 space-y-5 flex-1">
            <div class="space-y-1.5">
              <label class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">File Name</label>
              <input id="sheet-file-name" type="text" value="${esc(rec.file_name)}" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Details &middot; Language</label>
              <select id="sheet-file-lang" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                ${LANGUAGES.map((l) => `<option value="${esc(l.label)}" ${rec.language === l.label ? "selected" : ""}>${esc(l.label)}</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Related &middot; Project</label>
              <div class="flex items-center gap-2">
                <select id="sheet-file-project" class="h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm">
                  ${state.dashboard.projects.map((p) => `<option value="${esc(p.id)}" ${rec.project_id === p.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
                </select>
                <button data-nav="/projects/${esc(rec.project_id)}" class="h-9 rounded-md border border-border px-3 text-xs font-medium hover:bg-accent cursor-pointer">Open</button>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Size</span>
                <div class="h-9 flex items-center rounded-md border border-input bg-muted/40 px-3 text-sm">${rec.size}</div>
              </div>
              <div class="space-y-1">
                <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Last Modified</span>
                <div class="h-9 flex items-center text-sm text-muted-foreground">${fmtDateTime(rec.last_modified)}</div>
              </div>
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Description</label>
              <textarea id="sheet-file-desc" rows="3" class="w-full rounded-md border border-input bg-background p-3 text-sm" placeholder="Add description">${esc(rec.description || "")}</textarea>
            </div>
          </div>
          <div class="mt-6 flex items-center justify-between border-t border-border pt-4">
            <button id="sheet-delete-file" class="rounded-md border border-destructive/40 px-3 py-1.5 text-sm font-medium text-destructive hover:bg-destructive/10 cursor-pointer">Delete</button>
            <div class="flex gap-2">
              <button id="sheet-cancel" class="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-accent cursor-pointer">Close</button>
              <button id="sheet-save-file" class="rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90 cursor-pointer">Save</button>
            </div>
          </div>
        </div>
      </div>
    ` : ""}
  `;
}

function renderSettings() {
  const s = state.settings;
  const isDark = s.color_mode === "dark";
  const initials = ((s.user_name || "J")[0] || "J").toUpperCase();

  return `
    <div class="h-full overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-10">
      <div class="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 class="text-2xl font-bold tracking-tight">Settings</h1>
          <p class="text-sm text-muted-foreground">How PinBoard knows you.</p>
        </div>

        <div class="rounded-xl border border-border bg-card p-6 space-y-5">
          <div class="flex items-center justify-between gap-4">
            <div>
              <h2 class="text-lg font-semibold">Appearance</h2>
              <p class="text-sm text-muted-foreground">Pick a colour theme. Saved locally on this device.</p>
            </div>
            <button id="toggle-color-mode" class="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-medium hover:bg-accent cursor-pointer">
              ${isDark ? ICONS.sun : ICONS.moon}
              <span>${isDark ? "Light mode" : "Dark mode"}</span>
            </button>
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            ${THEMES.map((t) => {
              const active = (s.theme || "indigo-saffron") === t.id;
              return `
                <button data-pick-theme="${t.id}" class="w-full flex flex-col gap-3 rounded-xl border p-4 text-left transition cursor-pointer ${
                  active ? "border-primary ring-2 ring-primary/40 bg-accent/30" : "border-border hover:bg-accent/20"
                }">
                  <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0.5rem;width:100%">
                    ${t.swatches.map((c) => `<span style="display:block;width:100%;height:1.75rem;border-radius:0.375rem;border:1px solid rgba(0,0,0,0.12);background:${c}"></span>`).join("")}
                  </div>
                  <span class="text-sm font-medium">${esc(t.label)}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <div class="rounded-xl border border-border bg-card p-6 space-y-4">
          <div>
            <h2 class="text-lg font-semibold">Canvas &amp; Editor Preferences</h2>
            <p class="text-sm text-muted-foreground">Customize your board canvas and code editor defaults.</p>
          </div>
          <label class="flex items-center justify-between gap-4 rounded-lg border border-border p-3.5 cursor-pointer hover:bg-accent/20">
            <div class="min-w-0">
              <div class="text-sm font-medium">Show canvas dot grid</div>
              <div class="text-xs text-muted-foreground">Display subtle dot pattern on the infinite canvas background.</div>
            </div>
            <input id="pref-canvas-grid" type="checkbox" ${s.canvas_grid !== "false" ? "checked" : ""} class="size-5 shrink-0 accent-primary cursor-pointer" />
          </label>
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="space-y-1.5">
              <label class="text-sm font-medium">Default board zoom</label>
              <select id="pref-default-zoom" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                ${["50", "75", "100", "125", "150"].map((z) => `<option value="${z}" ${(s.default_zoom || "100") === z ? "selected" : ""}>${z}%</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1.5">
              <label class="text-sm font-medium">Code editor font size</label>
              <select id="pref-editor-font" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                ${["12", "13", "14", "16"].map((fs) => `<option value="${fs}" ${(s.editor_font_size || "13") === fs ? "selected" : ""}>${fs}px</option>`).join("")}
              </select>
            </div>
          </div>
        </div>

        <div class="rounded-xl border border-border bg-card p-6 flex items-center justify-between gap-4">
          <div>
            <h2 class="text-lg font-semibold">Shortcuts &amp; TouchBinds</h2>
            <p class="text-sm text-muted-foreground">Configure pinch-to-zoom, two-finger pan, and touch gestures for the canvas board.</p>
          </div>
          <button data-nav="/shortcuts" class="shrink-0 rounded-lg border border-border px-3.5 py-2 text-sm font-medium hover:bg-accent cursor-pointer">TouchBinds</button>
        </div>

        <div class="rounded-xl border border-border bg-card p-6 space-y-5">
          <div class="flex items-center gap-4">
            <div class="flex size-14 items-center justify-center rounded-full bg-muted text-lg font-semibold">${esc(initials)}</div>
            <div>
              <div class="text-base font-semibold">${esc(s.user_name || "Johnathon")}</div>
              <div class="text-sm text-muted-foreground">${esc(s.user_email || "")}</div>
            </div>
          </div>
          <div class="border-t border-border pt-4 space-y-4">
            <div class="space-y-1.5">
              <label class="text-sm font-medium">Name</label>
              <input id="settings-name" type="text" value="${esc(s.user_name || "")}" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
            </div>
            <div class="space-y-1.5">
              <label class="text-sm font-medium">Email</label>
              <input id="settings-email" type="email" value="${esc(s.user_email || "")}" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
              <p class="text-xs text-muted-foreground">Stored locally in your offline profile.</p>
            </div>
            <button id="save-profile-btn" class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 cursor-pointer">Save profile</button>
          </div>
        </div>

        <div class="rounded-xl border border-border bg-card p-6 space-y-4">
          <div>
            <h2 class="text-lg font-semibold">Offline Backup &amp; Restore</h2>
            <p class="text-sm text-muted-foreground">All notes, boards, and code files are stored locally on your iPhone. Export a JSON backup anytime.</p>
          </div>
          <div class="flex flex-wrap gap-3">
            <button id="export-backup-btn" class="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-accent cursor-pointer">Export backup (.json)</button>
            <label class="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-accent cursor-pointer">
              Import backup (.json)
              <input id="import-backup-input" type="file" accept=".json,application/json" class="hidden" />
            </label>
          </div>
        </div>
      </div>
    </div>
  `;
}


function renderShortcuts() {
  const tb = getTouchBinds();
  const toggleRow = (id, title, desc, checked) => `
    <label class="flex items-center justify-between gap-4 rounded-lg border border-border p-4 cursor-pointer hover:bg-accent/30">
      <div class="min-w-0">
        <div class="text-sm font-semibold">${esc(title)}</div>
        <div class="text-xs text-muted-foreground">${esc(desc)}</div>
      </div>
      <input id="${id}" type="checkbox" ${checked ? "checked" : ""} class="size-5 shrink-0 accent-primary cursor-pointer" />
    </label>
  `;
  const refRow = (gesture, action) => `
    <div class="flex items-center justify-between gap-4 py-2.5 text-sm">
      <span class="text-muted-foreground">${esc(action)}</span>
      <span class="shrink-0 rounded border border-border bg-muted px-2.5 py-0.5 text-xs font-medium">${esc(gesture)}</span>
    </div>
  `;
  return `
    <div class="h-full overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-10">
      <div class="mx-auto max-w-3xl space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <button data-nav="/settings" class="mb-2 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer">${ICONS.back} Back to Settings</button>
            <h1 class="text-2xl font-bold tracking-tight">iOS TouchBinds</h1>
            <p class="text-sm text-muted-foreground">Touch gestures for the PinBoard canvas and mobile editor.</p>
          </div>
          <button id="reset-touchbinds-btn" class="rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-accent cursor-pointer">Reset defaults</button>
        </div>

        <div class="rounded-xl border border-border bg-card p-5 space-y-3">
          <h2 class="text-base font-semibold">Canvas Touch Gestures</h2>
          ${toggleRow("tb-pinch-zoom", "Pinch to Zoom", "Use two fingers to pinch in/out on the canvas board (10% - 400%).", tb.pinchZoom)}
          ${toggleRow("tb-two-finger-pan", "Two-Finger Pan", "Drag with two fingers anywhere on the canvas to pan even while drawing.", tb.twoFingerPan)}
          ${toggleRow("tb-double-tap", "Double-Tap Note Action", "Double-tap empty canvas to add a sticky note, or double-tap a note to edit it.", tb.doubleTapNote)}
          ${toggleRow("tb-single-pan", "Single-Finger Pan (Hand Tool)", "Drag with one finger when the Hand tool is active.", tb.singleFingerHandPan)}
        </div>

        <div class="rounded-xl border border-border bg-card p-5 space-y-3">
          <div>
            <h2 class="text-base font-semibold">Editable TouchBinds</h2>
            <p class="text-xs text-muted-foreground">Customize what each touch or trackpad gesture does on the canvas.</p>
          </div>
          <div class="divide-y divide-border">
            <div class="flex items-center justify-between gap-3 py-3 text-sm">
              <div class="min-w-0">
                <div class="font-medium">Double-Tap Empty Canvas</div>
                <div class="text-xs text-muted-foreground">Action when double-tapping blank space.</div>
              </div>
              <select id="tb-dbl-canvas" class="h-8 shrink-0 rounded-md border border-input bg-background px-2.5 text-xs font-medium">
                <option value="sticky" ${tb.doubleTapCanvasAction === "sticky" ? "selected" : ""}>Add Sticky Note</option>
                <option value="text" ${tb.doubleTapCanvasAction === "text" ? "selected" : ""}>Add Text Note</option>
                <option value="reset-zoom" ${tb.doubleTapCanvasAction === "reset-zoom" ? "selected" : ""}>Reset Zoom (100%)</option>
                <option value="disabled" ${tb.doubleTapCanvasAction === "disabled" ? "selected" : ""}>Disabled</option>
              </select>
            </div>
            <div class="flex items-center justify-between gap-3 py-3 text-sm">
              <div class="min-w-0">
                <div class="font-medium">Double-Tap Note</div>
                <div class="text-xs text-muted-foreground">Action when double-tapping an existing note.</div>
              </div>
              <select id="tb-dbl-item" class="h-8 shrink-0 rounded-md border border-input bg-background px-2.5 text-xs font-medium">
                <option value="edit" ${tb.doubleTapItemAction === "edit" ? "selected" : ""}>Edit Note</option>
                <option value="delete" ${tb.doubleTapItemAction === "delete" ? "selected" : ""}>Delete Note</option>
                <option value="disabled" ${tb.doubleTapItemAction === "disabled" ? "selected" : ""}>Disabled</option>
              </select>
            </div>
            <div class="flex items-center justify-between gap-3 py-3 text-sm">
              <div class="min-w-0">
                <div class="font-medium">Long-Press Empty Canvas</div>
                <div class="text-xs text-muted-foreground">Hold one finger for 0.5s on blank space.</div>
              </div>
              <select id="tb-long-press" class="h-8 shrink-0 rounded-md border border-input bg-background px-2.5 text-xs font-medium">
                <option value="sticky" ${tb.longPressAction === "sticky" ? "selected" : ""}>Add Sticky Note</option>
                <option value="text" ${tb.longPressAction === "text" ? "selected" : ""}>Add Text Note</option>
                <option value="disabled" ${tb.longPressAction === "disabled" ? "selected" : ""}>Disabled</option>
              </select>
            </div>
            <div class="flex items-center justify-between gap-3 py-3 text-sm">
              <div class="min-w-0">
                <div class="font-medium">Scroll Wheel (Mouse/Trackpad)</div>
                <div class="text-xs text-muted-foreground">Behavior when scrolling on external mouse or trackpad.</div>
              </div>
              <select id="tb-wheel-behavior" class="h-8 shrink-0 rounded-md border border-input bg-background px-2.5 text-xs font-medium">
                <option value="zoom-pan" ${tb.wheelBehavior === "zoom-pan" ? "selected" : ""}>Scroll = Zoom, Ctrl+Scroll = Pan</option>
                <option value="pan-ctrl-zoom" ${tb.wheelBehavior === "pan-ctrl-zoom" ? "selected" : ""}>Scroll = Pan, Ctrl+Scroll = Zoom</option>
                <option value="disabled" ${tb.wheelBehavior === "disabled" ? "selected" : ""}>Disabled</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderMarkdown(md) {
  const lines = String(md || "").split(/\r?\n/);
  let html = "";
  let inList = false;
  for (const raw of lines) {
    const line = esc(raw);
    if (/^###\s+/.test(line)) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h3 class="mt-4 mb-2 text-base font-semibold">${line.replace(/^###\s+/, "")}</h3>`;
    } else if (/^##\s+/.test(line)) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h2 class="mt-4 mb-2 text-lg font-semibold">${line.replace(/^##\s+/, "")}</h2>`;
    } else if (/^#\s+/.test(line)) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h2 class="mt-2 mb-3 text-xl font-bold">${line.replace(/^#\s+/, "")}</h2>`;
    } else if (/^-\s+/.test(line)) {
      if (!inList) { html += `<ul class="list-disc pl-5 space-y-1 text-sm">`; inList = true; }
      html += `<li>${line.replace(/^-\s+/, "")}</li>`;
    } else if (line.trim() === "") {
      if (inList) { html += "</ul>"; inList = false; }
    } else {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<p class="text-sm leading-relaxed">${line}</p>`;
    }
  }
  if (inList) html += "</ul>";
  return html;
}

function renderProjectVault() {
  const p = state.activeProject;
  if (!p) return `<div class="p-8 text-sm text-muted-foreground">Project not found.</div>`;
  const fq = state.projectFileFilter.trim().toLowerCase();
  const visibleFiles = p.files.filter((f) => !fq || f.file_name.toLowerCase().includes(fq));
  const activeFile = state.projectActiveTab === "README.md" ? null : p.files.find((f) => f.file_name === state.projectActiveTab);

  return `
    <div class="flex h-full flex-col">
      <header class="flex h-13 shrink-0 items-center justify-between border-b border-border px-4">
        <div class="flex items-center gap-3 min-w-0">
          <button data-nav="/projects" class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer">
            ${ICONS.back} <span>Projects</span>
          </button>
          <span class="font-semibold truncate">${esc(p.name)}</span>
          <div class="hidden sm:flex items-center gap-1.5">
            ${(p.languages || []).map((l) => `<span class="rounded bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">${esc(l)}</span>`).join("")}
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button id="vault-toggle-explorer" class="md:hidden inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium hover:bg-accent cursor-pointer">
            ${ICONS.files} <span>Files</span>
          </button>
          <label class="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-accent cursor-pointer">
            ${ICONS.upload} <span>Upload</span>
            <input id="vault-upload-input" type="file" multiple class="hidden" />
          </label>
          <button id="vault-delete-project" class="rounded-md border border-border p-1.5 text-muted-foreground hover:text-destructive cursor-pointer" title="Delete project">${ICONS.trash}</button>
        </div>
      </header>

      <div class="relative flex min-h-0 flex-1">
        <aside class="${state.mobileExplorerOpen ? "flex absolute inset-y-0 left-0 z-40 bg-card shadow-xl" : "hidden"} md:static md:flex w-60 shrink-0 flex-col border-r border-border bg-muted/20">
          <div class="flex items-center justify-between px-2 py-2 border-b border-border/60">
            <button id="vault-toggle-explorer-header" class="flex items-center gap-1 rounded px-1.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer">
              <span class="transition-transform ${state.explorerCollapsed ? "-rotate-90" : ""}">${ICONS.chevronDown}</span>
              <span>Explorer</span>
            </button>
            <div class="flex items-center gap-0.5">
              <button id="vault-new-folder-btn" class="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer" title="New folder">${ICONS.folder}</button>
              <button id="vault-new-file-btn" class="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer" title="New file">${ICONS.plus}</button>
            </div>
          </div>
          ${state.explorerCollapsed ? `<div class="p-3 text-xs text-muted-foreground">Explorer collapsed</div>` : `
          <div class="px-2.5 py-2">
            <input id="vault-file-filter" type="search" value="${esc(state.projectFileFilter)}" placeholder="Filter files" class="h-8 w-full rounded-md border border-input bg-background px-2.5 text-xs outline-none" />
          </div>
          <div id="vault-explorer-drop-root" data-drop-folder="" class="flex-1 overflow-y-auto px-1 pb-4 space-y-0.5 text-sm">
            ${(() => {
              const folders = {};
              getProjectFolders(p.id).forEach((d) => { if (!fq || d.toLowerCase().includes(fq)) folders[d] = []; });
              const rootFiles = [];
              visibleFiles.forEach((f) => {
                const parts = f.file_name.split("/");
                if (parts.length > 1) {
                  const dir = parts.slice(0, -1).join("/");
                  if (!folders[dir]) folders[dir] = [];
                  folders[dir].push(f);
                } else {
                  rootFiles.push(f);
                }
              });
              const renderFile = (f, indent) => `
                <div class="group flex items-center rounded-md ${state.projectActiveTab === f.file_name ? "bg-accent text-accent-foreground" : "hover:bg-accent/50"}" draggable="true" data-drag-file="${esc(f.id)}">
                  <button data-vault-open="${esc(f.file_name)}" class="flex min-w-0 flex-1 items-center gap-2 py-1.5 text-left text-xs font-medium cursor-pointer" style="padding-left:${indent}rem">
                    <span class="size-2 shrink-0 rounded-full" style="background:${langColor(f.language)}"></span>
                    <span class="truncate">${esc(f.file_name.split("/").pop())}</span>
                  </button>
                  <button data-vault-move-file="${esc(f.id)}" class="rounded p-1 text-muted-foreground hover:text-foreground cursor-pointer" title="Move to folder">${ICONS.folder}</button>
                  <button data-vault-del-file="${esc(f.id)}" class="mr-1 rounded p-1 text-muted-foreground hover:text-destructive cursor-pointer" title="Delete">${ICONS.trash}</button>
                </div>
              `;
              let html = "";
              if (!"readme.md".includes(fq) && fq) {} else {
                html += `
                  <button data-vault-open="README.md" class="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs font-medium cursor-pointer ${
                    state.projectActiveTab === "README.md" ? "bg-accent text-accent-foreground" : "hover:bg-accent/50"
                  }">
                    <span class="text-primary">${ICONS.files}</span>
                    <span class="truncate">README.md</span>
                  </button>
                `;
              }
              Object.keys(folders).sort().forEach((dir) => {
                const expanded = state.expandedFolders[dir] !== false;
                html += `
                  <div>
                    <button data-toggle-folder="${esc(dir)}" data-drop-folder="${esc(dir)}" class="flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-xs font-medium hover:bg-accent/50 cursor-pointer">
                      <span class="shrink-0 text-muted-foreground transition-transform ${expanded ? "" : "-rotate-90"}">${ICONS.chevronDown}</span>
                      <span class="shrink-0" style="color:#eab308">${expanded ? ICONS.folderOpen : ICONS.folder}</span>
                      <span class="truncate">${esc(dir)}</span>
                    </button>
                    ${expanded ? folders[dir].map((f) => renderFile(f, 2)).join("") : ""}
                  </div>
                `;
              });
              rootFiles.forEach((f) => { html += renderFile(f, 0.625); });
              return html;
            })()}
          </div>`}
        </aside>

        <section class="flex min-w-0 flex-1 flex-col bg-background">
          <div class="flex h-10 shrink-0 items-center overflow-x-auto border-b border-border bg-muted/20 px-2 gap-1">
            ${state.projectOpenTabs.map((tab) => `
              <div class="flex items-center gap-1.5 rounded-t-md border-b-2 px-3 py-1.5 text-xs font-medium ${
                state.projectActiveTab === tab ? "border-primary bg-background text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
              }">
                <button data-vault-tab="${esc(tab)}" class="cursor-pointer">${esc(tab)}</button>
                ${state.projectOpenTabs.length > 1 ? `<button data-vault-close-tab="${esc(tab)}" class="opacity-60 hover:opacity-100 cursor-pointer">${ICONS.x}</button>` : ""}
              </div>
            `).join("")}
          </div>

          <div class="min-h-0 flex-1 overflow-y-auto p-6">
            ${state.projectActiveTab === "README.md" ? `
              <div class="mx-auto max-w-3xl rounded-xl border border-border bg-card p-6">
                <div class="mb-4 flex items-center justify-between border-b border-border pb-3">
                  <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">README</span>
                  ${state.readmeEditMode
                    ? `<div class="flex gap-2">
                         <button id="readme-cancel-btn" class="rounded-md border border-border px-2.5 py-1 text-xs cursor-pointer">Cancel</button>
                         <button id="readme-save-btn" class="rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground cursor-pointer">Save</button>
                       </div>`
                    : `<button id="readme-edit-btn" class="rounded-md border border-border px-2.5 py-1 text-xs font-medium hover:bg-accent cursor-pointer">Edit</button>`
                  }
                </div>
                ${state.readmeEditMode
                  ? `<textarea id="readme-editor" rows="14" class="code-editor-area w-full rounded-md border border-input bg-background p-3 text-sm outline-none">${esc(p.readme)}</textarea>`
                  : `<div class="space-y-2">${renderMarkdown(p.readme)}</div>`
                }
              </div>
            ` : activeFile ? `
              <div class="flex h-full flex-col gap-3">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 text-xs text-muted-foreground">
                    <span class="size-2.5 rounded-full" style="background:${langColor(activeFile.language)}"></span>
                    <span class="font-medium text-foreground">${esc(activeFile.language)}</span>
                    <span>&middot;</span>
                    <span>${activeFile.size} bytes</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <button id="vault-copy-code" class="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-xs hover:bg-accent cursor-pointer">${ICONS.copy} Copy</button>
                    <button id="vault-download-code" class="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-xs hover:bg-accent cursor-pointer">${ICONS.download} Download</button>
                    <button id="vault-save-code" class="rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground hover:opacity-90 cursor-pointer">Save</button>
                  </div>
                </div>
                <textarea id="vault-code-editor" spellcheck="false" style="font-size:${Number(state.settings.editor_font_size || 13)}px" class="code-editor-area min-h-[420px] flex-1 w-full rounded-xl border border-border bg-card p-4 text-sm leading-relaxed outline-none focus:ring-2 focus:ring-ring">${esc(activeFile.content)}</textarea>
              </div>
            ` : `<div class="text-sm text-muted-foreground">Select a file from Explorer.</div>`}
          </div>
        </section>
      </div>
    </div>
  `;
}

function getConnCoords(fromItem, toItem) {
  const fx = fromItem.x + fromItem.width;
  const fy = fromItem.y + fromItem.height / 2;
  const tx = toItem.x;
  const ty = toItem.y + toItem.height / 2;
  const mx = (fx + tx) / 2;
  const my = Math.max(fy, ty) + 16;
  return `M ${fx} ${fy} Q ${mx} ${my} ${tx} ${ty}`;
}

function renderStrokePath(pts) {
  if (!pts || pts.length === 0) return "";
  return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
}

function renderBoardCanvas() {
  const b = state.activeBoard;
  if (!b) return `<div class="p-8 text-sm text-muted-foreground">Board not found.</div>`;
  const scale = (b.zoom || 100) / 100;
  const toolBtn = (id, icon, title) => `
    <button data-board-tool="${id}" title="${title}" class="shrink-0 rounded-md p-1.5 cursor-pointer transition ${
      state.boardTool === id ? "bg-accent text-accent-foreground ring-1 ring-border" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
    }">${icon}</button>
  `;

  return `
    <div id="board-viewport" class="relative h-full w-full overflow-hidden ${state.settings.canvas_grid !== "false" ? "board-canvas-bg" : "bg-background"} select-none">
      <div class="pointer-events-auto absolute top-3 right-3 left-3 z-30 rounded-xl border border-border bg-card/95 px-2.5 py-2 shadow-lg backdrop-blur" style="max-width:100%">
        <div class="flex items-center gap-1 mb-1.5">
          <button data-nav="/boards" class="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium hover:bg-accent cursor-pointer shrink-0">${ICONS.back}</button>
          <span class="text-sm font-semibold truncate flex-1 min-w-0">${esc(b.name)}</span>
          <span id="board-save-status" class="shrink-0 text-xs text-muted-foreground">${esc(state.boardSaveLabel)}</span>
        </div>
        <div class="flex items-center gap-1 overflow-x-auto" style="-webkit-overflow-scrolling:touch">
          ${toolBtn("hand", ICONS.hand, "Hand")}
          ${toolBtn("select", ICONS.pointer, "Select")}
          ${toolBtn("pen", ICONS.pen, "Pen")}
          ${toolBtn("highlighter", ICONS.highlighter, "HL")}
          ${toolBtn("marker", ICONS.marker, "Marker")}
          ${toolBtn("eraser", ICONS.eraser, "Eraser")}
          <span class="mx-0.5 h-4 w-px bg-border shrink-0"></span>
          <button id="board-add-sticky" title="Add Sticky" class="rounded-md p-1.5 text-muted-foreground hover:bg-accent cursor-pointer shrink-0">${ICONS.sticky}</button>
          <button id="board-add-text" title="Text" class="rounded-md p-1.5 text-muted-foreground hover:bg-accent cursor-pointer shrink-0">${ICONS.text}</button>
          <label title="Image" class="rounded-md p-1.5 text-muted-foreground hover:bg-accent cursor-pointer shrink-0">
            ${ICONS.image}
            <input id="board-add-image-input" type="file" accept="image/*" class="hidden" />
          </label>
          <button id="board-add-link" title="Link" class="rounded-md p-1.5 text-muted-foreground hover:bg-accent cursor-pointer shrink-0">${ICONS.link}</button>
          <span class="mx-0.5 h-4 w-px bg-border shrink-0"></span>
          ${INK_COLORS.map((c) => `
            <button data-board-ink="${c.id}" class="size-4 shrink-0 rounded-full border cursor-pointer ${state.boardInk === c.id ? "ring-2 ring-primary ring-offset-1" : "border-black/20"}" style="background:${c.hex}"></button>
          `).join("")}
          <input id="board-stroke-width" type="range" min="1" max="16" value="${state.boardStrokeWidth}" class="w-16 shrink-0 accent-primary" title="Stroke size" />
          <span class="mx-0.5 h-4 w-px bg-border shrink-0"></span>
          <button id="board-undo" title="Undo" class="rounded-md p-1 text-muted-foreground hover:bg-accent cursor-pointer shrink-0 ${state.boardUndo.length ? "" : "opacity-40"}">${ICONS.undo}</button>
          <button id="board-redo" title="Redo" class="rounded-md p-1 text-muted-foreground hover:bg-accent cursor-pointer shrink-0 ${state.boardRedo.length ? "" : "opacity-40"}">${ICONS.redo}</button>
          <span class="mx-0.5 h-4 w-px bg-border shrink-0"></span>
          <button id="board-zoom-out" title="Zoom out" class="rounded-md p-1 text-muted-foreground hover:bg-accent cursor-pointer shrink-0">${ICONS.minus}</button>
          <button id="board-zoom-reset" title="Reset" class="rounded-md px-1.5 py-0.5 text-xs font-medium hover:bg-accent cursor-pointer shrink-0">${Math.round(b.zoom || 100)}%</button>
          <button id="board-zoom-in" title="Zoom in" class="rounded-md p-1 text-muted-foreground hover:bg-accent cursor-pointer shrink-0">${ICONS.plus}</button>
          <button id="board-zoom-fit" title="Fit all" class="rounded-md p-1 text-muted-foreground hover:bg-accent cursor-pointer shrink-0">${ICONS.fit}</button>
          <span class="mx-0.5 h-4 w-px bg-border shrink-0"></span>
          <button id="board-draw-layer" title="Toggle drawing layer" class="shrink-0 rounded-md border border-border px-2 py-0.5 text-[11px] font-medium hover:bg-accent cursor-pointer">${state.boardDrawOver ? "Over" : "Under"}</button>
          ${(state.selectedItemId || state.selectedStrokeId) ? `
            <button id="board-layer-front" title="Bring to Front" class="shrink-0 rounded-md border border-border px-2 py-0.5 text-[11px] font-medium hover:bg-accent cursor-pointer">Front</button>
            <button id="board-layer-back" title="Send to Back" class="shrink-0 rounded-md border border-border px-2 py-0.5 text-[11px] font-medium hover:bg-accent cursor-pointer">Back</button>
            <button id="board-sel-delete" title="Delete selected" class="shrink-0 rounded-md p-1 text-destructive hover:bg-destructive/10 cursor-pointer">${ICONS.trash}</button>
          ` : ""}
        </div>
      </div>

      <div id="board-world" class="absolute top-0 left-0 origin-top-left" style="transform:translate(${b.pan_x}px, ${b.pan_y}px) scale(${scale})">
        <svg id="board-svg-back" class="pointer-events-none absolute top-0 left-0 overflow-visible" style="z-index:0" width="1" height="1">
          <defs>
            <marker id="board-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" class="fill-ink-1"></path>
            </marker>
          </defs>
          ${b.connections.map((c) => {
            const f = b.items.find((i) => i.id === c.from_item);
            const ti = b.items.find((i) => i.id === c.to_item);
            if (!f || !ti) return "";
            const d = getConnCoords(f, ti);
            return `
              <g>
                <path d="${d}" fill="none" stroke="transparent" stroke-width="14" class="pointer-events-auto cursor-pointer" data-del-conn="${esc(c.id)}"></path>
                <path d="${d}" fill="none" stroke-width="2" class="stroke-ink-1" marker-end="url(#board-arrow)"></path>
              </g>
            `;
          }).join("")}
          ${b.strokes.filter((s) => (s.z_order ?? 9000) < 5000).map((s) => {
            const d = renderStrokePath(s.points);
            const ink = INK_COLORS.find((c) => c.id === s.color) || INK_COLORS[0];
            const op = s.tool === "highlighter" ? 0.35 : 1;
            const sw = s.tool === "highlighter" ? Math.max(12, s.width * 2.5) : s.width;
            const selCls = state.selectedStrokeId === s.id ? "stroke-sel" : "";
            return `<path d="${d}" fill="none" stroke="${ink.hex}" stroke-opacity="${op}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" data-stroke-id="${esc(s.id)}" class="pointer-events-auto cursor-pointer ${selCls}"></path>`;
          }).join("")}
        </svg>

        ${b.items.map((it) => {
          const sel = state.selectedItemId === it.id ? "note-selected" : "";
          const pinBtn = `<button data-pin-item="${esc(it.id)}" title="${it.pinned ? "Unpin" : "Pin"}" class="rounded p-0.5 hover:bg-black/10 cursor-pointer ${it.pinned ? "opacity-100" : "opacity-0 group-hover:opacity-100"}">${ICONS.pin}</button>`;
          const delBtn = `<button data-del-item="${esc(it.id)}" title="Delete" class="rounded p-0.5 hover:bg-black/10 ${state.selectedItemId === it.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"} cursor-pointer">${ICONS.trash}</button>`;
          const handles = `
            <div data-resize-item="${esc(it.id)}" class="absolute right-0 bottom-0 size-4 cursor-nwse-resize"></div>
            <div data-connect-item="${esc(it.id)}" class="absolute top-1/2 -right-2.5 size-4 -translate-y-1/2 cursor-crosshair rounded-full border border-border bg-background opacity-0 group-hover:opacity-100" title="Drag to connect"></div>
          `;

          if (it.type === "link") {
            return `
              <div data-item-id="${esc(it.id)}" style="width:${it.width}px;height:${it.height}px;transform:translate(${it.x}px,${it.y}px);z-index:${it.z_order}" class="group absolute top-0 left-0 flex flex-col overflow-hidden rounded-sm border border-border bg-card text-card-foreground shadow-sm ${it.pinned ? "cursor-default" : "cursor-move"} ${sel}">
                <div class="flex h-full flex-col gap-1 p-3 text-sm">
                  <div class="flex items-center justify-between gap-1">
                    <span class="truncate font-medium">${esc(it.link_title || "Link")}</span>
                    <div class="flex items-center gap-0.5">${pinBtn}${delBtn}</div>
                  </div>
                  <a href="${esc(it.url)}" target="_blank" rel="noreferrer" class="truncate text-muted-foreground underline underline-offset-2">${esc(it.url)}</a>
                </div>
                ${handles}
              </div>
            `;
          }
          if (it.type === "image") {
            return `
              <div data-item-id="${esc(it.id)}" style="width:${it.width}px;height:${it.height}px;transform:translate(${it.x}px,${it.y}px);z-index:${it.z_order}" class="group absolute top-0 left-0 flex flex-col overflow-hidden rounded-sm border border-border bg-card shadow-md ${it.pinned ? "cursor-default" : "cursor-move"} ${sel}">
                <div class="absolute top-1.5 right-1.5 z-10 flex gap-1 rounded bg-background/80 p-0.5">${pinBtn}${delBtn}</div>
                <img src="${esc(it.image || "")}" alt="" class="h-full w-full object-contain pointer-events-none" />
                ${handles}
              </div>
            `;
          }
          const colorCls = it.type === "text" ? "border border-border bg-card text-card-foreground" : `${NOTE_COLORS[it.color] || NOTE_COLORS.yellow} shadow-md`;
          return `
            <div data-item-id="${esc(it.id)}" style="width:${it.width}px;height:${it.height}px;transform:translate(${it.x}px,${it.y}px);z-index:${it.z_order}" class="group absolute top-0 left-0 flex flex-col overflow-hidden rounded-sm ${colorCls} ${it.pinned ? "cursor-default" : "cursor-move"} ${sel}">
              <div class="absolute top-1.5 right-1.5 z-10 flex items-center gap-0.5">${pinBtn}${delBtn}</div>
              <p class="h-full overflow-hidden p-3 break-words whitespace-pre-wrap" style="font-size:${calcNoteFontSize(it)}px;line-height:1.35">${esc(it.text)}</p>
              ${handles}
            </div>
          `;
        }).join("")}
        <svg id="board-svg-front" class="pointer-events-none absolute top-0 left-0 overflow-visible" style="z-index:9000" width="1" height="1">
          ${b.strokes.filter((s) => (s.z_order ?? 9000) >= 5000).map((s) => {
            const d = renderStrokePath(s.points);
            const ink = INK_COLORS.find((c) => c.id === s.color) || INK_COLORS[0];
            const op = s.tool === "highlighter" ? 0.35 : 1;
            const sw = s.tool === "highlighter" ? Math.max(12, s.width * 2.5) : s.width;
            const selCls = state.selectedStrokeId === s.id ? "stroke-sel" : "";
            return `<path d="${d}" fill="none" stroke="${ink.hex}" stroke-opacity="${op}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" data-stroke-id="${esc(s.id)}" class="pointer-events-auto cursor-pointer ${selCls}"></path>`;
          }).join("")}
          <path id="temp-stroke-path" d="" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>
          <path id="temp-conn-path" d="" fill="none" stroke-width="2" stroke-dasharray="5 4" class="stroke-ink-1"></path>
        </svg>
      </div>

      <div class="hidden sm:block pointer-events-none absolute right-4 bottom-4 z-20 h-28 w-44 overflow-hidden rounded-lg border border-border bg-card/85 shadow-md backdrop-blur">
        ${b.items.map((it) => `
          <div style="left:${Math.max(4, Math.min(156, (it.x + 200) * 0.1))}px;top:${Math.max(4, Math.min(96, (it.y + 100) * 0.1))}px;width:${Math.max(8, it.width * 0.1)}px;height:${Math.max(6, it.height * 0.1)}px" class="absolute rounded-[2px] bg-primary/60"></div>
        `).join("")}
      </div>
    </div>
  `;
}

function render() {
  const app = document.getElementById("app");
  const path = window.location.pathname;
  let mainHtml = "";
  if (path === "/") mainHtml = renderHome();
  else if (path === "/boards") mainHtml = renderBoardsList();
  else if (path.startsWith("/boards/")) mainHtml = renderBoardCanvas();
  else if (path === "/projects") mainHtml = renderProjectsList();
  else if (path.startsWith("/projects/")) mainHtml = renderProjectVault();
  else if (path === "/files") mainHtml = renderFilesList();
  else if (path === "/settings") mainHtml = renderSettings();
  else if (path === "/shortcuts") mainHtml = renderShortcuts();
  else mainHtml = renderHome();

  app.innerHTML = `${renderSidebar()}<main class="ios-safe-top min-w-0 w-full flex-1 overflow-hidden bg-background">${mainHtml}</main>${renderMobileTabBar()}`;
  wireEvents();
}

function showModal(title, bodyHtml, onSubmit) {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div id="modal-bg" class="modal-backdrop">
      <form id="modal-form" class="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-semibold">${esc(title)}</h3>
          <button type="button" id="modal-close" class="rounded p-1 hover:bg-accent cursor-pointer">${ICONS.x}</button>
        </div>
        <div class="space-y-3">${bodyHtml}</div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" id="modal-cancel" class="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-accent cursor-pointer">Cancel</button>
          <button type="submit" class="rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90 cursor-pointer">Save</button>
        </div>
      </form>
    </div>
  `;
  const close = () => { root.innerHTML = ""; };
  root.querySelector("#modal-close").onclick = close;
  root.querySelector("#modal-cancel").onclick = close;
  root.querySelector("#modal-bg").onclick = (e) => { if (e.target.id === "modal-bg") close(); };
  root.querySelector("#modal-form").onsubmit = async (e) => {
    e.preventDefault();
    await onSubmit(root.querySelector("#modal-form"));
    close();
  };
}

function openNewBoardModal() {
  showModal("New board", `
    <div class="space-y-1">
      <label class="text-xs font-medium">Name</label>
      <input name="name" required placeholder="Untitled board" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
    </div>
    <div class="space-y-1">
      <label class="text-xs font-medium">Description</label>
      <input name="description" placeholder="Optional description" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
    </div>
  `, async (form) => {
    const b = await api("POST", "/api/boards", { name: form.name.value, description: form.description.value });
    navigate(`/boards/${b.id}`);
  });
}

function openNewProjectModal() {
  showModal("New project", `
    <div class="space-y-1">
      <label class="text-xs font-medium">Name</label>
      <input name="name" required placeholder="My project" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
    </div>
    <div class="space-y-1">
      <label class="text-xs font-medium">Description</label>
      <input name="description" placeholder="Short description" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
    </div>
  `, async (form) => {
    const p = await api("POST", "/api/projects", { name: form.name.value, description: form.description.value });
    navigate(`/projects/${p.id}`);
  });
}

function openNewFileModal(defaultProjectId) {
  const projs = state.dashboard.projects;
  if (!projs.length) {
    toast("Create a project first.");
    return;
  }
  showModal("New project file", `
    <div class="space-y-1">
      <label class="text-xs font-medium">Project</label>
      <select name="project_id" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
        ${projs.map((p) => `<option value="${esc(p.id)}" ${p.id === defaultProjectId ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
      </select>
    </div>
    <div class="space-y-1">
      <label class="text-xs font-medium">File Name</label>
      <input name="file_name" required placeholder="index.js" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
    </div>
    <div class="space-y-1">
      <label class="text-xs font-medium">Description</label>
      <input name="description" placeholder="Optional description" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
    </div>
  `, async (form) => {
    const fn = form.file_name.value.trim();
    const created = await api("POST", "/api/files", {
      project_id: form.project_id.value,
      file_name: fn,
      language: detectLanguage(fn),
      description: form.description.value,
      content: "",
    });
    if (state.activeProject) {
      state.activeProject = await api("GET", `/api/projects/${state.activeProject.id}`);
      if (!state.projectOpenTabs.includes(created.file_name)) state.projectOpenTabs.push(created.file_name);
      state.projectActiveTab = created.file_name;
      render();
    } else {
      await routeChanged();
    }
    toast("File created");
  });
}

let boardSaveTimer = null;
function scheduleBoardSave() {
  state.boardSaveLabel = "Saving...";
  const st = document.getElementById("board-save-status");
  if (st) st.textContent = "Saving...";
  clearTimeout(boardSaveTimer);
  boardSaveTimer = setTimeout(async () => {
    if (!state.activeBoard) return;
    await api("POST", `/api/boards/${state.activeBoard.id}/save`, {
      zoom: state.activeBoard.zoom,
      pan_x: state.activeBoard.pan_x,
      pan_y: state.activeBoard.pan_y,
      items: state.activeBoard.items,
      strokes: state.activeBoard.strokes,
      connections: state.activeBoard.connections,
    });
    state.boardSaveLabel = "Saved";
    const el = document.getElementById("board-save-status");
    if (el) el.textContent = "Saved";
  }, 250);
}

function pushBoardUndo() {
  if (!state.activeBoard) return;
  state.boardUndo.push(JSON.stringify({
    items: state.activeBoard.items,
    strokes: state.activeBoard.strokes,
    connections: state.activeBoard.connections,
  }));
  if (state.boardUndo.length > 40) state.boardUndo.shift();
  state.boardRedo = [];
}

function wireEvents() {
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.onclick = () => navigate(el.dataset.nav);
  });
  const sbBtn = document.getElementById("toggle-sidebar-btn");
  if (sbBtn) sbBtn.onclick = () => { state.sidebarCollapsed = !state.sidebarCollapsed; render(); };

  const homeNewBoard = document.getElementById("home-new-board");
  if (homeNewBoard) homeNewBoard.onclick = openNewBoardModal;
  const homeNewProj = document.getElementById("home-new-project");
  if (homeNewProj) homeNewProj.onclick = openNewProjectModal;

  const addBoardBtn = document.getElementById("add-board-btn");
  if (addBoardBtn) addBoardBtn.onclick = openNewBoardModal;
  const boardsSearch = document.getElementById("boards-search");
  if (boardsSearch) boardsSearch.oninput = (e) => { state.boardQuery = e.target.value; render(); document.getElementById("boards-search")?.focus(); };
  document.querySelectorAll("[data-rename-board]").forEach((btn) => {
    btn.onclick = () => {
      const b = state.dashboard.boards.find((x) => x.id === btn.dataset.renameBoard);
      if (!b) return;
      showModal("Rename board", `<input name="name" value="${esc(b.name)}" required class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />`, async (form) => {
        await api("POST", `/api/boards/${b.id}/save`, { name: form.name.value });
        await routeChanged();
      });
    };
  });
  document.querySelectorAll("[data-delete-board]").forEach((btn) => {
    btn.onclick = async () => {
      await api("DELETE", `/api/boards/${btn.dataset.deleteBoard}`);
      await routeChanged();
      toast("Board deleted");
    };
  });

  const addProjBtn = document.getElementById("add-project-btn");
  if (addProjBtn) addProjBtn.onclick = openNewProjectModal;
  const projSearch = document.getElementById("projects-search");
  if (projSearch) projSearch.oninput = (e) => { state.projectQuery = e.target.value; render(); document.getElementById("projects-search")?.focus(); };

  const addFileGlobal = document.getElementById("add-file-global-btn");
  if (addFileGlobal) addFileGlobal.onclick = () => openNewFileModal(state.dashboard.projects[0]?.id);
  const filesSearch = document.getElementById("files-search");
  if (filesSearch) filesSearch.oninput = (e) => { state.fileQuery = e.target.value; render(); document.getElementById("files-search")?.focus(); };
  const langFilter = document.getElementById("files-lang-filter");
  if (langFilter) langFilter.onchange = (e) => { state.fileLangFilter = e.target.value; render(); };
  const projFilter = document.getElementById("files-project-filter");
  if (projFilter) projFilter.onchange = (e) => { state.fileProjectFilter = e.target.value; render(); };

  document.querySelectorAll("[data-open-file-sheet]").forEach((btn) => {
    btn.onclick = () => {
      state.selectedFileRecord = state.dashboard.files.find((f) => f.id === btn.dataset.openFileSheet) || null;
      render();
    };
  });
  document.querySelectorAll("[data-delete-file]").forEach((btn) => {
    btn.onclick = async () => {
      await api("DELETE", `/api/files/${btn.dataset.deleteFile}`);
      await routeChanged();
      toast("File deleted");
    };
  });
  const closeSheet = () => { state.selectedFileRecord = null; render(); };
  if (document.getElementById("close-file-sheet")) document.getElementById("close-file-sheet").onclick = closeSheet;
  if (document.getElementById("sheet-cancel")) document.getElementById("sheet-cancel").onclick = closeSheet;
  if (document.getElementById("file-sheet-backdrop")) {
    document.getElementById("file-sheet-backdrop").onclick = (e) => { if (e.target.id === "file-sheet-backdrop") closeSheet(); };
  }
  if (document.getElementById("sheet-save-file")) {
    document.getElementById("sheet-save-file").onclick = async () => {
      const rec = state.selectedFileRecord;
      await api("POST", `/api/files/${rec.id}/save`, {
        file_name: document.getElementById("sheet-file-name").value,
        language: document.getElementById("sheet-file-lang").value,
        project_id: document.getElementById("sheet-file-project").value,
        description: document.getElementById("sheet-file-desc").value,
      });
      state.selectedFileRecord = null;
      await routeChanged();
      toast("File saved");
    };
  }
  if (document.getElementById("sheet-delete-file")) {
    document.getElementById("sheet-delete-file").onclick = async () => {
      await api("DELETE", `/api/files/${state.selectedFileRecord.id}`);
      state.selectedFileRecord = null;
      await routeChanged();
      toast("File deleted");
    };
  }

  document.querySelectorAll("[data-pick-theme]").forEach((btn) => {
    btn.onclick = async () => {
      state.settings = await api("POST", "/api/settings", { theme: btn.dataset.pickTheme });
      applyTheme(state.settings);
      render();
      toast("Theme saved");
    };
  });
  const modeBtn = document.getElementById("toggle-color-mode");
  if (modeBtn) {
    modeBtn.onclick = async () => {
      const next = state.settings.color_mode === "dark" ? "light" : "dark";
      state.settings = await api("POST", "/api/settings", { color_mode: next });
      applyTheme(state.settings);
      render();
    };
  }
  const exportBtn = document.getElementById("export-backup-btn");
  if (exportBtn) {
    exportBtn.onclick = async () => {
      const data = await exportBackup();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `pinboard-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      toast("Backup exported");
    };
  }
  const importInput = document.getElementById("import-backup-input");
  if (importInput) {
    importInput.onchange = async () => {
      const file = importInput.files && importInput.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        await importBackup(parsed);
        toast("Backup restored");
        await routeChanged();
      } catch (err) {
        toast("Invalid backup file");
      }
    };
  }

  const prefGrid = document.getElementById("pref-canvas-grid");
  if (prefGrid) {
    prefGrid.onchange = async () => {
      state.settings = await api("POST", "/api/settings", { canvas_grid: prefGrid.checked ? "true" : "false" });
      toast("Canvas grid updated");
    };
  }
  const prefZoom = document.getElementById("pref-default-zoom");
  if (prefZoom) {
    prefZoom.onchange = async () => {
      state.settings = await api("POST", "/api/settings", { default_zoom: prefZoom.value });
      toast("Default zoom updated");
    };
  }
  const prefEditorFont = document.getElementById("pref-editor-font");
  if (prefEditorFont) {
    prefEditorFont.onchange = async () => {
      state.settings = await api("POST", "/api/settings", { editor_font_size: prefEditorFont.value });
      toast("Editor font size updated");
    };
  }

  const saveProfBtn = document.getElementById("save-profile-btn");
  if (saveProfBtn) {
    saveProfBtn.onclick = async () => {
      state.settings = await api("POST", "/api/settings", {
        user_name: document.getElementById("settings-name").value,
        user_email: document.getElementById("settings-email").value,
      });
      render();
      toast("Profile saved");
    };
  }

  const tbPinch = document.getElementById("tb-pinch-zoom");
  if (tbPinch) tbPinch.onchange = () => { const tb = getTouchBinds(); tb.pinchZoom = tbPinch.checked; saveTouchBinds(tb); toast("TouchBind updated"); };
  const tbTwoPan = document.getElementById("tb-two-finger-pan");
  if (tbTwoPan) tbTwoPan.onchange = () => { const tb = getTouchBinds(); tb.twoFingerPan = tbTwoPan.checked; saveTouchBinds(tb); toast("TouchBind updated"); };
  const tbDouble = document.getElementById("tb-double-tap");
  if (tbDouble) tbDouble.onchange = () => { const tb = getTouchBinds(); tb.doubleTapNote = tbDouble.checked; saveTouchBinds(tb); toast("TouchBind updated"); };
  const tbSinglePan = document.getElementById("tb-single-pan");
  if (tbSinglePan) tbSinglePan.onchange = () => { const tb = getTouchBinds(); tb.singleFingerHandPan = tbSinglePan.checked; saveTouchBinds(tb); toast("TouchBind updated"); };
  const tbDblCanvas = document.getElementById("tb-dbl-canvas");
  if (tbDblCanvas) tbDblCanvas.onchange = () => { const tb = getTouchBinds(); tb.doubleTapCanvasAction = tbDblCanvas.value; saveTouchBinds(tb); toast("TouchBind updated"); };
  const tbDblItem = document.getElementById("tb-dbl-item");
  if (tbDblItem) tbDblItem.onchange = () => { const tb = getTouchBinds(); tb.doubleTapItemAction = tbDblItem.value; saveTouchBinds(tb); toast("TouchBind updated"); };
  const tbLongPress = document.getElementById("tb-long-press");
  if (tbLongPress) tbLongPress.onchange = () => { const tb = getTouchBinds(); tb.longPressAction = tbLongPress.value; saveTouchBinds(tb); toast("TouchBind updated"); };
  const tbWheel = document.getElementById("tb-wheel-behavior");
  if (tbWheel) tbWheel.onchange = () => { const tb = getTouchBinds(); tb.wheelBehavior = tbWheel.value; saveTouchBinds(tb); toast("TouchBind updated"); };
  const resetTb = document.getElementById("reset-touchbinds-btn");
  if (resetTb) resetTb.onclick = () => { saveTouchBinds({ ...DEFAULT_TOUCHBINDS }); render(); toast("TouchBinds reset"); };

  wireProjectVaultEvents();
  wireBoardEvents();
}

function wireProjectVaultEvents() {
  if (!state.activeProject) return;
  const p = state.activeProject;

  const toggleExpHdr = document.getElementById("vault-toggle-explorer-header");
  if (toggleExpHdr) toggleExpHdr.onclick = () => { state.explorerCollapsed = !state.explorerCollapsed; render(); };

  const newFolderBtn = document.getElementById("vault-new-folder-btn");
  if (newFolderBtn) newFolderBtn.onclick = () => {
    showModal("New folder", `
      <input name="folder_name" required placeholder="e.g. src/utils" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" />
    `, (form) => {
      const dir = form.folder_name.value.trim().replace(/^\/+|\/+$/g, "");
      if (!dir) return;
      const list = getProjectFolders(p.id);
      list.push(dir);
      saveProjectFolders(p.id, list);
      state.expandedFolders[dir] = true;
      state.explorerCollapsed = false;
      render();
      toast(`Folder "${dir}" created`);
    });
  };

  document.querySelectorAll("[data-toggle-folder]").forEach((btn) => {
    btn.onclick = () => {
      const dir = btn.dataset.toggleFolder;
      state.expandedFolders[dir] = state.expandedFolders[dir] === false;
      render();
    };
  });

  document.querySelectorAll("[data-vault-move-file]").forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const f = p.files.find((x) => x.id === btn.dataset.vaultMoveFile);
      if (!f) return;
      const allDirs = Array.from(new Set([
        ...getProjectFolders(p.id),
        ...p.files.map((x) => x.file_name.includes("/") ? x.file_name.split("/").slice(0, -1).join("/") : "").filter(Boolean),
      ])).sort();
      const base = f.file_name.split("/").pop();
      showModal(`Move ${base}`, `
        <select name="target_dir" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
          <option value="">/ (Root)</option>
          ${allDirs.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join("")}
        </select>
      `, async (form) => {
        const dir = form.target_dir.value;
        const nextName = dir ? `${dir}/${base}` : base;
        await api("POST", `/api/files/${f.id}/save`, { file_name: nextName });
        state.projectOpenTabs = state.projectOpenTabs.map((tb) => tb === f.file_name ? nextName : tb);
        if (state.projectActiveTab === f.file_name) state.projectActiveTab = nextName;
        state.activeProject = await api("GET", `/api/projects/${p.id}`);
        render();
        toast("File moved");
      });
    };
  });

  document.querySelectorAll("[data-drag-file]").forEach((row) => {
    row.ondragstart = (e) => {
      e.dataTransfer.setData("text/pinboard-file-id", row.dataset.dragFile);
      e.dataTransfer.effectAllowed = "move";
    };
  });

  document.querySelectorAll("[data-drop-folder]").forEach((target) => {
    target.ondragover = (e) => {
      e.preventDefault();
      e.stopPropagation();
      target.classList.add("drop-target-active");
    };
    target.ondragleave = (e) => {
      e.stopPropagation();
      target.classList.remove("drop-target-active");
    };
    target.ondrop = async (e) => {
      e.preventDefault();
      e.stopPropagation();
      target.classList.remove("drop-target-active");
      const dir = target.dataset.dropFolder || "";
      const fid = e.dataTransfer.getData("text/pinboard-file-id");
      if (fid) {
        const f = p.files.find((x) => x.id === fid);
        if (!f) return;
        const base = f.file_name.split("/").pop();
        const nextName = dir ? `${dir}/${base}` : base;
        if (nextName === f.file_name) return;
        await api("POST", `/api/files/${f.id}/save`, { file_name: nextName });
        state.projectOpenTabs = state.projectOpenTabs.map((tb) => tb === f.file_name ? nextName : tb);
        if (state.projectActiveTab === f.file_name) state.projectActiveTab = nextName;
        if (dir) state.expandedFolders[dir] = true;
        state.activeProject = await api("GET", `/api/projects/${p.id}`);
        render();
        toast(`Moved to ${dir || "root"}`);
      } else if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        for (const file of e.dataTransfer.files) {
          const text = await file.text();
          const nextName = dir ? `${dir}/${file.name}` : file.name;
          await api("POST", "/api/files", {
            project_id: p.id,
            file_name: nextName,
            language: detectLanguage(file.name),
            description: "",
            content: text,
          });
        }
        if (dir) state.expandedFolders[dir] = true;
        state.activeProject = await api("GET", `/api/projects/${p.id}`);
        render();
        toast(`Uploaded into ${dir || "root"}`);
      }
    };
  });

  const newFileBtn = document.getElementById("vault-new-file-btn");
  if (newFileBtn) newFileBtn.onclick = () => openNewFileModal(p.id);

  const toggleExp = document.getElementById("vault-toggle-explorer");
  if (toggleExp) toggleExp.onclick = () => { state.mobileExplorerOpen = !state.mobileExplorerOpen; render(); };
  const filterInput = document.getElementById("vault-file-filter");
  if (filterInput) filterInput.oninput = (e) => { state.projectFileFilter = e.target.value; render(); document.getElementById("vault-file-filter")?.focus(); };

  const delProj = document.getElementById("vault-delete-project");
  if (delProj) delProj.onclick = async () => { await api("DELETE", `/api/projects/${p.id}`); navigate("/projects"); toast("Project deleted"); };

  const uploadInput = document.getElementById("vault-upload-input");
  if (uploadInput) {
    uploadInput.onchange = async (e) => {
      for (const file of e.target.files) {
        const text = await file.text();
        await api("POST", "/api/files", {
          project_id: p.id,
          file_name: file.name,
          language: detectLanguage(file.name),
          description: "",
          content: text,
        });
      }
      state.activeProject = await api("GET", `/api/projects/${p.id}`);
      render();
      toast("Uploaded");
    };
  }

  document.querySelectorAll("[data-vault-open]").forEach((btn) => {
    btn.onclick = () => {
      state.mobileExplorerOpen = false;
      const name = btn.dataset.vaultOpen;
      if (!state.projectOpenTabs.includes(name)) state.projectOpenTabs.push(name);
      state.projectActiveTab = name;
      render();
    };
  });
  document.querySelectorAll("[data-vault-tab]").forEach((btn) => {
    btn.onclick = () => { state.projectActiveTab = btn.dataset.vaultTab; render(); };
  });
  document.querySelectorAll("[data-vault-close-tab]").forEach((btn) => {
    btn.onclick = () => {
      const name = btn.dataset.vaultCloseTab;
      state.projectOpenTabs = state.projectOpenTabs.filter((t) => t !== name);
      if (state.projectActiveTab === name) state.projectActiveTab = state.projectOpenTabs[0] || "README.md";
      render();
    };
  });
  document.querySelectorAll("[data-vault-del-file]").forEach((btn) => {
    btn.onclick = async () => {
      await api("DELETE", `/api/files/${btn.dataset.vaultDelFile}`);
      state.activeProject = await api("GET", `/api/projects/${p.id}`);
      render();
      toast("File deleted");
    };
  });

  const editReadme = document.getElementById("readme-edit-btn");
  if (editReadme) editReadme.onclick = () => { state.readmeEditMode = true; render(); };
  const cancelReadme = document.getElementById("readme-cancel-btn");
  if (cancelReadme) cancelReadme.onclick = () => { state.readmeEditMode = false; render(); };
  const saveReadme = document.getElementById("readme-save-btn");
  if (saveReadme) {
    saveReadme.onclick = async () => {
      const readme = document.getElementById("readme-editor").value;
      state.activeProject = await api("POST", `/api/projects/${p.id}/save`, { readme });
      state.readmeEditMode = false;
      render();
      toast("README saved");
    };
  }

  const activeFile = p.files.find((f) => f.file_name === state.projectActiveTab);
  const saveCode = document.getElementById("vault-save-code");
  if (saveCode && activeFile) {
    saveCode.onclick = async () => {
      const content = document.getElementById("vault-code-editor").value;
      await api("POST", `/api/files/${activeFile.id}/save`, { content });
      state.activeProject = await api("GET", `/api/projects/${p.id}`);
      render();
      toast("File saved");
    };
  }
  const copyCode = document.getElementById("vault-copy-code");
  if (copyCode) {
    copyCode.onclick = async () => {
      await navigator.clipboard.writeText(document.getElementById("vault-code-editor").value);
      toast("Copied to clipboard");
    };
  }
  const dlCode = document.getElementById("vault-download-code");
  if (dlCode && activeFile) {
    dlCode.onclick = () => {
      const blob = new Blob([document.getElementById("vault-code-editor").value], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = activeFile.file_name;
      a.click();
    };
  }
}

function wireBoardEvents() {
  const b = state.activeBoard;
  const vp = document.getElementById("board-viewport");
  if (!b || !vp) return;

  // Multi-touch Pinch-to-Zoom & Two-Finger Pan for iOS
  let gestureActive = false;
  let gDist0 = 0, gZoom0 = 100, gMidX0 = 0, gMidY0 = 0, gPanX0 = 0, gPanY0 = 0;
  let lastTapTime = 0, lastTapX = 0, lastTapY = 0;

  let lpTimer = null, lpX = 0, lpY = 0;
  const clearLp = () => { if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; } };

  vp.addEventListener("touchstart", (e) => {
    clearLp();
    const tb = getTouchBinds();
    if (e.touches.length === 1 && tb.longPressAction !== "disabled" && !e.target.closest("[data-item-id]") && !e.target.closest("button")) {
      const t = e.touches[0];
      lpX = t.clientX; lpY = t.clientY;
      lpTimer = setTimeout(() => {
        lpTimer = null;
        if (state.boardTool === "pen" || state.boardTool === "highlighter" || state.boardTool === "marker") return;
        const rect = vp.getBoundingClientRect();
        const scale = (b.zoom || 100) / 100;
        const wx = Math.round((lpX - rect.left - b.pan_x) / scale);
        const wy = Math.round((lpY - rect.top - b.pan_y) / scale);
        pushBoardUndo();
        if (tb.longPressAction === "text") {
          b.items.push({ id: "it_" + Math.random().toString(36).slice(2, 12), type: "text", x: wx - 90, y: wy - 20, width: 200, height: 60, text: "Text note", color: "yellow", z_order: b.items.length + 1, pinned: false, image: null, url: "", link_title: "" });
        } else {
          b.items.push({ id: "it_" + Math.random().toString(36).slice(2, 12), type: "sticky", x: wx - 90, y: wy - 70, width: 220, height: 160, text: "New note", color: "yellow", z_order: b.items.length + 1, pinned: false, image: null, url: "", link_title: "" });
        }
        scheduleBoardSave();
        render();
      }, 520);
    }
    if (e.touches.length === 2 && (tb.pinchZoom || tb.twoFingerPan)) {
      e.preventDefault();
      gestureActive = true;
      const t0 = e.touches[0], t1 = e.touches[1];
      gDist0 = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY) || 1;
      gMidX0 = (t0.clientX + t1.clientX) / 2;
      gMidY0 = (t0.clientY + t1.clientY) / 2;
      gZoom0 = b.zoom || 100;
      gPanX0 = b.pan_x || 0;
      gPanY0 = b.pan_y || 0;
    }
  }, { passive: false });

  vp.addEventListener("touchmove", (e) => {
    if (lpTimer && e.touches.length === 1) {
      const t = e.touches[0];
      if (Math.hypot(t.clientX - lpX, t.clientY - lpY) > 10) clearLp();
    } else if (e.touches.length !== 1) {
      clearLp();
    }
    if (!gestureActive || e.touches.length !== 2) return;
    const tb = getTouchBinds();
    if (!tb.pinchZoom && !tb.twoFingerPan) return;
    e.preventDefault();
    const t0 = e.touches[0], t1 = e.touches[1];
    const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY) || 1;
    const midX = (t0.clientX + t1.clientX) / 2;
    const midY = (t0.clientY + t1.clientY) / 2;
    const rect = vp.getBoundingClientRect();

    let nextZoom = gZoom0;
    if (tb.pinchZoom) {
      nextZoom = Math.max(10, Math.min(400, gZoom0 * (dist / gDist0)));
    }
    const s0 = gZoom0 / 100;
    const s1 = nextZoom / 100;
    const originX = gMidX0 - rect.left;
    const originY = gMidY0 - rect.top;

    if (tb.pinchZoom) {
      b.zoom = Math.round(nextZoom);
      b.pan_x = Math.round(originX - ((originX - gPanX0) / s0) * s1 + (tb.twoFingerPan ? (midX - gMidX0) : 0));
      b.pan_y = Math.round(originY - ((originY - gPanY0) / s0) * s1 + (tb.twoFingerPan ? (midY - gMidY0) : 0));
    } else if (tb.twoFingerPan) {
      b.pan_x = Math.round(gPanX0 + (midX - gMidX0));
      b.pan_y = Math.round(gPanY0 + (midY - gMidY0));
    }

    const world = document.getElementById("board-world");
    if (world) world.style.transform = `translate(${b.pan_x}px, ${b.pan_y}px) scale(${(b.zoom || 100) / 100})`;
    const zLbl = document.getElementById("board-zoom-reset");
    if (zLbl) zLbl.textContent = `${Math.round(b.zoom || 100)}%`;
  }, { passive: false });

  vp.addEventListener("touchend", (e) => {
    clearLp();
    if (gestureActive && e.touches.length < 2) {
      gestureActive = false;
      scheduleBoardSave();
      return;
    }
    const tb = getTouchBinds();
    if (tb.doubleTapNote && e.touches.length === 0 && e.changedTouches.length === 1) {
      if (e.target.closest("button") || e.target.closest("a") || e.target.closest("input")) return;
      const t = e.changedTouches[0];
      const now = Date.now();
      if (now - lastTapTime < 300 && Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY) < 32) {
        lastTapTime = 0;
        vp.ondblclick({ target: e.target, clientX: t.clientX, clientY: t.clientY });
      } else {
        lastTapTime = now;
        lastTapX = t.clientX;
        lastTapY = t.clientY;
      }
    }
  });

  document.querySelectorAll("[data-board-tool]").forEach((btn) => {
    btn.onclick = () => { state.boardTool = btn.dataset.boardTool; render(); };
  });
  document.querySelectorAll("[data-board-ink]").forEach((btn) => {
    btn.onclick = () => { state.boardInk = btn.dataset.boardInk; render(); };
  });
  const sw = document.getElementById("board-stroke-width");
  if (sw) sw.oninput = (e) => { state.boardStrokeWidth = Number(e.target.value); };

  const addItemAtCenter = (item) => {
    pushBoardUndo();
    const rect = vp.getBoundingClientRect();
    const s = (b.zoom || 100) / 100;
    const cx = (rect.width / 2 - b.pan_x) / s - (item.width || 220) / 2;
    const cy = (rect.height / 2 - b.pan_y) / s - (item.height || 160) / 2;
    b.items.push({
      id: "it_" + Math.random().toString(36).slice(2, 12),
      type: "sticky", text: "New note", color: "yellow",
      x: Math.round(cx), y: Math.round(cy), width: 220, height: 160,
      z_order: b.items.length + 1, pinned: false, image: null, url: "", link_title: "",
      ...item,
    });
    scheduleBoardSave();
    render();
  };

  document.getElementById("board-add-sticky").onclick = () => addItemAtCenter({ type: "sticky", text: "Double-click to edit" });
  document.getElementById("board-add-text").onclick = () => addItemAtCenter({ type: "text", text: "Text card", height: 110 });
  document.getElementById("board-add-link").onclick = () => {
    showModal("Add Link card", `
      <div class="space-y-1"><label class="text-xs font-medium">Title</label><input name="title" required placeholder="Example" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" /></div>
      <div class="space-y-1"><label class="text-xs font-medium">URL</label><input name="url" type="url" required placeholder="https://example.com" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" /></div>
    `, (form) => addItemAtCenter({ type: "link", link_title: form.title.value, url: form.url.value, width: 240, height: 110, text: "" }));
  };
  document.getElementById("board-add-image-input").onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => addItemAtCenter({ type: "image", image: reader.result, width: 280, height: 200, text: "" });
    reader.readAsDataURL(file);
  };

  document.getElementById("board-undo").onclick = () => {
    if (!state.boardUndo.length) return;
    state.boardRedo.push(JSON.stringify({ items: b.items, strokes: b.strokes, connections: b.connections }));
    const prev = JSON.parse(state.boardUndo.pop());
    Object.assign(b, prev);
    scheduleBoardSave();
    render();
  };
  document.getElementById("board-redo").onclick = () => {
    if (!state.boardRedo.length) return;
    state.boardUndo.push(JSON.stringify({ items: b.items, strokes: b.strokes, connections: b.connections }));
    const next = JSON.parse(state.boardRedo.pop());
    Object.assign(b, next);
    scheduleBoardSave();
    render();
  };

  const setZoom = (z) => {
    b.zoom = Math.max(10, Math.min(400, z));
    scheduleBoardSave();
    render();
  };
  document.getElementById("board-zoom-out").onclick = () => setZoom((b.zoom || 100) - 15);
  document.getElementById("board-zoom-in").onclick = () => setZoom((b.zoom || 100) + 15);
  document.getElementById("board-zoom-reset").onclick = () => setZoom(100);
  const drawLayerBtn = document.getElementById("board-draw-layer");
  if (drawLayerBtn) drawLayerBtn.onclick = () => { state.boardDrawOver = !state.boardDrawOver; render(); toast(state.boardDrawOver ? "Drawing over notes" : "Drawing under notes"); };
  const layerFrontBtn = document.getElementById("board-layer-front");
  if (layerFrontBtn) layerFrontBtn.onclick = () => {
    pushBoardUndo();
    if (state.selectedItemId) {
      const it = b.items.find((x) => x.id === state.selectedItemId);
      if (it) it.z_order = Math.max(9500, ...b.items.map((x) => x.z_order || 1)) + 1;
    } else if (state.selectedStrokeId) {
      const st = b.strokes.find((x) => x.id === state.selectedStrokeId);
      if (st) st.z_order = 9000;
    }
    scheduleBoardSave();
    render();
  };
  const layerBackBtn = document.getElementById("board-layer-back");
  if (layerBackBtn) layerBackBtn.onclick = () => {
    pushBoardUndo();
    if (state.selectedItemId) {
      const it = b.items.find((x) => x.id === state.selectedItemId);
      if (it) it.z_order = 1;
    } else if (state.selectedStrokeId) {
      const st = b.strokes.find((x) => x.id === state.selectedStrokeId);
      if (st) st.z_order = 0;
    }
    scheduleBoardSave();
    render();
  };
  const selDelBtn = document.getElementById("board-sel-delete");
  if (selDelBtn) selDelBtn.onclick = () => {
    pushBoardUndo();
    if (state.selectedItemId) {
      const id = state.selectedItemId;
      b.items = b.items.filter((x) => x.id !== id);
      b.connections = b.connections.filter((c) => c.from_item !== id && c.to_item !== id);
      state.selectedItemId = null;
    } else if (state.selectedStrokeId) {
      b.strokes = b.strokes.filter((x) => x.id !== state.selectedStrokeId);
      state.selectedStrokeId = null;
    }
    scheduleBoardSave();
    render();
  };

  document.getElementById("board-zoom-fit").onclick = () => {
    if (!b.items.length) { b.pan_x = 120; b.pan_y = 120; setZoom(100); return; }
    const minX = Math.min(...b.items.map((i) => i.x));
    const minY = Math.min(...b.items.map((i) => i.y));
    const maxX = Math.max(...b.items.map((i) => i.x + i.width));
    const maxY = Math.max(...b.items.map((i) => i.y + i.height));
    const rect = vp.getBoundingClientRect();
    const s = Math.min(1.2, Math.max(0.25, Math.min((rect.width - 140) / Math.max(200, maxX - minX), (rect.height - 160) / Math.max(200, maxY - minY))));
    b.zoom = Math.round(s * 100);
    b.pan_x = Math.round(rect.width / 2 - ((minX + maxX) / 2) * s);
    b.pan_y = Math.round(rect.height / 2 - ((minY + maxY) / 2) * s);
    scheduleBoardSave();
    render();
  };

  document.querySelectorAll("[data-pin-item]").forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      pushBoardUndo();
      const it = b.items.find((x) => x.id === btn.dataset.pinItem);
      if (it) it.pinned = !it.pinned;
      scheduleBoardSave();
      render();
    };
  });
  document.querySelectorAll("[data-del-item]").forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      pushBoardUndo();
      const id = btn.dataset.delItem;
      b.items = b.items.filter((x) => x.id !== id);
      b.connections = b.connections.filter((c) => c.from_item !== id && c.to_item !== id);
      scheduleBoardSave();
      render();
    };
  });
  document.querySelectorAll("[data-del-conn]").forEach((p) => {
    p.onclick = (e) => {
      e.stopPropagation();
      pushBoardUndo();
      b.connections = b.connections.filter((c) => c.id !== p.dataset.delConn);
      scheduleBoardSave();
      render();
    };
  });

  vp.onwheel = (e) => {
    const tb = getTouchBinds();
    if (tb.wheelBehavior === "disabled") return;
    e.preventDefault();

    const applyTransform = () => {
      const world = document.getElementById("board-world");
      if (world) world.style.transform = `translate(${b.pan_x}px, ${b.pan_y}px) scale(${(b.zoom || 100) / 100})`;
      const zLbl = document.getElementById("board-zoom-reset");
      if (zLbl) zLbl.textContent = `${Math.round(b.zoom || 100)}%`;
      scheduleBoardSave();
    };

    const doZoom = () => {
      const rect = vp.getBoundingClientRect();
      const originX = e.clientX - rect.left;
      const originY = e.clientY - rect.top;
      const z0 = b.zoom || 100;
      const step = e.deltaY < 0 ? 10 : -10;
      const z1 = Math.max(10, Math.min(400, z0 + step));
      const s0 = z0 / 100;
      const s1 = z1 / 100;
      b.zoom = z1;
      b.pan_x = Math.round(originX - ((originX - (b.pan_x || 0)) / s0) * s1);
      b.pan_y = Math.round(originY - ((originY - (b.pan_y || 0)) / s0) * s1);
      applyTransform();
    };

    const doPan = () => {
      if (e.shiftKey && Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
        b.pan_x = Math.round((b.pan_x || 0) - e.deltaY);
      } else {
        b.pan_x = Math.round((b.pan_x || 0) - e.deltaX);
        b.pan_y = Math.round((b.pan_y || 0) - e.deltaY);
      }
      applyTransform();
    };

    if (tb.wheelBehavior === "pan-ctrl-zoom") {
      if (e.ctrlKey || e.metaKey) doZoom();
      else doPan();
    } else {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) doPan();
      else if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) doPan();
      else doZoom();
    }
  };

  vp.ondblclick = (e) => {
    const tb = getTouchBinds();
    if (e.target.closest("[data-item-id]")) {
      if (tb.doubleTapItemAction === "disabled") return;
      const card = e.target.closest("[data-item-id]");
      const it = b.items.find((x) => x.id === card.dataset.itemId);
      if (it && tb.doubleTapItemAction === "delete") {
        pushBoardUndo();
        b.items = b.items.filter((x) => x.id !== it.id);
        b.connections = b.connections.filter((c) => c.from_item !== it.id && c.to_item !== it.id);
        scheduleBoardSave();
        render();
        return;
      }
      if (it && (it.type === "sticky" || it.type === "text")) {
        showModal("Edit note", `
          <textarea name="text" rows="5" class="w-full rounded-md border border-input bg-background p-3 text-sm">${esc(it.text)}</textarea>
          ${it.type === "sticky" ? `
            <select name="color" class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
              ${Object.keys(NOTE_COLORS).map((c) => `<option value="${c}" ${it.color === c ? "selected" : ""}>${c}</option>`).join("")}
            </select>
          ` : ""}
        `, (form) => {
          pushBoardUndo();
          it.text = form.text.value;
          if (form.color) it.color = form.color.value;
          scheduleBoardSave();
          render();
        });
      }
      return;
    }
    if (tb.doubleTapCanvasAction === "disabled") return;
    if (tb.doubleTapCanvasAction === "reset-zoom") {
      b.zoom = 100;
      scheduleBoardSave();
      render();
      return;
    }
    const rect = vp.getBoundingClientRect();
    const s = (b.zoom || 100) / 100;
    const x = Math.round((e.clientX - rect.left - b.pan_x) / s - 110);
    const y = Math.round((e.clientY - rect.top - b.pan_y) / s - 80);
    pushBoardUndo();
    b.items.push({
      id: "it_" + Math.random().toString(36).slice(2, 12),
      type: tb.doubleTapCanvasAction === "text" ? "text" : "sticky",
      text: tb.doubleTapCanvasAction === "text" ? "Text note" : "New note",
      color: "yellow",
      x, y, width: 220, height: tb.doubleTapCanvasAction === "text" ? 60 : 160,
      z_order: b.items.length + 1, pinned: false, image: null, url: "", link_title: "",
    });
    scheduleBoardSave();
    render();
  };

  vp.onpointerdown = (e) => {
    if (e.target.closest("button") || e.target.closest("a") || e.target.closest("input") || e.target.closest("label")) return;
    const rect = vp.getBoundingClientRect();
    const s = (b.zoom || 100) / 100;
    const toWorld = (cx, cy) => [(cx - rect.left - b.pan_x) / s, (cy - rect.top - b.pan_y) / s];

    if (e.target.dataset.connectItem) {
      const fromId = e.target.dataset.connectItem;
      const fromIt = b.items.find((x) => x.id === fromId);
      const tempConn = document.getElementById("temp-conn-path");
      const move = (ev) => {
        const [wx, wy] = toWorld(ev.clientX, ev.clientY);
        const fx = fromIt.x + fromIt.width, fy = fromIt.y + fromIt.height / 2;
        tempConn.setAttribute("d", `M ${fx} ${fy} L ${wx} ${wy}`);
      };
      const up = (ev) => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        tempConn.setAttribute("d", "");
        const targetEl = document.elementFromPoint(ev.clientX, ev.clientY)?.closest("[data-item-id]");
        if (targetEl && targetEl.dataset.itemId !== fromId) {
          pushBoardUndo();
          b.connections.push({ id: "c_" + Math.random().toString(36).slice(2, 10), from_item: fromId, to_item: targetEl.dataset.itemId });
          scheduleBoardSave();
          render();
        }
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      return;
    }

    if (e.target.dataset.resizeItem) {
      const it = b.items.find((x) => x.id === e.target.dataset.resizeItem);
      if (!it || it.pinned) return;
      pushBoardUndo();
      const startX = e.clientX, startY = e.clientY, sw0 = it.width, sh0 = it.height;
      const move = (ev) => {
        it.width = Math.max(120, Math.round(sw0 + (ev.clientX - startX) / s));
        it.height = Math.max(80, Math.round(sh0 + (ev.clientY - startY) / s));
        const card = vp.querySelector(`[data-item-id="${it.id}"]`);
        if (card) {
          card.style.width = `${it.width}px`;
          card.style.height = `${it.height}px`;
          const pEl = card.querySelector("p");
          if (pEl) pEl.style.fontSize = `${calcNoteFontSize(it)}px`;
        }
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        scheduleBoardSave();
        render();
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      return;
    }

    if (e.target.dataset.strokeId && state.boardTool === "select") {
      const sObj = b.strokes.find((x) => x.id === e.target.dataset.strokeId);
      state.selectedStrokeId = e.target.dataset.strokeId;
      state.selectedItemId = null;
      if (sObj) {
        pushBoardUndo();
        const startX = e.clientX, startY = e.clientY;
        const origPts = sObj.points.map((pt) => [pt[0], pt[1]]);
        const pathEl = e.target;
        let moved = false;
        const move = (ev) => {
          const dx = Math.round((ev.clientX - startX) / s);
          const dy = Math.round((ev.clientY - startY) / s);
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) moved = true;
          sObj.points = origPts.map((pt) => [pt[0] + dx, pt[1] + dy]);
          pathEl.setAttribute("d", renderStrokePath(sObj.points));
        };
        const up = () => {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          if (!moved) state.boardUndo.pop();
          else scheduleBoardSave();
          render();
        };
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      } else {
        render();
      }
      return;
    }
    const card = e.target.closest("[data-item-id]");
    if (card && state.boardTool === "select") {
      const it = b.items.find((x) => x.id === card.dataset.itemId);
      state.selectedItemId = it.id;
      state.selectedStrokeId = null;
      if (it.pinned) return;
      pushBoardUndo();
      const startX = e.clientX, startY = e.clientY, ix0 = it.x, iy0 = it.y;
      const move = (ev) => {
        it.x = Math.round(ix0 + (ev.clientX - startX) / s);
        it.y = Math.round(iy0 + (ev.clientY - startY) / s);
        card.style.transform = `translate(${it.x}px,${it.y}px)`;
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        scheduleBoardSave();
        render();
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      return;
    }

    if (["pen", "highlighter", "marker"].includes(state.boardTool)) {
      const pts = [toWorld(e.clientX, e.clientY).map((n) => Math.round(n))];
      const temp = document.getElementById("temp-stroke-path");
      const ink = INK_COLORS.find((c) => c.id === state.boardInk) || INK_COLORS[0];
      temp.setAttribute("stroke", ink.hex);
      temp.setAttribute("stroke-opacity", state.boardTool === "highlighter" ? "0.35" : "1");
      temp.setAttribute("stroke-width", String(state.boardTool === "highlighter" ? Math.max(12, state.boardStrokeWidth * 2.5) : state.boardStrokeWidth));
      const move = (ev) => {
        pts.push(toWorld(ev.clientX, ev.clientY).map((n) => Math.round(n)));
        temp.setAttribute("d", renderStrokePath(pts));
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        temp.setAttribute("d", "");
        if (pts.length > 1) {
          pushBoardUndo();
          b.strokes.push({
            id: "s_" + Math.random().toString(36).slice(2, 10),
            tool: state.boardTool, color: state.boardInk, width: state.boardStrokeWidth, z_order: state.boardDrawOver ? 9000 : 0, points: pts,
          });
          scheduleBoardSave();
          render();
        }
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      return;
    }

    if (state.boardTool === "eraser") {
      if (e.target.dataset.strokeId) {
        pushBoardUndo();
        b.strokes = b.strokes.filter((x) => x.id !== e.target.dataset.strokeId);
        scheduleBoardSave();
        render();
      }
      return;
    }

    // Pan canvas
    const startX = e.clientX, startY = e.clientY, px0 = b.pan_x, py0 = b.pan_y;
    const world = document.getElementById("board-world");
    const move = (ev) => {
      b.pan_x = Math.round(px0 + (ev.clientX - startX));
      b.pan_y = Math.round(py0 + (ev.clientY - startY));
      if (world) world.style.transform = `translate(${b.pan_x}px, ${b.pan_y}px) scale(${s})`;
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      scheduleBoardSave();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
}

window.addEventListener("popstate", routeChanged);
routeChanged();
