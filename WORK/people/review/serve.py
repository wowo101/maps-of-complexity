"""The key-status review page on http://127.0.0.1:8765/: the open cases from key-rulings.json, the rulings kept in
WORK/people/my-rulings.json as they are entered. Rerun rulings.py first if the pass or the data changed.

    python3 -I WORK/people/review/serve.py [port]
"""
import http.server
import json
import os
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
PEOPLE = HERE.parent
CASES = PEOPLE / "key-rulings.json"
RULINGS = PEOPLE / "my-rulings.json"


class Handler(http.server.BaseHTTPRequestHandler):
    def send(self, status, body, kind="application/json; charset=utf-8"):
        data = body if isinstance(body, bytes) else body.encode()
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path in ("/", "/index.html"):
            self.send(200, (HERE / "index.html").read_bytes(), "text/html; charset=utf-8")
        elif self.path == "/cases":
            self.send(200, CASES.read_bytes())
        elif self.path == "/rulings":
            self.send(200, RULINGS.read_bytes() if RULINGS.exists() else b'{"rulings": []}')
        else:
            self.send(404, '{"error": "not found"}')

    def do_PUT(self):
        if self.path != "/rulings":
            return self.send(404, '{"error": "not found"}')
        try:
            body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))))
            assert isinstance(body, dict) and isinstance(body.get("rulings"), list)
        except (ValueError, AssertionError):
            return self.send(400, '{"error": "expected {\\"rulings\\": [...]}"}')
        tmp = RULINGS.with_suffix(".tmp")
        tmp.write_text(json.dumps(body, indent=1, ensure_ascii=False) + "\n")
        os.replace(tmp, RULINGS)
        self.send(200, '{"saved": true}')

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f"http://127.0.0.1:{port}/  (rulings saved to {RULINGS.relative_to(PEOPLE.parents[1])})")
    http.server.ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()
