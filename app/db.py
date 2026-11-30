import json
import os
import secrets
import sqlite3
from datetime import datetime, timezone
from pathlib import Path


def get_db_path() -> Path:
    appdata = os.environ.get("APPDATA")
    base = Path(appdata) / "PinBoard" if appdata else Path.home() / ".pinboard"
    base.mkdir(parents=True, exist_ok=True)
    return base / "pinboard.db"


def now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")


def new_id(length: int = 14) -> str:
    alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    return "".join(secrets.choice(alphabet) for _ in range(length))


class Database:
    def __init__(self, db_path: Path | None = None):
        self.db_path = db_path or get_db_path()
        self._init_schema()
        self._seed_if_empty()

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(str(self.db_path), check_same_thread=False)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON")
        return conn

    def _init_schema(self) -> None:
        with self._connect() as conn:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS settings (
                    key TEXT PRIMARY KEY,
                    value TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS boards (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    description TEXT NOT NULL DEFAULT '',
                    zoom REAL NOT NULL DEFAULT 100,
                    pan_x REAL NOT NULL DEFAULT 0,
                    pan_y REAL NOT NULL DEFAULT 0,
                    background TEXT NOT NULL DEFAULT 'Cork',
                    created_at TEXT NOT NULL,
                    last_edited TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS board_items (
                    id TEXT PRIMARY KEY,
                    board_id TEXT NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
                    type TEXT NOT NULL DEFAULT 'sticky',
                    text TEXT NOT NULL DEFAULT '',
                    color TEXT NOT NULL DEFAULT 'yellow',
                    x REAL NOT NULL DEFAULT 100,
                    y REAL NOT NULL DEFAULT 100,
                    width REAL NOT NULL DEFAULT 220,
                    height REAL NOT NULL DEFAULT 160,
                    z_order INTEGER NOT NULL DEFAULT 1,
                    pinned INTEGER NOT NULL DEFAULT 0,
                    image TEXT,
                    url TEXT NOT NULL DEFAULT '',
                    link_title TEXT NOT NULL DEFAULT ''
                );

                CREATE TABLE IF NOT EXISTS board_strokes (
                    id TEXT PRIMARY KEY,
                    board_id TEXT NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
                    tool TEXT NOT NULL DEFAULT 'pen',
                    color TEXT NOT NULL DEFAULT 'ink-1',
                    width REAL NOT NULL DEFAULT 3,
                    z_order INTEGER NOT NULL DEFAULT 9000,
                    points_json TEXT NOT NULL DEFAULT '[]'
                );

                CREATE TABLE IF NOT EXISTS board_connections (
                    id TEXT PRIMARY KEY,
                    board_id TEXT NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
                    from_item TEXT NOT NULL,
                    to_item TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS projects (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    description TEXT NOT NULL DEFAULT '',
                    readme TEXT NOT NULL DEFAULT '',
                    created_at TEXT NOT NULL,
                    last_updated TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS project_files (
                    id TEXT PRIMARY KEY,
                    project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
                    file_name TEXT NOT NULL,
                    language TEXT NOT NULL DEFAULT 'Text',
                    size INTEGER NOT NULL DEFAULT 0,
                    description TEXT NOT NULL DEFAULT '',
                    content TEXT NOT NULL DEFAULT '',
                    created_at TEXT NOT NULL,
                    last_modified TEXT NOT NULL
                );
                """
            )

    def _seed_if_empty(self) -> None:
        with self._connect() as conn:
            cols = [r[1] for r in conn.execute("PRAGMA table_info(board_strokes)").fetchall()]
            if "z_order" not in cols:
                conn.execute("ALTER TABLE board_strokes ADD COLUMN z_order INTEGER NOT NULL DEFAULT 9000")
            has_settings = conn.execute("SELECT COUNT(*) FROM settings").fetchone()[0]
            if has_settings == 0:
                defaults = [
                    ("theme", "indigo-saffron"),
                    ("color_mode", "dark"),
                    ("user_name", "Johnathon"),
                    ("user_email", "johnathonxlile@gmail.com"),
                ]
                conn.executemany("INSERT INTO settings(key, value) VALUES (?, ?)", defaults)

            has_boards = conn.execute("SELECT COUNT(*) FROM boards").fetchone()[0]
            has_projects = conn.execute("SELECT COUNT(*) FROM projects").fetchone()[0]
            if has_boards > 0 or has_projects > 0:
                return

            conn.execute(
                """
                INSERT INTO boards(id, name, description, zoom, pan_x, pan_y, background, created_at, last_edited)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    "h9spqcjfHZV8Q3",
                    "Welcome to PinBoard",
                    "A tour of the canvas: pan, zoom, pin notes, connect them and sketch.",
                    74,
                    653,
                    689,
                    "Cork",
                    "2026-11-16T09:00:00.000Z",
                    "2026-11-30T01:49:48.805Z",
                ),
            )

            items = [
                ("VAvBVcZaHteo1Z", "h9spqcjfHZV8Q3", "sticky", "Drag the canvas or hold Space. Pinch or Ctrl-scroll to zoom from 10% to 400%.", "yellow", 40, 40, 220, 160, 1, 0, None, "", ""),
                ("MHxutb1SWsBcXP", "h9spqcjfHZV8Q3", "sticky", "Double-click anywhere to add a note.", "pink", 340, 60, 220, 160, 2, 0, None, "", ""),
                ("WTND2AtE2gW1Ki", "h9spqcjfHZV8Q3", "sticky", "Drag from one note's edge to another to draw an arrow.", "blue", 640, 40, 220, 160, 3, 0, None, "", ""),
                ("Brue2gytsr1Csa", "h9spqcjfHZV8Q3", "sticky", "Pick Pen, Highlighter or Marker and draw anywhere.", "green", 120, 300, 220, 160, 4, 0, None, "", ""),
                ("SfadqwALNqq1xb", "h9spqcjfHZV8Q3", "sticky", "A pinned note is locked in place.", "white", 480, 320, 220, 160, 7, 1, None, "", ""),
                ("4IRlN2DPgJKCt8", "h9spqcjfHZV8Q3", "link", "", "yellow", 780, 320, 240, 110, 6, 0, None, "https://en.wikipedia.org/wiki/Sanzo_Wada", "Sanzo Wada"),
            ]
            conn.executemany(
                """
                INSERT INTO board_items(id, board_id, type, text, color, x, y, width, height, z_order, pinned, image, url, link_title)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                items,
            )

            conns = [
                ("bEkr0Ol8hQxL0O", "h9spqcjfHZV8Q3", "VAvBVcZaHteo1Z", "MHxutb1SWsBcXP"),
                ("ntIOrr069ryq9a", "h9spqcjfHZV8Q3", "MHxutb1SWsBcXP", "WTND2AtE2gW1Ki"),
            ]
            conn.executemany(
                "INSERT INTO board_connections(id, board_id, from_item, to_item) VALUES (?, ?, ?, ?)",
                conns,
            )

            underline_pts = json.dumps([[42, 224], [85, 221], [132, 226], [178, 222], [228, 225], [262, 223]])
            circle_pts = json.dumps([[468, 315], [590, 308], [712, 325], [716, 410], [690, 492], [585, 498], [476, 484], [462, 398], [470, 320]])
            strokes = [
                ("xrsc5I3AtkFRi2", "h9spqcjfHZV8Q3", "marker", "ink-2", 8, 9000, underline_pts),
                ("oj8A2NV9PkYNuQ", "h9spqcjfHZV8Q3", "pen", "ink-1", 3, 9000, circle_pts),
            ]
            conn.executemany(
                "INSERT INTO board_strokes(id, board_id, tool, color, width, z_order, points_json) VALUES (?, ?, ?, ?, ?, ?, ?)",
                strokes,
            )

            conn.execute(
                """
                INSERT INTO projects(id, name, description, readme, created_at, last_updated)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    "ahOEyCDdl4YGnK",
                    "Hello World samples",
                    "Tiny starter files in two languages.",
                    "# Hello World samples\n\n- hello.js: greets the world in JavaScript with a greet function.\n- Program.cs: prints Hello, World! in C#.",
                    "2026-11-18T14:00:00.000Z",
                    "2026-11-30T01:36:48.404Z",
                ),
            )

            hello_js = 'function greet(name = "World") {\n  console.log(`Hello, ${name}!`);\n}\n\ngreet();\n'
            program_cs = 'using System;\n\nnamespace HelloWorld {\n    class Program {\n        static void Main(string[] args) {\n            Console.WriteLine("Hello, World!");\n        }\n    }\n}\n'
            files = [
                ("o79hgKAVWqG2wv", "ahOEyCDdl4YGnK", "hello.js", "JavaScript", len(hello_js.encode("utf-8")), "Hello world in JavaScript", hello_js, "2026-11-18T14:10:00.000Z", "2026-11-30T01:38:30.200Z"),
                ("eAxIGpZc8Gj63a", "ahOEyCDdl4YGnK", "Program.cs", "C#", len(program_cs.encode("utf-8")), "Hello world in C#", program_cs, "2026-11-18T14:11:00.000Z", "2026-11-30T01:38:31.807Z"),
            ]
            conn.executemany(
                """
                INSERT INTO project_files(id, project_id, file_name, language, size, description, content, created_at, last_modified)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                files,
            )

    def get_settings(self) -> dict:
        with self._connect() as conn:
            rows = conn.execute("SELECT key, value FROM settings").fetchall()
            return {r["key"]: r["value"] for r in rows}

    def update_settings(self, data: dict) -> dict:
        allowed = {"theme", "color_mode", "user_name", "user_email", "canvas_grid", "default_zoom", "editor_font_size"}
        with self._connect() as conn:
            for k, v in data.items():
                if k in allowed and v is not None:
                    conn.execute(
                        "INSERT INTO settings(key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value",
                        (k, str(v)),
                    )
        return self.get_settings()

    def get_dashboard(self) -> dict:
        with self._connect() as conn:
            boards = [dict(r) for r in conn.execute(
                """
                SELECT b.*, (SELECT COUNT(*) FROM board_items bi WHERE bi.board_id = b.id) AS item_count
                FROM boards b ORDER BY b.last_edited DESC
                """
            ).fetchall()]
            projects = []
            for p in conn.execute("SELECT * FROM projects ORDER BY last_updated DESC").fetchall():
                pd = dict(p)
                pfiles = conn.execute(
                    "SELECT language, size FROM project_files WHERE project_id = ?", (pd["id"],)
                ).fetchall()
                pd["file_count"] = len(pfiles)
                pd["languages"] = sorted({f["language"] for f in pfiles if f["language"]})
                projects.append(pd)
            files = [dict(r) for r in conn.execute(
                """
                SELECT pf.*, p.name AS project_name
                FROM project_files pf
                JOIN projects p ON p.id = pf.project_id
                ORDER BY pf.last_modified DESC
                """
            ).fetchall()]
            lang_counts = {}
            total_bytes = 0
            for f in files:
                total_bytes += f["size"] or 0
                lang = f["language"] or "Other"
                lang_counts[lang] = lang_counts.get(lang, 0) + 1
            return {
                "settings": self.get_settings(),
                "boards": boards,
                "projects": projects,
                "files": files,
                "total_bytes": total_bytes,
                "files_by_language": sorted(
                    [{"language": k, "count": v} for k, v in lang_counts.items()],
                    key=lambda x: (-x["count"], x["language"]),
                ),
            }

    def list_boards(self) -> list[dict]:
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT b.*, (SELECT COUNT(*) FROM board_items bi WHERE bi.board_id = b.id) AS item_count
                FROM boards b ORDER BY b.last_edited DESC
                """
            ).fetchall()
            return [dict(r) for r in rows]

    def create_board(self, name: str, description: str = "") -> dict:
        bid = new_id()
        ts = now_iso()
        with self._connect() as conn:
            conn.execute(
                "INSERT INTO boards(id, name, description, zoom, pan_x, pan_y, background, created_at, last_edited) VALUES (?, ?, ?, 100, 120, 120, 'Cork', ?, ?)",
                (bid, name.strip() or "Untitled board", description.strip(), ts, ts),
            )
        return self.get_board(bid)

    def get_board(self, board_id: str) -> dict | None:
        with self._connect() as conn:
            b = conn.execute("SELECT * FROM boards WHERE id = ?", (board_id,)).fetchone()
            if not b:
                return None
            items = [dict(r) for r in conn.execute("SELECT * FROM board_items WHERE board_id = ? ORDER BY z_order ASC", (board_id,)).fetchall()]
            for it in items:
                it["pinned"] = bool(it["pinned"])
            strokes = []
            for s in conn.execute("SELECT * FROM board_strokes WHERE board_id = ?", (board_id,)).fetchall():
                sd = dict(s)
                sd["points"] = json.loads(sd.pop("points_json") or "[]")
                strokes.append(sd)
            conns = [dict(r) for r in conn.execute("SELECT * FROM board_connections WHERE board_id = ?", (board_id,)).fetchall()]
            out = dict(b)
            out["items"] = items
            out["strokes"] = strokes
            out["connections"] = conns
            return out

    def save_board(self, board_id: str, payload: dict) -> dict | None:
        ts = now_iso()
        with self._connect() as conn:
            existing = conn.execute("SELECT id FROM boards WHERE id = ?", (board_id,)).fetchone()
            if not existing:
                return None
            if "name" in payload or "description" in payload or "zoom" in payload or "pan_x" in payload or "pan_y" in payload:
                conn.execute(
                    """
                    UPDATE boards SET
                        name = COALESCE(?, name),
                        description = COALESCE(?, description),
                        zoom = COALESCE(?, zoom),
                        pan_x = COALESCE(?, pan_x),
                        pan_y = COALESCE(?, pan_y),
                        last_edited = ?
                    WHERE id = ?
                    """,
                    (
                        payload.get("name"),
                        payload.get("description"),
                        payload.get("zoom"),
                        payload.get("pan_x"),
                        payload.get("pan_y"),
                        ts,
                        board_id,
                    ),
                )
            else:
                conn.execute("UPDATE boards SET last_edited = ? WHERE id = ?", (ts, board_id))

            if "items" in payload:
                conn.execute("DELETE FROM board_items WHERE board_id = ?", (board_id,))
                for it in payload["items"]:
                    conn.execute(
                        """
                        INSERT INTO board_items(id, board_id, type, text, color, x, y, width, height, z_order, pinned, image, url, link_title)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            it.get("id") or new_id(),
                            board_id,
                            it.get("type", "sticky"),
                            it.get("text", ""),
                            it.get("color", "yellow"),
                            float(it.get("x", 0)),
                            float(it.get("y", 0)),
                            float(it.get("width", 220)),
                            float(it.get("height", 160)),
                            int(it.get("z_order", 1)),
                            1 if it.get("pinned") else 0,
                            it.get("image"),
                            it.get("url", ""),
                            it.get("link_title", ""),
                        ),
                    )

            if "strokes" in payload:
                conn.execute("DELETE FROM board_strokes WHERE board_id = ?", (board_id,))
                for s in payload["strokes"]:
                    conn.execute(
                        "INSERT INTO board_strokes(id, board_id, tool, color, width, points_json) VALUES (?, ?, ?, ?, ?, ?)",
                        (
                            s.get("id") or new_id(),
                            board_id,
                            s.get("tool", "pen"),
                            s.get("color", "ink-1"),
                            float(s.get("width", 3)),
                            int(s.get("z_order", 9000)),
                            json.dumps(s.get("points", [])),
                        ),
                    )

            if "connections" in payload:
                conn.execute("DELETE FROM board_connections WHERE board_id = ?", (board_id,))
                for c in payload["connections"]:
                    conn.execute(
                        "INSERT INTO board_connections(id, board_id, from_item, to_item) VALUES (?, ?, ?, ?)",
                        (
                            c.get("id") or new_id(),
                            board_id,
                            c["from_item"],
                            c["to_item"],
                        ),
                    )
        return self.get_board(board_id)

    def delete_board(self, board_id: str) -> None:
        with self._connect() as conn:
            conn.execute("DELETE FROM boards WHERE id = ?", (board_id,))

    def list_projects(self) -> list[dict]:
        return self.get_dashboard()["projects"]

    def create_project(self, name: str, description: str = "", readme: str = "") -> dict:
        pid = new_id()
        ts = now_iso()
        default_readme = readme or f"# {name.strip() or 'New project'}\n\n{description.strip()}"
        with self._connect() as conn:
            conn.execute(
                "INSERT INTO projects(id, name, description, readme, created_at, last_updated) VALUES (?, ?, ?, ?, ?, ?)",
                (pid, name.strip() or "Untitled project", description.strip(), default_readme, ts, ts),
            )
        return self.get_project(pid)

    def get_project(self, project_id: str) -> dict | None:
        with self._connect() as conn:
            p = conn.execute("SELECT * FROM projects WHERE id = ?", (project_id,)).fetchone()
            if not p:
                return None
            files = [dict(r) for r in conn.execute("SELECT * FROM project_files WHERE project_id = ? ORDER BY file_name ASC", (project_id,)).fetchall()]
            out = dict(p)
            out["files"] = files
            out["file_count"] = len(files)
            out["languages"] = sorted({f["language"] for f in files if f["language"]})
            return out

    def update_project(self, project_id: str, payload: dict) -> dict | None:
        ts = now_iso()
        with self._connect() as conn:
            conn.execute(
                """
                UPDATE projects SET
                    name = COALESCE(?, name),
                    description = COALESCE(?, description),
                    readme = COALESCE(?, readme),
                    last_updated = ?
                WHERE id = ?
                """,
                (payload.get("name"), payload.get("description"), payload.get("readme"), ts, project_id),
            )
        return self.get_project(project_id)

    def delete_project(self, project_id: str) -> None:
        with self._connect() as conn:
            conn.execute("DELETE FROM projects WHERE id = ?", (project_id,))

    def list_files(self) -> list[dict]:
        return self.get_dashboard()["files"]

    def create_file(self, project_id: str, file_name: str, language: str = "Text", description: str = "", content: str = "") -> dict:
        fid = new_id()
        ts = now_iso()
        size = len(content.encode("utf-8"))
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO project_files(id, project_id, file_name, language, size, description, content, created_at, last_modified)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (fid, project_id, file_name.strip() or "untitled.txt", language or "Text", size, description, content, ts, ts),
            )
            conn.execute("UPDATE projects SET last_updated = ? WHERE id = ?", (ts, project_id))
            row = conn.execute(
                "SELECT pf.*, p.name AS project_name FROM project_files pf JOIN projects p ON p.id = pf.project_id WHERE pf.id = ?",
                (fid,),
            ).fetchone()
            return dict(row)

    def update_file(self, file_id: str, payload: dict) -> dict | None:
        ts = now_iso()
        with self._connect() as conn:
            cur = conn.execute("SELECT * FROM project_files WHERE id = ?", (file_id,)).fetchone()
            if not cur:
                return None
            content = payload["content"] if "content" in payload else cur["content"]
            size = len(content.encode("utf-8")) if "content" in payload else (payload.get("size") if payload.get("size") is not None else cur["size"])
            project_id = payload.get("project_id") or cur["project_id"]
            conn.execute(
                """
                UPDATE project_files SET
                    project_id = ?,
                    file_name = COALESCE(?, file_name),
                    language = COALESCE(?, language),
                    size = ?,
                    description = COALESCE(?, description),
                    content = ?,
                    last_modified = ?
                WHERE id = ?
                """,
                (
                    project_id,
                    payload.get("file_name"),
                    payload.get("language"),
                    int(size),
                    payload.get("description"),
                    content,
                    ts,
                    file_id,
                ),
            )
            conn.execute("UPDATE projects SET last_updated = ? WHERE id = ?", (ts, project_id))
            row = conn.execute(
                "SELECT pf.*, p.name AS project_name FROM project_files pf JOIN projects p ON p.id = pf.project_id WHERE pf.id = ?",
                (file_id,),
            ).fetchone()
            return dict(row)

    def delete_file(self, file_id: str) -> None:
        with self._connect() as conn:
            cur = conn.execute("SELECT project_id FROM project_files WHERE id = ?", (file_id,)).fetchone()
            conn.execute("DELETE FROM project_files WHERE id = ?", (file_id,))
            if cur:
                conn.execute("UPDATE projects SET last_updated = ? WHERE id = ?", (now_iso(), cur["project_id"]))
