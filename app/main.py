import json
import mimetypes
import os
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

import webview

from db import Database


def get_web_dir() -> Path:
    if hasattr(sys, "_MEIPASS"):
        return Path(sys._MEIPASS) / "web"
    return Path(__file__).resolve().parent / "web"


def make_handler(db: Database, web_dir: Path):
    class PinBoardHandler(BaseHTTPRequestHandler):
        def log_message(self, format, *args):
            pass

        def _send_json(self, code: int, data):
            body = json.dumps(data).encode("utf-8")
            self.send_response(code)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)

        def _read_json(self) -> dict:
            length = int(self.headers.get("Content-Length", "0") or 0)
            if length <= 0:
                return {}
            raw = self.rfile.read(length)
            return json.loads(raw.decode("utf-8"))

        def _serve_file(self, file_path: Path):
            if not file_path.exists() or not file_path.is_file():
                self.send_error(404)
                return
            mime, _ = mimetypes.guess_type(str(file_path))
            if file_path.suffix == ".woff2":
                mime = "font/woff2"
            elif file_path.suffix == ".js":
                mime = "application/javascript; charset=utf-8"
            elif file_path.suffix == ".css":
                mime = "text/css; charset=utf-8"
            elif file_path.suffix == ".html":
                mime = "text/html; charset=utf-8"
            data = file_path.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", mime or "application/octet-stream")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_GET(self):
            parsed = urlparse(self.path)
            path = parsed.path

            if path == "/api/dashboard":
                return self._send_json(200, db.get_dashboard())
            if path == "/api/settings":
                return self._send_json(200, db.get_settings())
            if path == "/api/boards":
                return self._send_json(200, db.list_boards())
            if path.startswith("/api/boards/"):
                bid = path[len("/api/boards/"):]
                board = db.get_board(bid)
                return self._send_json(200, board) if board else self._send_json(404, {"error": "Not found"})
            if path == "/api/projects":
                return self._send_json(200, db.list_projects())
            if path.startswith("/api/projects/"):
                pid = path[len("/api/projects/"):]
                proj = db.get_project(pid)
                return self._send_json(200, proj) if proj else self._send_json(404, {"error": "Not found"})
            if path == "/api/files":
                return self._send_json(200, db.list_files())

            rel = path.lstrip("/")
            if rel in ("styles.css", "inter.woff2", "app.js", "favicon.ico"):
                return self._serve_file(web_dir / rel)
            return self._serve_file(web_dir / "index.html")

        def do_POST(self):
            path = urlparse(self.path).path
            data = self._read_json()

            if path == "/api/settings":
                return self._send_json(200, db.update_settings(data))
            if path == "/api/boards":
                return self._send_json(201, db.create_board(data.get("name", ""), data.get("description", "")))
            if path.startswith("/api/boards/") and path.endswith("/save"):
                bid = path[len("/api/boards/"):-len("/save")]
                board = db.save_board(bid, data)
                return self._send_json(200, board) if board else self._send_json(404, {"error": "Not found"})
            if path == "/api/projects":
                return self._send_json(201, db.create_project(data.get("name", ""), data.get("description", ""), data.get("readme", "")))
            if path.startswith("/api/projects/") and path.endswith("/save"):
                pid = path[len("/api/projects/"):-len("/save")]
                proj = db.update_project(pid, data)
                return self._send_json(200, proj) if proj else self._send_json(404, {"error": "Not found"})
            if path == "/api/files":
                f = db.create_file(
                    data.get("project_id", ""),
                    data.get("file_name", ""),
                    data.get("language", "Text"),
                    data.get("description", ""),
                    data.get("content", ""),
                )
                return self._send_json(201, f)
            if path.startswith("/api/files/") and path.endswith("/save"):
                fid = path[len("/api/files/"):-len("/save")]
                f = db.update_file(fid, data)
                return self._send_json(200, f) if f else self._send_json(404, {"error": "Not found"})
            self._send_json(404, {"error": "Unknown endpoint"})

        def do_DELETE(self):
            path = urlparse(self.path).path
            if path.startswith("/api/boards/"):
                db.delete_board(path[len("/api/boards/"):])
                return self._send_json(200, {"ok": True})
            if path.startswith("/api/projects/"):
                db.delete_project(path[len("/api/projects/"):])
                return self._send_json(200, {"ok": True})
            if path.startswith("/api/files/"):
                db.delete_file(path[len("/api/files/"):])
                return self._send_json(200, {"ok": True})
            self._send_json(404, {"error": "Unknown endpoint"})

    return PinBoardHandler


def main():
    db = Database()
    web_dir = get_web_dir()
    server = ThreadingHTTPServer(("127.0.0.1", 0), make_handler(db, web_dir))
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()

    url = f"http://127.0.0.1:{port}/"
    if os.environ.get("PINBOARD_HEADLESS") == "1":
        print(f"PINBOARD_READY {url}", flush=True)
        return

    webview.create_window(
        "PinBoard",
        url,
        width=1360,
        height=880,
        min_size=(960, 640),
        background_color="#0f172a",
    )
    webview.start()
    server.shutdown()


if __name__ == "__main__":
    main()
