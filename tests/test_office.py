"""Offline tests for the virtual office. Uses a local server on a free port only."""
import contextlib
import http.client
import io
import json
import os
import re
import sys
import tempfile
import threading
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest import mock

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT), str(ROOT / "tests")]
from pocket_crew import __main__ as cli
from pocket_crew import bot, models, office
from test_pocket_crew import TEAMS, FakeModels, FakeTelegram, message


class Office(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.file = Path(folder.name) / "office.json"
        self.server = office.Server(self.file, ROOT / "teams.toml", port=0)
        threading.Thread(target=self.server.serve_forever, args=(0.01,), daemon=True).start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)
        self.telegram, self.models = FakeTelegram(), FakeModels()
        self.bot = bot.Bot(self.telegram, self.models, TEAMS, ":memory:", status_file=self.file)
        self.addCleanup(self.bot.db.close)
        quiet = contextlib.redirect_stderr(io.StringIO())
        self.errors = quiet.__enter__()
        self.addCleanup(quiet.__exit__, None, None, None)

    def get(self, path, method="GET", **headers):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=5)
        connection.request(method, path, headers=headers)
        response = connection.getresponse()
        result = response.status, response.headers, response.read()
        connection.close()
        return result

    def fetch(self, path="/api/status"):
        status, _, body = self.get(path)
        return status, json.loads(body)

    def say(self, *texts):
        for text in texts:
            self.bot.handle(message(text))

    def test_page_blocks_outside_connections(self):
        status, headers, _ = self.get("/")
        self.assertEqual(status, 200)
        self.assertIn("default-src 'self'", headers["Content-Security-Policy"])

    def test_other_host_names_are_refused(self):
        for path in ("/", "/api/teams", "/api/status?scene=empty"):
            self.assertEqual(self.get(path, Host="evil.example")[0], 403)
            self.assertEqual(self.get(path, Host="localhost:8766")[0], 200)

    def test_the_phone_address_is_allowed_only_when_given(self):
        phone = "100.101.102.103"
        self.assertEqual(self.get("/", Host=phone)[0], 403)
        with office.Server(self.file, ROOT / "teams.toml", 0, phone) as server:
            self.assertEqual(server.server_address[0], "127.0.0.1")
            self.assertEqual(server.names, {"127.0.0.1", "localhost", phone})
        for bad in ("evil.example", "192.168.1.5", "8.8.8.8", "instal"):
            with self.subTest(bad), self.assertRaisesRegex(ValueError, "Tailscale"):
                office.Server(self.file, ROOT / "teams.toml", 0, bad)

    def test_only_web_files_are_served_and_nothing_is_written(self):
        for path in ("/../office.py", "/%2e%2e/office.py", "/pixel/"):
            self.assertEqual(self.get(path)[0], 404, path)
        self.assertEqual(self.get("/api/status", "POST")[0], 501)

    def test_built_engine_is_complete_and_offline(self):
        for name in ("motor.js", "assets.json", "LICENSE", "FSPixelSansUnicode-Regular.woff2"):
            self.assertEqual(self.get("/pixel/" + name)[0], 200, name)
        engine = (office.WEB / "pixel/motor.js").read_text(encoding="utf-8")
        # The terminal, chat and server parts of Pixel Agents must stay out of the build.
        for word in ("WebSocket", "XMLHttpRequest", "sendBeacon", "xterm", "launchAgent", "fetch("):
            self.assertNotIn(word, engine)

    def test_floor_plan_uses_known_furniture(self):
        known = {item["id"] for item in json.loads((office.WEB / "pixel/assets.json").read_text())["catalog"]}
        plan = (office.WEB / "plan.js").read_text()
        used = set(re.findall(r"\['([A-Z_0-9]+)', \d+, -?\d+\]", plan)) | set(re.findall(r"put\('([A-Z_]+)'", plan))
        self.assertGreater(len(used), 12)
        self.assertEqual(used - known, set())

    def test_rooms_follow_teams_toml(self):
        self.assertEqual([(t["id"], t["name"], t["lead"], t["specialist"], t["person"]) for t in self.fetch("/api/teams")[1]],
                         [(key, t["name"], t["lead"], t["specialist"], t["person"]) for key, t in TEAMS.items()])

    def test_sample_scenes(self):
        now = datetime(2026, 12, 25, 12, tzinfo=timezone.utc)
        self.assertEqual(office.sample("reviewing", TEAMS, now)["active"], {"team": "growth", "step": "reviewing", "asker": None})
        self.assertEqual(office.sample("consulting", TEAMS, now)["active"],
                         {"team": "growth", "step": "consulting", "asker": "management"})
        self.assertIsNone(office.sample("waiting", TEAMS, now)["active"])
        self.assertEqual(office.sample("empty", TEAMS, now)["runs"], [])
        self.assertTrue(office.sample("failed", {"growth": TEAMS["growth"]}, now)["sample"])

    def test_a_run_is_shown_step_by_step(self):
        seen = []
        answer = self.models.ask
        self.models.ask = lambda *args: (seen.append(self.fetch()[1]), answer(*args))[1]
        self.say("fact: People like watercolor", "growth run")
        self.assertEqual([s["active"] for s in seen], [{"team": "growth", "step": step, "asker": None} for step in office.STEPS])
        self.assertEqual([s["runs"] for s in seen], [[], [], []])
        code, status = self.fetch()
        self.assertEqual((code, status["active"], status["sample"]), (200, None, False))
        self.assertEqual([(r["title"], r["outcome"], r["draft"]) for r in status["runs"]],
                         [("Watercolor clip", "fixed", "Final draft")])
        self.assertEqual(self.file.stat().st_mode & 0o777, 0o600)

    def test_conversations_are_shown_without_their_text(self):
        seen, answer = [], self.models.ask
        self.models.ask = lambda *args: (seen.append(self.fetch()[1]["active"]), answer(*args))[1]
        self.models.talk = [{"step": "consult", "answer": "SECRET", "ask": ["Iris"], "question": "SECRET"}]
        self.say("Leo, SECRET")
        self.assertEqual([(a["team"], a["step"], a["asker"]) for a in seen],
                         [("growth", "answering", None), ("creative", "consulting", "growth"), ("growth", "answering", None)])
        self.assertIsNone(self.fetch()[1]["active"])
        self.assertNotIn("SECRET", self.file.read_text())

    def test_a_file_from_an_older_bot_still_works(self):
        office.write(self.file, self.bot.db, TEAMS, "growth", "choosing")
        raw = json.loads(self.file.read_text())
        del raw["active"]["asker"]
        self.file.write_text(json.dumps(raw))
        self.assertEqual(self.fetch()[0], 200)

    def test_an_update_changes_the_version_an_open_page_watches(self):
        with tempfile.TemporaryDirectory() as folder, mock.patch.object(office, "WEB", Path(folder)):
            page = Path(folder) / "office.js"
            page.write_text("1")
            version = lambda: self.get("/api/status")[1]["X-Version"]
            first = version()
            self.assertEqual(version(), first)
            os.utime(page, (1, 9_999_999_999))
            self.assertNotEqual(version(), first)

    def test_a_failed_run_leaves_the_team_idle(self):
        self.models.error = models.ModelError("Claude failed")
        self.say("fact: x", "growth run")
        status = self.fetch()[1]
        self.assertEqual((status["active"], status["runs"][0]["outcome"]), (None, "failed"))

    def test_a_broken_office_never_stops_a_run(self):
        self.bot.status_file = self.file.parent / "missing" / "office.json"
        self.say("fact: x", "growth run")
        self.assertEqual(self.telegram.sent[-1], "Final draft")
        self.assertEqual(self.errors.getvalue().count("office"), 1)

    def test_private_team_text_stays_out(self):
        self.say("fact: x", "management run", "rejected: SECRET")
        self.bot.step()
        self.assertNotIn("SECRET", self.file.read_text())
        raw = json.loads(self.file.read_text())
        self.assertEqual([raw["runs"][0][f] for f in ("title", "draft", "reply")], ["", "", "rejected"])
        raw["runs"][0] |= {"title": "SECRET", "draft": "SECRET", "extra": "SECRET"}
        self.file.write_text(json.dumps(raw))
        self.assertNotIn("SECRET", json.dumps(self.fetch()[1]))

    def test_missing_file_is_not_replaced_by_sample_data(self):
        self.assertEqual(self.fetch(), (404, None))

    def test_bad_files_are_refused(self):
        self.say("fact: x", "growth run")
        good = json.loads(self.file.read_text())
        run = good["runs"][0]
        for bad in ("", "[]", "null", "{", "[" * 100_000, good | {"updated": "yesterday"}, good | {"updated": None},
                    good | {"updated": "2026-12-25T10:00:00"}, good | {"active": {"team": "x", "step": "drafting"}},
                    good | {"active": "growth"}, good | {"active": {"team": "growth", "step": "consulting"}},
                    good | {"active": {"team": "growth", "step": "answering", "asker": "x"}}, good | {"runs": [run | {"draft": {}}]}, good | {"runs": None},
                    good | {"runs": [run | {"day": "x"}]}, good | {"runs": [run | {"team": []}]}):
            with self.subTest(str(bad)[:60]):
                self.file.write_text(bad if isinstance(bad, str) else json.dumps(bad))
                self.assertEqual(self.fetch(), (503, None))
        self.file.write_text(json.dumps(good | {"runs": [run | {"team": "removed"}, run]}))
        self.assertEqual([r["team"] for r in self.fetch()[1]["runs"]], ["growth"])

    def test_only_our_own_private_file_is_read(self):
        self.bot.office()
        self.assertEqual(self.fetch()[0], 200)
        with mock.patch.object(office.os, "getuid", return_value=os.getuid() + 1):
            self.assertEqual(self.fetch()[0], 503)
        self.file.chmod(0o644)
        self.assertEqual(self.fetch()[0], 503)
        self.file.unlink()
        os.mkfifo(self.file, 0o600)
        self.assertEqual(self.fetch()[0], 503)
        self.file.unlink()
        self.file.symlink_to("/etc/hosts")
        self.assertEqual(self.fetch()[0], 503)

    def test_commands(self):
        with mock.patch.object(cli, "office_install") as install, mock.patch.object(cli, "office_uninstall") as remove, \
                mock.patch.object(cli, "office_run") as run, contextlib.redirect_stdout(io.StringIO()):
            for options in ([], ["install"], ["phone"], ["uninstall"], ["100.101.102.103"]):
                with mock.patch.object(sys, "argv", ["pocket_crew", "office", *options]), \
                        mock.patch.object(cli.os, "umask"):
                    cli.main()
        self.assertEqual(install.call_args_list, [mock.call(False), mock.call(True)])
        self.assertEqual(run.call_args_list, [mock.call(None), mock.call("100.101.102.103")])
        remove.assert_called_once_with()
        for argv in (["pocket_crew"], ["pocket_crew", "run", "x"], ["pocket_crew", "x"]):
            with mock.patch.object(sys, "argv", argv), mock.patch.object(cli.os, "umask"), self.assertRaises(SystemExit):
                cli.main()


if __name__ == "__main__":
    unittest.main()
