const DB_NAME = "pinboard_offline_db";
const DB_VERSION = 1;
const STORE_NAME = "kv";
const STATE_KEY = "pinboard_state_v1";

function nowIso() {
  return new Date().toISOString();
}

function newId(len = 14) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let out = "";
  const arr = new Uint8Array(len);
  crypto.getRandomValues(arr);
  for (let i = 0; i < len; i++) out += chars[arr[i] % chars.length];
  return out;
}

function utf8ByteLength(str) {
  return new TextEncoder().encode(str || "").length;
}

function createSeedState() {
  const helloJs = 'function greet(name = "World") {\n  console.log(`Hello, ${name}!`);\n}\n\ngreet();\n';
  const programCs = 'using System;\n\nnamespace HelloWorld {\n    class Program {\n        static void Main(string[] args) {\n            Console.WriteLine("Hello, World!");\n        }\n    }\n}\n';

  return {
    settings: {
      theme: "indigo-saffron",
      color_mode: "dark",
      user_name: "Johnathon",
      user_email: "johnathonxlile@gmail.com",
    },
    boards: [
      {
        id: "h9spqcjfHZV8Q3",
        name: "Welcome to PinBoard",
        description: "A tour of the canvas: pan, zoom, pin notes, connect them and sketch.",
        zoom: 74,
        pan_x: 653,
        pan_y: 689,
        background: "Cork",
        created_at: "2026-11-16T09:00:00.000Z",
        last_edited: "2026-11-30T01:49:48.805Z",
      },
    ],
    board_items: [
      { id: "VAvBVcZaHteo1Z", board_id: "h9spqcjfHZV8Q3", type: "sticky", text: "Drag the canvas or hold Space. Pinch or Ctrl-scroll to zoom from 10% to 400%.", color: "yellow", x: 40, y: 40, width: 220, height: 160, z_order: 1, pinned: false, image: null, url: "", link_title: "" },
      { id: "MHxutb1SWsBcXP", board_id: "h9spqcjfHZV8Q3", type: "sticky", text: "Double-click anywhere to add a note.", color: "pink", x: 340, y: 60, width: 220, height: 160, z_order: 2, pinned: false, image: null, url: "", link_title: "" },
      { id: "WTND2AtE2gW1Ki", board_id: "h9spqcjfHZV8Q3", type: "sticky", text: "Drag from one note's edge to another to draw an arrow.", color: "blue", x: 640, y: 40, width: 220, height: 160, z_order: 3, pinned: false, image: null, url: "", link_title: "" },
      { id: "Brue2gytsr1Csa", board_id: "h9spqcjfHZV8Q3", type: "sticky", text: "Pick Pen, Highlighter or Marker and draw anywhere.", color: "green", x: 120, y: 300, width: 220, height: 160, z_order: 4, pinned: false, image: null, url: "", link_title: "" },
      { id: "SfadqwALNqq1xb", board_id: "h9spqcjfHZV8Q3", type: "sticky", text: "A pinned note is locked in place.", color: "white", x: 480, y: 320, width: 220, height: 160, z_order: 7, pinned: true, image: null, url: "", link_title: "" },
      { id: "4IRlN2DPgJKCt8", board_id: "h9spqcjfHZV8Q3", type: "link", text: "", color: "yellow", x: 780, y: 320, width: 240, height: 110, z_order: 6, pinned: false, image: null, url: "https://en.wikipedia.org/wiki/Sanzo_Wada", link_title: "Sanzo Wada" },
    ],
    board_connections: [
      { id: "bEkr0Ol8hQxL0O", board_id: "h9spqcjfHZV8Q3", from_item: "VAvBVcZaHteo1Z", to_item: "MHxutb1SWsBcXP" },
      { id: "ntIOrr069ryq9a", board_id: "h9spqcjfHZV8Q3", from_item: "MHxutb1SWsBcXP", to_item: "WTND2AtE2gW1Ki" },
    ],
    board_strokes: [
      { id: "xrsc5I3AtkFRi2", board_id: "h9spqcjfHZV8Q3", tool: "marker", color: "ink-2", width: 8, points: [[42, 224], [85, 221], [132, 226], [178, 222], [228, 225], [262, 223]] },
      { id: "oj8A2NV9PkYNuQ", board_id: "h9spqcjfHZV8Q3", tool: "pen", color: "ink-1", width: 3, points: [[468, 315], [590, 308], [712, 325], [716, 410], [690, 492], [585, 498], [476, 484], [462, 398], [470, 320]] },
    ],
    projects: [
      {
        id: "ahOEyCDdl4YGnK",
        name: "Hello World samples",
        description: "Tiny starter files in two languages.",
        readme: "# Hello World samples\n\n- hello.js: greets the world in JavaScript with a greet function.\n- Program.cs: prints Hello, World! in C#.",
        created_at: "2026-11-18T14:00:00.000Z",
        last_updated: "2026-11-30T01:36:48.404Z",
      },
    ],
    project_files: [
      {
        id: "o79hgKAVWqG2wv",
        project_id: "ahOEyCDdl4YGnK",
        file_name: "hello.js",
        language: "JavaScript",
        size: utf8ByteLength(helloJs),
        description: "Hello world in JavaScript",
        content: helloJs,
        created_at: "2026-11-18T14:10:00.000Z",
        last_modified: "2026-11-30T01:38:30.200Z",
      },
      {
        id: "eAxIGpZc8Gj63a",
        project_id: "ahOEyCDdl4YGnK",
        file_name: "Program.cs",
        language: "C#",
        size: utf8ByteLength(programCs),
        description: "Hello world in C#",
        content: programCs,
        created_at: "2026-11-18T14:11:00.000Z",
        last_modified: "2026-11-30T01:38:31.807Z",
      },
    ],
  };
}

