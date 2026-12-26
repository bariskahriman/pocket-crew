"""Virtual office: a read-only screen for the teams, served to this computer only.

The bot writes one status file; the office reads it. Nothing here can reach the bot, its token or the network.
"""
import json
import os
import stat
from datetime import datetime, timedelta, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from ipaddress import ip_address, ip_network
from pathlib import Path
from socketserver import TCPServer
from urllib.parse import parse_qs, urlsplit

from . import crew

WEB = Path(__file__).resolve().parent / "web"
PORT = 8766
STEPS = ("choosing", "drafting", "reviewing")
TALK = ("answering", "consulting")  # a lead in a conversation; what is said stays in Telegram
FIELDS = ("team", "day", "title", "outcome", "reply", "draft")
LIMIT = 20


def view(run, teams):
    """What the page may show. A private team's title, draft and remarks stay in Telegram."""
    if run["outcome"] not in ("approved", "fixed"):
        run = run | {"draft": ""}
    if teams[run["team"]].get("private"):
        run = run | {"title": "", "draft": "", "reply": run["reply"].partition(":")[0]}
    return run


def write(path, db, teams, team=None, step=None, run=0, asker=None):
    """Replace the whole file at once, so a reader never sees half of it."""
    rows = db.execute("SELECT id, team, day, title, outcome, reply, draft FROM runs WHERE id!=? "
                      "ORDER BY id DESC LIMIT ?", (run, LIMIT)).fetchall()
    runs = [{"id": row[0], **dict(zip(FIELDS, (value or "" for value in row[1:])))} for row in rows]
    status = {"sample": False, "updated": datetime.now(timezone.utc).isoformat(timespec="seconds"),
              "active": {"team": team, "step": step, "asker": asker} if team else None,
              "runs": [view(run, teams) for run in runs if run["team"] in teams]}
    fresh = path.with_suffix(".new")
    fresh.unlink(missing_ok=True)
    with os.fdopen(os.open(fresh, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "w", encoding="utf-8") as file:
        json.dump(status, file, ensure_ascii=False)
    fresh.replace(path)


def read(path, teams):
    """The bot's file, reduced to the fields the page knows. Anything unexpected is an error, never a guess."""
    # Opening must not follow a link or wait on a pipe.
    with os.fdopen(os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK), "rb") as file:
        info = os.fstat(file.fileno())
        if (not stat.S_ISREG(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077
                or info.st_size > 1_000_000):
            raise ValueError("status file permissions")
        raw = json.loads(file.read(1_000_001))
    written, active = datetime.fromisoformat(raw["updated"]), raw["active"]
    asker = active and active.get("asker")
    if (written.tzinfo is None
            or active is not None and (active["team"] not in teams or active["step"] not in STEPS + TALK)
            or (asker not in teams if active and active["step"] == "consulting" else asker is not None)):
        raise ValueError("status file format")
    runs = []
    for run in raw["runs"][:50]:
        fields = {name: run[name] for name in FIELDS}
        if type(run["id"]) is not int or not all(type(value) is str for value in fields.values()):
            raise ValueError("status file format")
        datetime.strptime(run["day"], "%Y-%m-%d")
        if run["team"] in teams:  # a team removed from teams.toml has no room
            runs.append(view({"id": run["id"], **fields}, teams))
    return {"sample": False, "updated": written.isoformat(), "runs": runs,
            "active": active and {"team": active["team"], "step": active["step"], "asker": asker}}


def sample(scene, teams, now=None):
    """Made-up runs for checking the design. `active` is the run in progress; `runs` is newest first."""
    now = now or datetime.now(timezone.utc)
    today, earlier = now.date().isoformat(), (now - timedelta(3)).date().isoformat()
    team = lambda n: list(teams)[n % len(teams)]
    runs = [
        (4, team(2), today, "Sample: Paper-cut winter", "approved", "" if scene == "waiting" else "used",
         "This is a sample draft.\n\nConcept: Paper Winter\nPitch: A winter cut layer by layer\n\n"
         "Prompt:\nLayered paper-cut winter landscape, soft side light, visible paper edges\n\n"
         "Look for: Are the paper layers clearly separate?"),
        (3, team(0), today, "Sample: Weekly brief", "approved", "used", "This is a sample draft."),
        (2, team(1), earlier, "Sample: From sketch to picture", "fixed", "edited: shorter opening",
         "This is a sample draft.\n\nHook: I drew this. Now watch.\n\nOn screen: First a plain sketch, then the result."),
        (1, team(1), earlier, "Sample: Style of the week", "rejected", "", ""),
    ]
    if scene == "failed":
        runs.insert(0, (5, team(3), today, "", "failed", "", ""))
    written = now - timedelta(hours=2) if scene == "stale" else now
    return {"sample": True, "updated": written.isoformat(timespec="seconds"),
            "active": {"team": team(1), "step": scene, "asker": team(0) if scene == "consulting" else None}
            if scene in STEPS + TALK else None,
            "runs": [] if scene == "empty" else [view({"id": n, **dict(zip(FIELDS, rest))}, teams) for n, *rest in runs]}


class Handler(SimpleHTTPRequestHandler):
    extensions_map = SimpleHTTPRequestHandler.extensions_map | {".js": "text/javascript"}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=WEB, **kwargs)

    def do_GET(self):
        # Another website must not read this page by pointing its own name at 127.0.0.1.
        if self.headers.get("Host", "").rsplit(":", 1)[0] not in self.server.names:
            return self.send_error(403)
        url = urlsplit(self.path)
        if url.path not in ("/api/teams", "/api/status"):
            return super().do_GET()
        scene = parse_qs(url.query).get("scene")
        code, answer = 200, None
        try:
            teams = crew.load(self.server.teams)
            if url.path == "/api/teams":
                answer = [{"id": key, "private": bool(team.get("private")),
                           "person": team.get("person", ""),
                           **{name: team[name] for name in ("name", "lead", "specialist")}} for key, team in teams.items()]
            else:
                answer = sample(scene[0], teams) if scene else read(self.server.status, teams)
        except FileNotFoundError:
            code = 404
        except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
            code = 503
        body = json.dumps(answer, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        # An open page reloads itself when its own files have changed.
        self.send_header("X-Version", str(max(file.stat().st_mtime_ns for file in WEB.rglob("*"))))
        self.end_headers()
        self.wfile.write(body)

    def do_HEAD(self):
        self.send_error(405)

    def list_directory(self, path):
        self.send_error(404)

    def end_headers(self):
        # The browser itself blocks any outside connection, including from the drawing engine.
        self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self' 'unsafe-inline'; "
                         "img-src 'self' data:; frame-ancestors 'none'; form-action 'none'; base-uri 'none'")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    """Listens on this computer only. `phone` is the private Tailscale address the page may also be opened under."""
    daemon_threads = True

    def __init__(self, status, teams, port=PORT, phone=None):
        self.status, self.teams, self.names = status, teams, {"127.0.0.1", "localhost"}
        if phone:
            try:
                private = ip_address(phone) in ip_network("100.64.0.0/10")
            except ValueError:
                private = False
            if not private:
                raise ValueError("expected a Tailscale address, 100.x.y.z")
            self.names.add(phone)
        super().__init__(("127.0.0.1", port), Handler)

    def server_bind(self):
        # The standard version looks up this computer's name first, which can hang for many seconds.
        TCPServer.server_bind(self)
        self.server_name, self.server_port = self.server_address[:2]
