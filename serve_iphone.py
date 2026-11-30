import mimetypes
import socket
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

IOS_DIR = Path(__file__).resolve().parent / "ios"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8443


def get_lan_ip() -> str:
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


class PwaHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def do_GET(self):
        path = urlparse(self.path).path.lstrip("/")
        if not path:
            path = "index.html"
        target = IOS_DIR / path
        if not target.exists() or not target.is_file():
            target = IOS_DIR / "index.html"

        mime, _ = mimetypes.guess_type(str(target))
        if target.suffix == ".woff2":
            mime = "font/woff2"
        elif target.suffix == ".js":
            mime = "application/javascript; charset=utf-8"
        elif target.suffix == ".css":
            mime = "text/css; charset=utf-8"
        elif target.suffix == ".html":
            mime = "text/html; charset=utf-8"
        elif target.suffix == ".json":
            mime = "application/manifest+json; charset=utf-8"
        elif target.suffix == ".png":
            mime = "image/png"

        data = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", mime or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)


def main():
    ip = get_lan_ip()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), PwaHandler)
    print("=" * 60)
    print("  PinBoard iPhone PWA Server")
    print("=" * 60)
    print(f"  Local PC URL : http://127.0.0.1:{PORT}/")
    print(f"  iPhone URL   : http://{ip}:{PORT}/")
    print()
    print("  On your iPhone (same Wi-Fi):")
    print("   1. Open Safari and go to the iPhone URL above")
    print("   2. Tap the Share button -> 'Add to Home Screen'")
    print("   Note: For full offline Service Worker caching on iOS,")
    print("   Safari requires HTTPS (e.g. deploy the 'ios/' folder")
    print("   to GitHub Pages / Cloudflare Pages / Netlify Drop,")
    print("   then open once and Add to Home Screen).")
    print("=" * 60)
    print("  Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