function openIdb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("No IndexedDB"));
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

let cachedData = null;

async function loadDb() {
  if (cachedData) return cachedData;
  try {
    const idb = await openIdb();
    const val = await new Promise((resolve, reject) => {
      const tx = idb.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(STATE_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    if (val && typeof val === "object") {
      cachedData = val;
      return cachedData;
    }
  } catch (_) {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        cachedData = JSON.parse(raw);
        return cachedData;
      }
    } catch (_) {}
  }
  cachedData = createSeedState();
  await saveDb(cachedData);
  return cachedData;
}

async function saveDb(data) {
  cachedData = data;
  try {
    const idb = await openIdb();
    await new Promise((resolve, reject) => {
      const tx = idb.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(data, STATE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (_) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(data));
    } catch (_) {}
  }
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function buildDashboard(db) {
  const boards = db.boards
    .map((b) => ({
      ...b,
      item_count: db.board_items.filter((it) => it.board_id === b.id).length,
    }))
    .sort((a, b) => (b.last_edited || "").localeCompare(a.last_edited || ""));

  const projects = db.projects
    .map((p) => {
      const pfiles = db.project_files.filter((f) => f.project_id === p.id);
      const langs = Array.from(new Set(pfiles.map((f) => f.language).filter(Boolean))).sort();
      return {
        ...p,
        file_count: pfiles.length,
        languages: langs,
      };
    })
    .sort((a, b) => (b.last_updated || "").localeCompare(a.last_updated || ""));

  const projMap = Object.fromEntries(db.projects.map((p) => [p.id, p.name]));
  const files = db.project_files
    .map((f) => ({
      ...f,
      project_name: projMap[f.project_id] || "Unknown project",
    }))
    .sort((a, b) => (b.last_modified || "").localeCompare(a.last_modified || ""));

  const langCounts = {};
  let totalBytes = 0;
  for (const f of files) {
    totalBytes += f.size || 0;
    const lang = f.language || "Other";
    langCounts[lang] = (langCounts[lang] || 0) + 1;
  }

  const filesByLanguage = Object.entries(langCounts)
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => (b.count - a.count) || a.language.localeCompare(b.language));

  return clone({
    settings: db.settings,
    boards,
    projects,
    files,
    total_bytes: totalBytes,
    files_by_language: filesByLanguage,
  });
}

function getBoardById(db, boardId) {
  const b = db.boards.find((x) => x.id === boardId);
  if (!b) return null;
  const items = db.board_items
    .filter((it) => it.board_id === boardId)
    .sort((a, b2) => (a.z_order || 0) - (b2.z_order || 0));
  const strokes = db.board_strokes.filter((s) => s.board_id === boardId);
  const connections = db.board_connections.filter((c) => c.board_id === boardId);
  return clone({ ...b, items, strokes, connections });
}

function getProjectById(db, projectId) {
  const p = db.projects.find((x) => x.id === projectId);
  if (!p) return null;
  const files = db.project_files
    .filter((f) => f.project_id === projectId)
    .sort((a, b) => (a.file_name || "").localeCompare(b.file_name || ""));
  const languages = Array.from(new Set(files.map((f) => f.language).filter(Boolean))).sort();
  return clone({ ...p, files, file_count: files.length, languages });
}

export async function localApi(method, url, body = null) {
  const db = await loadDb();
  const path = url.split("?")[0];

  if (method === "GET") {
    if (path === "/api/dashboard") return buildDashboard(db);
    if (path === "/api/settings") return clone(db.settings);
    if (path === "/api/boards") return buildDashboard(db).boards;
    if (path.startsWith("/api/boards/")) {
      const id = path.slice("/api/boards/".length);
      const b = getBoardById(db, id);
      if (!b) throw new Error("Board not found");
      return b;
    }
    if (path === "/api/projects") return buildDashboard(db).projects;
    if (path.startsWith("/api/projects/")) {
      const id = path.slice("/api/projects/".length);
      const p = getProjectById(db, id);
      if (!p) throw new Error("Project not found");
      return p;
    }
    if (path === "/api/files") return buildDashboard(db).files;
  }

  if (method === "POST") {
    const data = body || {};
    if (path === "/api/settings") {
      for (const k of ["theme", "color_mode", "user_name", "user_email", "canvas_grid", "default_zoom", "editor_font_size"]) {
        if (k in data && data[k] !== undefined && data[k] !== null) {
          db.settings[k] = String(data[k]);
        }
      }
      await saveDb(db);
      return clone(db.settings);
    }

    if (path === "/api/boards") {
      const ts = nowIso();
      const bid = newId();
      db.boards.push({
        id: bid,
        name: (data.name || "").trim() || "Untitled board",
        description: (data.description || "").trim(),
        zoom: 100,
        pan_x: 120,
        pan_y: 120,
        background: "Cork",
        created_at: ts,
        last_edited: ts,
      });
      await saveDb(db);
      return getBoardById(db, bid);
    }

    if (path.startsWith("/api/boards/") && path.endsWith("/save")) {
      const bid = path.slice("/api/boards/".length, -"/save".length);
      const b = db.boards.find((x) => x.id === bid);
      if (!b) throw new Error("Board not found");
      const ts = nowIso();
      if (data.name !== undefined) b.name = data.name;
      if (data.description !== undefined) b.description = data.description;
      if (data.zoom !== undefined) b.zoom = Number(data.zoom);
      if (data.pan_x !== undefined) b.pan_x = Number(data.pan_x);
      if (data.pan_y !== undefined) b.pan_y = Number(data.pan_y);
      b.last_edited = ts;

      if (Array.isArray(data.items)) {
        db.board_items = db.board_items.filter((it) => it.board_id !== bid);
        for (const it of data.items) {
          db.board_items.push({
            id: it.id || newId(),
            board_id: bid,
            type: it.type || "sticky",
            text: it.text || "",
            color: it.color || "yellow",
            x: Number(it.x || 0),
            y: Number(it.y || 0),
            width: Number(it.width || 220),
            height: Number(it.height || 160),
            z_order: Number(it.z_order || 1),
            pinned: Boolean(it.pinned),
            image: it.image || null,
            url: it.url || "",
            link_title: it.link_title || "",
          });
        }
      }

      if (Array.isArray(data.strokes)) {
        db.board_strokes = db.board_strokes.filter((s) => s.board_id !== bid);
        for (const s of data.strokes) {
          db.board_strokes.push({
            id: s.id || newId(),
            board_id: bid,
            tool: s.tool || "pen",
            color: s.color || "ink-1",
            width: Number(s.width || 3),
            points: s.points || [],
          });
        }
      }

      if (Array.isArray(data.connections)) {
        db.board_connections = db.board_connections.filter((c) => c.board_id !== bid);
        for (const c of data.connections) {
          db.board_connections.push({
            id: c.id || newId(),
            board_id: bid,
            from_item: c.from_item,
            to_item: c.to_item,
          });
        }
      }

      await saveDb(db);
      return getBoardById(db, bid);
    }

    if (path === "/api/projects") {
      const pid = newId();
      const ts = nowIso();
      const name = (data.name || "").trim() || "Untitled project";
      const desc = (data.description || "").trim();
      const readme = data.readme || `# ${name}\n\n${desc}`;
      db.projects.push({
        id: pid,
        name,
        description: desc,
        readme,
        created_at: ts,
        last_updated: ts,
      });
      await saveDb(db);
      return getProjectById(db, pid);
    }

    if (path.startsWith("/api/projects/") && path.endsWith("/save")) {
      const pid = path.slice("/api/projects/".length, -"/save".length);
      const p = db.projects.find((x) => x.id === pid);
      if (!p) throw new Error("Project not found");
      if (data.name !== undefined) p.name = data.name;
      if (data.description !== undefined) p.description = data.description;
      if (data.readme !== undefined) p.readme = data.readme;
      p.last_updated = nowIso();
      await saveDb(db);
      return getProjectById(db, pid);
    }

    if (path === "/api/files") {
      const fid = newId();
      const ts = nowIso();
      const content = data.content || "";
      const f = {
        id: fid,
        project_id: data.project_id || "",
        file_name: (data.file_name || "").trim() || "untitled.txt",
        language: data.language || "Text",
        size: utf8ByteLength(content),
        description: data.description || "",
        content,
        created_at: ts,
        last_modified: ts,
      };
      db.project_files.push(f);
      const p = db.projects.find((x) => x.id === f.project_id);
      if (p) p.last_updated = ts;
      await saveDb(db);
      return clone({ ...f, project_name: p ? p.name : "Unknown project" });
    }

    if (path.startsWith("/api/files/") && path.endsWith("/save")) {
      const fid = path.slice("/api/files/".length, -"/save".length);
      const f = db.project_files.find((x) => x.id === fid);
      if (!f) throw new Error("File not found");
      const ts = nowIso();
      if (data.project_id !== undefined) f.project_id = data.project_id;
      if (data.file_name !== undefined) f.file_name = data.file_name;
      if (data.language !== undefined) f.language = data.language;
      if (data.description !== undefined) f.description = data.description;
      if (data.content !== undefined) {
        f.content = data.content;
        f.size = utf8ByteLength(data.content);
      } else if (data.size !== undefined && data.size !== null) {
        f.size = Number(data.size);
      }
      f.last_modified = ts;
      const p = db.projects.find((x) => x.id === f.project_id);
      if (p) p.last_updated = ts;
      await saveDb(db);
      return clone({ ...f, project_name: p ? p.name : "Unknown project" });
    }
  }

  if (method === "DELETE") {
    if (path.startsWith("/api/boards/")) {
      const bid = path.slice("/api/boards/".length);
      db.boards = db.boards.filter((x) => x.id !== bid);
      db.board_items = db.board_items.filter((x) => x.board_id !== bid);
      db.board_strokes = db.board_strokes.filter((x) => x.board_id !== bid);
      db.board_connections = db.board_connections.filter((x) => x.board_id !== bid);
      await saveDb(db);
      return { ok: true };
    }
    if (path.startsWith("/api/projects/")) {
      const pid = path.slice("/api/projects/".length);
      db.projects = db.projects.filter((x) => x.id !== pid);
      db.project_files = db.project_files.filter((x) => x.project_id !== pid);
      await saveDb(db);
      return { ok: true };
    }
    if (path.startsWith("/api/files/")) {
      const fid = path.slice("/api/files/".length);
      const cur = db.project_files.find((x) => x.id === fid);
      db.project_files = db.project_files.filter((x) => x.id !== fid);
      if (cur) {
        const p = db.projects.find((x) => x.id === cur.project_id);
        if (p) p.last_updated = nowIso();
      }
      await saveDb(db);
      return { ok: true };
    }
  }

  throw new Error(`Unknown local endpoint: ${method} ${url}`);
}

export async function exportBackup() {
  const db = await loadDb();
  return clone(db);
}

export async function importBackup(payload) {
  if (!payload || typeof payload !== "object" || !Array.isArray(payload.boards) || !Array.isArray(payload.projects)) {
    throw new Error("Invalid PinBoard backup file");
  }
  await saveDb(payload);
}
