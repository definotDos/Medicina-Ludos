import json
import os
import time
from http.client import HTTPException
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen


BACKEND_DIR = Path(__file__).resolve().parent
MAX_BODY_BYTES = 16 * 1024


def load_local_env():
    """Load Backend/.env without overriding variables supplied by the shell."""
    env_file = BACKEND_DIR / ".env"
    if not env_file.is_file():
        return
    for raw_line in env_file.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#"):
            continue
        if line.startswith("export "):
            line = line[7:].strip()
        name, separator, value = line.partition("=")
        if not separator or not name.strip():
            continue
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in ("'", '"'):
            value = value[1:-1]
        os.environ.setdefault(name.strip(), value)


load_local_env()


def supabase_setting(name, legacy_name):
    return os.getenv(name) or os.getenv(legacy_name, "")


def database_status():
    """Ask Supabase whether its API is connected to the Postgres database."""
    supabase_url = supabase_setting("SUPABASE_URL", "VITE_SUPABASE_URL").rstrip("/")
    anon_key = supabase_setting("SUPABASE_ANON_KEY", "VITE_SUPABASE_PUBLISHABLE_KEY")
    if not supabase_url or not anon_key:
        return {"connected": False, "reason": "not_configured"}
    request = Request(f"{supabase_url}/rest-admin/v1/ready", headers={"apikey": anon_key})
    started = time.monotonic()
    try:
        with urlopen(request, timeout=8) as response:
            response.read()
    except (OSError, HTTPException, ValueError):
        return {"connected": False, "reason": "unreachable"}
    return {"connected": True, "latencyMs": round((time.monotonic() - started) * 1000)}


class ApiHandler(BaseHTTPRequestHandler):
    def _send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/health":
            configured = bool(
                supabase_setting("SUPABASE_URL", "VITE_SUPABASE_URL")
                and supabase_setting("SUPABASE_ANON_KEY", "VITE_SUPABASE_PUBLISHABLE_KEY")
            )
            self._send_json(200, {"ok": True, "supabaseConfigured": configured})
            return
        if self.path == "/api/health/database":
            self._send_json(200, database_status())
            return
        self._send_json(404, {"error": "Endpoint not found."})

    def do_POST(self):
        if self.path != "/api/auth/login":
            self._send_json(404, {"error": "Endpoint not found."})
            return

        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"error": "Invalid request size."})
            return
        if content_length < 0 or content_length > MAX_BODY_BYTES:
            self._send_json(413, {"error": "Request body is too large."})
            return
        try:
            body = json.loads(self.rfile.read(content_length) or b"{}")
        except (json.JSONDecodeError, UnicodeDecodeError):
            self._send_json(400, {"error": "Request body must be valid JSON."})
            return
        if not isinstance(body, dict):
            self._send_json(400, {"error": "Email and password are required."})
            return

        email = body.get("email")
        password = body.get("password")
        if not isinstance(email, str) or not email.strip() or not isinstance(password, str) or not password:
            self._send_json(400, {"error": "Email and password are required."})
            return

        supabase_url = supabase_setting("SUPABASE_URL", "VITE_SUPABASE_URL").rstrip("/")
        anon_key = supabase_setting("SUPABASE_ANON_KEY", "VITE_SUPABASE_PUBLISHABLE_KEY")
        if not supabase_url or not anon_key:
            self._send_json(503, {"error": "Supabase is not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in Backend/.env."})
            return

        auth_url = f"{supabase_url}/auth/v1/token?{urlencode({'grant_type': 'password'})}"
        request = Request(
            auth_url,
            data=json.dumps({"email": email.strip(), "password": password}).encode("utf-8"),
            headers={"apikey": anon_key, "Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urlopen(request, timeout=15) as response:
                result = json.loads(response.read())
            user = result.get("user", {})
            self._send_json(200, {"user": {"id": user.get("id"), "email": user.get("email")}})
        except HTTPError as error:
            if error.code in (400, 401, 403):
                self._send_json(401, {"error": "Email or password is incorrect."})
            else:
                self._send_json(502, {"error": "Supabase login is temporarily unavailable."})
        except (URLError, TimeoutError, json.JSONDecodeError):
            self._send_json(502, {"error": "Could not reach Supabase. Check the backend connection and try again."})

    def log_message(self, format_string, *args):
        print("%s - %s" % (self.address_string(), format_string % args))


if __name__ == "__main__":
    port = int(os.getenv("PORT", "3001"))
    server = ThreadingHTTPServer(("127.0.0.1", port), ApiHandler)
    print(f"Medicina Ludus Python API listening on http://127.0.0.1:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("Stopping backend...")
    finally:
        server.server_close()
