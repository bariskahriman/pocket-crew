"""Offline tests. No network, no real token and no model calls."""
import contextlib
import io
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from pocket_crew import __main__ as cli
from pocket_crew import bot, crew, models, telegram

TEAMS = crew.load(ROOT / "teams.toml")


class FakeTelegram:
    chat = 7

    def __init__(self):
        self.sent, self.queue, self.fail = [], [], False

    def updates(self, offset, wait=0):
        return [u for u in self.queue if u["update_id"] >= offset]

    def text(self, text):
        if self.fail:
            raise telegram.TelegramError("sendMessage failed: TimeoutError")
        self.sent.append(text)


class FakeModels:
    def __init__(self):
        self.used, self.prompts, self.error = set(), [], None
        self.answers = [
            {"worth_doing": True, "title": "Watercolor clip", "reason": "It is the favorite.", "brief": "Short clip"},
            {"draft": "First draft"},
            {"verdict": "fixed", "draft": "Final draft", "review_note": "Made it shorter.", "question": "Post it?"}]

    def ask(self, prompt, schema):
        if self.error:
            raise self.error
        answer = self.answers[len(self.prompts) % 3]
        assert set(answer) == set(schema["required"])
        self.prompts.append(prompt)
        self.used.add("Claude")
        return answer


def message(text, sender=7, chat=7, kind="private"):
    return {"from": {"id": sender}, "chat": {"id": chat, "type": kind}, "text": text}


class Chat(unittest.TestCase):
    def setUp(self):
        self.telegram, self.models = FakeTelegram(), FakeModels()
        self.bot = bot.Bot(self.telegram, self.models, TEAMS, ":memory:", "Turkish", 3)
        self.addCleanup(self.bot.db.close)
        quiet = contextlib.redirect_stderr(io.StringIO())
        quiet.__enter__()
        self.addCleanup(quiet.__exit__, None, None, None)

    def say(self, *texts):
        for text in texts:
            self.bot.handle(message(text))
        return self.telegram.sent[-1] if self.telegram.sent else None

    def test_only_the_paired_private_chat_is_answered(self):
        for m in (message("status", sender=8), message("status", chat=8), message("status", kind="group"),
                  message("x" * 2001), {}, {"chat": {"id": 7, "type": "private"}, "from": {"id": 7}}):
            self.bot.handle(m)
        self.assertEqual(self.telegram.sent, [])

    def test_a_run_needs_facts_first(self):
        self.assertEqual(self.say("growth run"), bot.WELCOME)
        self.assertEqual(self.models.prompts, [])

    def test_run_feedback_and_earlier_draft_reach_the_next_run(self):
        self.assertEqual(self.say("Fact: People love watercolor", "Growth run: for students"), "Final draft")
        self.assertIn("Watercolor clip", self.telegram.sent[-2])
        self.assertIn("Written by Claude", self.telegram.sent[-2])
        self.assertEqual(len(self.models.prompts), 3)
        for expected in ("People love watercolor", "for students", "Write in Turkish"):
            self.assertIn(expected, self.models.prompts[0])
        self.assertIn("First draft", self.models.prompts[2])
        self.say("rejected: too long", "creative run")
        self.assertIn("rejected: too long", self.models.prompts[3])
        self.assertIn("Final draft", self.models.prompts[3])

    def test_nothing_worth_doing_costs_one_call(self):
        self.models.answers[0]["worth_doing"] = False
        self.assertIn("nothing worth doing", self.say("fact: a", "product run"))
        self.assertEqual(len(self.models.prompts), 1)

    def test_rejected_draft_is_not_sent(self):
        self.models.answers[2]["verdict"] = "rejected"
        self.assertIn("rejected the draft", self.say("fact: a", "product run"))
        self.assertNotIn("Final draft", self.telegram.sent)

    def test_unsupported_numbers_and_links_are_flagged(self):
        self.models.answers[2]["draft"] = "A 15 second clip. 40% off, $5 a month, https://a.b"
        self.say("fact: It costs $5", "growth run")
        warning = self.telegram.sent[-2]
        self.assertIn("40%", warning)
        self.assertIn("https://a.b", warning)
        self.assertNotIn("$5", warning)

    def test_model_failure_and_daily_limit(self):
        self.models.error = models.ModelError("Codex is out of quota")
        self.assertIn("Codex is out of quota", self.say("fact: a", "growth run"))
        self.models.error = None
        self.assertIn("today's limit of 3", self.say("growth run", "growth run", "growth run"))
        self.assertIn("3/3", self.say("status"))

    def test_facts(self):
        self.say("fact: one", "fact: two: with a colon", "forget 1")
        self.assertEqual(self.bot.facts(), ["two: with a colon"])
        self.assertIn("looks like a key", self.say("fact: sk-" + "a1" * 10))
        self.assertIn("no fact", self.say("forget 9"))
        self.assertEqual(self.say("facts"), "1. two: with a colon")
        self.assertIn("growth run", self.say("hello"))

    def test_uncertain_send_is_not_repeated(self):
        self.telegram.queue = [{"update_id": 5, "message": message("status")}]
        self.telegram.fail = True
        self.bot.step()
        self.telegram.fail = False
        self.bot.step()
        self.assertEqual(self.telegram.sent, [])


