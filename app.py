from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs, unquote

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        u = urlparse(self.path)
        q = parse_qs(u.query)
        if "d" in q:
            print("\n=== FLAG DUMP ===", flush=True)
            print(unquote(q["d"][0]), flush=True)
            print("=== END ===\n", flush=True)
        else:
            print("HIT:", self.path, flush=True)
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"ok")
    def log_message(self, *a):  # silence default noise
        pass

HTTPServer(("127.0.0.1", 90), H).serve_forever()