class Engines(unittest.TestCase):
    def ask(self, codex, claude, times=1):
        """Replace both CLIs with small Python scripts."""
        script = lambda body: [sys.executable, "-c", "import sys,json,os;sys.stdin.read();" + body]
        with tempfile.TemporaryDirectory() as folder, \
                mock.patch.object(models, "codex_command", return_value=script(codex)) as command, \
                mock.patch.object(models, "claude_command", return_value=script(claude)):
            both = models.Models([{"name": "codex", "path": "x"}, {"name": "claude", "path": "x"}], Path(folder) / "w")
            answers = [both.ask("prompt", crew.DRAFT) for _ in range(times)]
            return answers, both.used, command.call_count

    fail = staticmethod(lambda text: f"print({json.dumps({'type': 'turn.failed', 'error': {'message': text}})!r});sys.exit(1)")
    good = "print(json.dumps(dict(is_error=False, structured_output=dict(draft='from claude'))))"

    def test_codex_answers(self):
        body = "open('output.json','w').write(json.dumps(dict(draft='from codex')));print('{\"type\":\"turn.completed\"}')"
        self.assertEqual(self.ask(body, self.good), ([{"draft": "from codex"}], {"Codex"}, 1))

    def test_quota_switches_engine_and_rests(self):
        answers, used, calls = self.ask(self.fail("You've hit your usage limit"), self.good, 2)
        self.assertEqual((answers[1], used, calls), ({"draft": "from claude"}, {"Claude"}, 1))

    def test_other_errors_are_shown_without_provider_text(self):
        for text, reason in {"401 Unauthorized": "sign in", "private detail": "Codex failed"}.items():
            with self.subTest(text), self.assertRaisesRegex(models.ModelError, reason) as caught:
                self.ask(self.fail(text), self.good)
            self.assertNotIn("private", str(caught.exception))

    def test_both_out_of_quota(self):
        limited = "print(json.dumps(dict(is_error=True, result='You have hit your limit')));sys.exit(1)"
        with self.assertRaisesRegex(models.ModelError, "Codex is out of quota; Claude is out of quota"):
            self.ask(self.fail("usage limit"), limited)

    def test_tool_use_is_refused(self):
        body = "open('output.json','w').write('{}');print(json.dumps(dict(item=dict(type='command_execution'))))"
        with self.assertRaisesRegex(models.ModelError, "tool"):
            self.ask(body, self.good)

    def test_timeout(self):
        with mock.patch.object(models, "TIMEOUT", 0.5), self.assertRaisesRegex(models.ModelError, "too long"):
            self.ask("import time;time.sleep(30)", self.good)

    def test_api_keys_are_not_passed_on(self):
        body = "print(json.dumps(dict(structured_output=dict(draft=' '.join(os.environ)))))"
        with mock.patch.dict(os.environ, {"ANTHROPIC_API_KEY": "x", "OPENAI_API_KEY": "x"}):
            answers, _, _ = self.ask(self.fail("usage limit"), body)
        self.assertNotIn("API_KEY", answers[0]["draft"])

    def test_restrictions_are_requested(self):
        codex = " ".join(models.codex_command("codex", Path("/w")))
        self.assertIn('":root"="deny"', codex)
        self.assertIn("network={enabled=false}", codex)
        self.assertIn("features.shell_tool=false", codex)
        claude = models.claude_command("claude", crew.DRAFT)
        self.assertEqual(claude[claude.index("--tools") + 1], "")


class Setup(unittest.TestCase):
    def test_pairing_needs_the_code_in_a_private_chat(self):
        fake = FakeTelegram()
        texts = [message("123456", 8, 9, "group"), message("000000", 8, 8), message("123456")]
        fake.queue = [{"update_id": n, "message": m} for n, m in enumerate(texts)]
        self.assertEqual(cli.pair(fake, "123456"), (7, 3))

    def test_setup_keeps_the_token_private(self):
        token = "123456:" + "A" * 35
        with tempfile.TemporaryDirectory() as folder:
            home = Path(folder) / "home"
            with mock.patch.multiple(cli, HOME=home, CONFIG=home / "config.json", pair=lambda *a: (7, 3)), \
                    mock.patch.object(cli.shutil, "which", side_effect=lambda n: "/bin/" + n), \
                    mock.patch.object(cli.getpass, "getpass", return_value=token), \
                    mock.patch("builtins.input", return_value=""), \
                    mock.patch.object(cli.Telegram, "call", return_value={"username": "crew_bot"}), \
                    contextlib.redirect_stdout(io.StringIO()) as out:
                cli.setup()
                cli.build().db.close()
                self.assertEqual((home / "config.json").stat().st_mode & 0o777, 0o600)
                (home / "config.json").chmod(0o644)
                with self.assertRaises(SystemExit):
                    cli.build()
            self.assertNotIn(token, out.getvalue())

    def test_errors_hide_the_token(self):
        token = "123456:" + "A" * 35
        with mock.patch.object(telegram.http.client, "HTTPSConnection") as https:
            https.return_value.request.side_effect = OSError(token)
            with self.assertRaises(telegram.TelegramError) as caught:
                telegram.Telegram(token, 7).text("x")
            self.assertNotIn(token, str(caught.exception))
            self.assertEqual(https.return_value.request.call_count, 1)

    def test_long_text_is_split(self):
        client = telegram.Telegram("t", 7)
        with mock.patch.object(client, "call") as call:
            client.text("a" * 7001)
        self.assertEqual([len(c.args[1]["text"]) for c in call.call_args_list], [3500, 3500, 1])

    def test_bad_teams_are_explained(self):
        for text, reason in {"[growth]\nname='x'": "missing", "[fact]\nname='x'": "cannot be used", "": "no teams"}.items():
            with self.subTest(text), self.assertRaisesRegex(ValueError, reason):
                crew.load(SimpleNamespace(read_text=lambda encoding: text))


if __name__ == "__main__":
    unittest.main()
