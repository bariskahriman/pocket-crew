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
from pocket_crew import bot, crew, leads, models, telegram, usage

TEAMS = crew.load(ROOT / "teams.toml")


class FakeTelegram:
    chat = 7

    def __init__(self):
        self.sent, self.queue, self.fail = [], [], False

    def updates(self, offset, wait=0):
        return [u for u in self.queue if u["update_id"] >= offset]

    def typing(self):
        pass

    def text(self, text):
        if self.fail:
            raise telegram.TelegramError("sendMessage failed: TimeoutError")
        self.sent.append(text)


class FakeModels:
    def __init__(self):
        self.used, self.prompts, self.error, self.usage = set(), [], None, usage.Usage()
        self.tokens, self.after = ["Claude", 1000, 200], {}
        self.talk, self.talks = [], []  # what leads answer next, and the prompts they got
        self.answers = [
            {"worth_doing": True, "title": "Watercolor clip", "reason": "It is the favorite.", "brief": "Short clip"},
            {"draft": "First draft"},
            {"verdict": "fixed", "draft": "Final draft", "review_note": "Made it shorter.", "question": "Post it?"}]

    def begin(self, read=True):
        self.used.clear()
        self.usage.clear()

    def finish(self):
        self.usage.limits.update(self.after)
        return self.usage

    def ask(self, prompt, schema):
        self.usage.calls.append(list(self.tokens))
        if self.error:
            raise self.error
        if "answer" in schema["required"]:  # a lead in a conversation
            answer = {name: [] if name == "ask" else "" for name in schema["required"]} | {"answer": "Sure."}
            if "step" in answer:
                answer |= {"step": "reply"} | (self.talk.pop(0) if self.talk else {})
            self.talks.append((prompt, schema))
            return answer
        answer = self.answers[len(self.prompts) % 3]
        assert set(answer) == set(schema["required"])
        self.prompts.append(prompt)
        self.used.add("Claude")
        return answer


def message(text, sender=7, chat=7, kind="private"):
    return {"from": {"id": sender}, "chat": {"id": chat, "type": kind}, "text": text}


class ChatSetup(unittest.TestCase):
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


class Chat(ChatSetup):
    def test_only_the_paired_private_chat_is_answered(self):
        for m in (message("status", sender=8), message("status", chat=8), message("status", kind="group"), {}, {"chat": {"id": 7, "type": "private"}, "from": {"id": 7}}):
            self.bot.handle(m)
        self.assertEqual(self.telegram.sent, [])
        self.assertIn("too long", self.say("x" * 2001))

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

    def test_usage_is_shown_only_in_the_status(self):
        self.assertIn("AI use today: none recorded.", self.say("status"))
        self.models.after = {"Claude": [{"weekly": (31, 9)}, {"weekly": (33, 9)}]}
        self.say("fact: a", "product run")
        self.assertNotRegex("".join(self.telegram.sent[-3:]), "token|limit")
        self.models.tokens, self.models.error = ["Codex", None, None], models.ModelError("Codex failed")
        self.models.after = {"Codex": [None, None]}
        self.say("growth run")
        status = self.say("status")
        self.assertIn("AI use today: Claude 3 calls, 4k tokens; Codex 1 call (1 not measured).", status)
        self.assertRegex(status, r"Claude limit \([-\d]+ [\d:]+\): weekly 33% \(\+2\)")
        self.assertRegex(status, r"Codex limit \(.+\): could not be read")

    def test_a_usage_problem_never_affects_the_run(self):
        self.models.finish = mock.Mock(side_effect=RuntimeError("x"))
        self.assertEqual(self.say("fact: a", "growth run"), "Final draft")

    def test_facts(self):
        self.say("fact: one", "fact: two: with a colon", "forget 1")
        self.assertEqual(self.bot.facts(), ["two: with a colon"])
        self.assertIn("looks like a key", self.say("fact: sk-" + "a1" * 10))
        self.assertIn("no fact", self.say("forget 9"))
        self.assertEqual(self.say("facts"), "1. two: with a colon")
        self.assertIn("growth run", self.say("help"))

    def test_uncertain_send_is_not_repeated(self):
        self.telegram.queue = [{"update_id": 5, "message": message("status")}]
        self.telegram.fail = True
        self.bot.step()
        self.telegram.fail = False
        self.bot.step()
        self.assertEqual(self.telegram.sent, [])


class Conversation(ChatSetup):
    def test_who_is_called(self):
        for text, key in {"Leo, what now?": "growth", "hi NORA": "management", "Good morning, Iris!": "creative",
                          "theo how is it going": "product", "Leo and Nora, look": "growth", "Leo's idea": None,
                          "Merhaba Leo, nasılsın": "growth", "I think Leo is right": None, "Leonard, hi": None,
                          "What now?": None}.items():
            with self.subTest(text):
                self.assertEqual(leads.addressed(text, TEAMS)[0], key)

    def test_the_conversation_goes_on_without_a_name(self):
        self.models.talk = [{"answer": "Hi!"}, {"answer": "A short clip."}]
        self.assertEqual(self.say("Leo, hello"), "Leo: Hi!")
        self.assertEqual(self.say("What should we post?"), "Leo: A short clip.")
        self.assertIn("Founder: Leo, hello\nLeo: Hi!\nFounder: What should we post?", self.models.talks[1][0])
        self.assertIn("Write in Turkish", self.models.talks[1][0])
        self.assertEqual(self.models.prompts, [])
        with mock.patch.object(bot.time, "time", return_value=bot.time.time() + bot.PAUSE + 5):
            self.assertEqual(self.say("And now?"), "Nora: Sure.")

    def test_a_lead_consults_once_and_colleagues_call_nobody(self):
        self.models.talk = [{"step": "consult", "answer": "Nora, Iris?", "ask": ["Nora", "Iris", "Theo"], "question": "Worth it?"},
                            {"answer": "We agree."}]
        self.say("fact: a", "Leo, is it worth it?")
        self.assertEqual([t.split(":")[0] for t in self.telegram.sent[1:]], ["Leo", "Nora", "Iris", "Leo"])
        prompts = self.models.talks
        self.assertEqual(prompts[1][1]["required"], ["answer"])
        self.assertIn("Worth it?", prompts[1][0])
        self.assertNotIn("CONVERSATION", prompts[1][0])
        self.assertNotIn("consult", prompts[3][1]["properties"]["step"]["enum"])

    def test_the_coordinator_consults_one(self):
        self.models.talk = [{"step": "consult", "answer": "?", "ask": ["Leo", "Iris"], "question": "?"}]
        self.say("fact: a", "Nora, thoughts?")
        self.assertEqual(len(self.models.talks), 3)

    def test_a_lead_starts_its_own_team_with_its_own_choice(self):
        self.models.answers = self.models.answers[1:] + self.models.answers[:1]
        self.models.talk = [{"step": "start", "answer": "On it.", "title": "Clip", "reason": "Liked.", "brief": "Short"}]
        self.assertEqual(self.say("fact: a", "Leo, draft a clip"), "Final draft")
        self.assertEqual(len(self.models.prompts), 2)  # no separate choice
        self.assertEqual(self.telegram.sent[1], "Leo: On it.")
        self.assertIn("Leo proposes: Clip", self.telegram.sent[2])
        self.assertNotIn("team", self.models.talks[0][1]["required"])
        self.assertIn("Noted for “Clip”", self.say("Leo, rejected: too long"))
        self.assertEqual(self.bot.db.execute("SELECT reply FROM runs").fetchone()[0], "rejected: too long")
        self.assertIn("no draft", self.say("Iris, used"))
        self.assertIn("Noted for", self.say("growth used"))

    def test_the_coordinator_briefs_another_team(self):
        self.models.talk = [{"step": "start", "answer": "Iris will.", "team": "creative", "brief": "BRIEF"}]
        self.assertEqual(self.say("fact: a", "please get me a concept"), "Final draft")
        self.assertIn("Iris is on it", self.telegram.sent[2])
        self.assertEqual(len(self.models.prompts), 3)
        self.assertIn("BRIEF", self.models.prompts[0])

    def test_work_cannot_start_without_facts_or_runs(self):
        self.say("Leo, draft a clip")
        self.assertNotIn("start", self.models.talks[-1][1]["properties"]["step"]["enum"])
        self.assertIn("no facts yet", self.models.talks[-1][0])
        self.say("fact: a", "growth run", "growth run", "growth run", "Leo, draft a clip")
        self.assertIn("used up", self.models.talks[-1][0])

    def test_chat_limits_keys_and_failures(self):
        self.assertIn("looks like a key", self.say("Leo, sk-" + "a1" * 10))
        self.assertEqual(self.models.talks, [])
        self.models.error = models.ModelError("Codex is out of quota")
        self.assertIn("Leo cannot answer right now (Codex is out of quota)", self.say("Leo, hi"))
        self.models.error, self.bot.daily_chats = None, 2
        self.assertEqual(self.say("hi"), "Leo: Sure.")
        self.assertIn("today's limit of 2 chat", self.say("hi"))
        self.assertIn("2/2 chat messages", self.say("status"))

    def test_unsupported_numbers_are_flagged(self):
        self.models.talk = [{"answer": "It grew 40%."}, {"answer": "You said 40%."}]
        self.assertIn("no source for: 40%", self.say("Leo, how are we?"))
        self.assertNotIn("no source", self.say("Theo, we grew 40%"))

    def test_crews_without_names_take_only_commands(self):
        plain = {key: {f: v for f, v in team.items() if f != "person"} for key, team in TEAMS.items()}
        plain = bot.Bot(self.telegram, self.models, plain, ":memory:")
        self.addCleanup(plain.db.close)
        plain.handle(message("Leo, hi"))
        self.assertIn("growth run", self.telegram.sent[-1])
        self.assertNotIn("by name", self.telegram.sent[-1])
        plain.handle(message("status"))
        self.assertNotIn("chat", self.telegram.sent[-1])
        self.assertEqual(self.models.talks, [])


class Engines(unittest.TestCase):
    def ask(self, codex, claude, times=1):
        """Replace both CLIs with small Python scripts."""
        script = lambda body: [sys.executable, "-c", "import sys,json,os;sys.stdin.read();" + body]
        with tempfile.TemporaryDirectory() as folder, \
                mock.patch.object(models, "codex_command", return_value=script(codex)) as command, \
                mock.patch.object(models, "claude_command", return_value=script(claude)):
            both = models.Models([{"name": "codex", "path": "x"}, {"name": "claude", "path": "x"}], Path(folder) / "w")
            self.usage = both.usage
            answers = [both.ask("prompt", crew.DRAFT) for _ in range(times)]
            return answers, both.used, command.call_count

    fail = staticmethod(lambda text: f"print({json.dumps({'type': 'turn.failed', 'error': {'message': text}})!r});sys.exit(1)")
    good = "print(json.dumps(dict(type='result', is_error=False, structured_output=dict(draft='from claude'))))"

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
        limited = "print(json.dumps(dict(type='result', is_error=True, result='You have hit your limit')));sys.exit(1)"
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
        body = "print(json.dumps(dict(type='result', structured_output=dict(draft=' '.join(os.environ)))))"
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


class Usage(unittest.TestCase):
    ask, fail, good = Engines.ask, staticmethod(Engines.fail), Engines.good

    def test_tokens_are_counted_and_unknown_is_not_zero(self):
        body = "open('output.json','w').write('{}');"
        done = {"type": "turn.completed", "usage": {"input_tokens": 900, "cached_input_tokens": 800, "output_tokens": 70}}
        self.ask(body + f"print({json.dumps(done)!r})", self.good)
        self.assertEqual(self.usage.calls, [["Codex", 900, 70]])
        self.ask(body + "print('{}')", self.good)
        self.assertEqual(self.usage.calls, [["Codex", None, None]])
        reply = {"type": "result", "structured_output": {}, "usage": {
            "input_tokens": 5, "cache_creation_input_tokens": 20, "cache_read_input_tokens": 300, "output_tokens": 40}}
        self.ask(self.fail("usage limit"), f"print({json.dumps(reply)!r})", 2)
        self.assertEqual(self.usage.calls, [["Claude", 325, 40]] * 2)  # the refused Codex call is not counted

    def test_claude_limits_come_with_the_answer(self):
        event = lambda info: f"print({json.dumps({'type': 'rate_limit_event', 'rate_limit_info': info})!r});"
        for info in ({}, {"unifiedWindows": None}, {"unifiedWindows": {"five_hour": {}}}):
            self.ask(self.fail("usage limit"), event(info) + self.good)
            self.assertEqual(self.usage.limits, {"Claude": [None, None]})
        self.ask(self.fail("usage limit"), event({"unifiedWindows": {
            "five_hour": {"utilization": 0.07, "resetsAt": 50}, "seven_day": {"utilization": 0.31, "resetsAt": 90},
            "other": {"utilization": 1}}}) + self.good)
        self.assertEqual(self.usage.limits["Claude"][1], {"5-hour": (7, 50), "weekly": (31, 90)})

    def test_codex_limits_are_read_without_a_model_call(self):
        def server(result, timeout=15):  # a busy computer can take seconds to start Python
            with tempfile.TemporaryDirectory() as folder:
                path = Path(folder) / "codex"
                path.write_text(f"""#!{sys.executable}
import sys, json, time
assert sys.argv[1:] == ["app-server"]
for line in sys.stdin:
    m = json.loads(line)
    if m.get("method") == "account/rateLimits/read" and {result!r} is None: time.sleep(60)
    if "id" in m: print(json.dumps({{"id": m["id"], "result": {result!r}}}), flush=True)
""")
                path.chmod(0o700)
                return usage.codex_limits(str(path), folder, dict(os.environ), timeout)
        window = lambda used, minutes: {"usedPercent": used, "windowDurationMins": minutes, "resetsAt": 9}
        self.assertEqual(server({"rateLimits": {"primary": window(3, 300), "secondary": window(100, 10080)}}),
                         {"5-hour": (3, 9), "weekly": (100, 9)})
        for bad in ({}, {"rateLimits": {"primary": None}}):
            self.assertIsNone(server(bad))
        self.assertIsNone(server(None, 1))
        self.assertIsNone(usage.codex_limits("/nonexistent", "/", {}))

    def test_codex_is_read_before_and_after_only_when_it_worked(self):
        with tempfile.TemporaryDirectory() as folder, \
                mock.patch.object(models, "codex_limits", side_effect=["before", "after", "before"]) as read:
            both = models.Models([{"name": "codex", "path": "x"}, {"name": "claude", "path": "x"}], Path(folder) / "w")
            both.begin()
            both.usage.calls.append(["Codex", 1, 1])
            self.assertEqual(both.finish().limits, {"Codex": ["before", "after"]})
            both.begin()
            self.assertEqual((both.finish().limits, both.usage.calls), ({}, []))
            both.begin(read=False)  # a chat
            both.usage.calls.append(["Codex", 1, 1])
            self.assertEqual(both.finish().limits, {})
            alone = models.Models([{"name": "claude", "path": "x"}], Path(folder) / "w")
            alone.begin()
            self.assertEqual((alone.finish().limits, read.call_count), ({}, 3))

    def test_the_rise_is_shown_only_when_known(self):
        week = lambda percent, reset=9000: {"weekly": (percent, reset)}
        self.assertEqual(usage.level(week(31), week(33)), "weekly 33% (+2)")
        self.assertEqual(usage.level(week(31, 0), week(32)), "weekly 32% (+1)")
        self.assertEqual(usage.level(week(0), week(1, 99000)), "weekly 1% (+1)")
        for before in (week(5), None, week(90), week(2, 99000)):  # no rise, unknown, renewed
            self.assertEqual(usage.level(before, week(5)), "weekly 5%")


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
        team = "[a]\n" + "".join(f"{field}='x'\n" for field in crew.FIELDS)
        for text, reason in {"[growth]\nname='x'": "missing", "[fact]\nname='x'": "cannot be used", "": "no teams",
                             team + "person='Two words'": "person", team + "person='Used'": "person",
                             team + "person=''": "must be text", team + "manner=1": "must be text",
                             team + "person='Al'\n" + team.replace("[a]", "[b]") + "person='AL'": "person"}.items():
            with self.subTest(text), self.assertRaisesRegex(ValueError, reason):
                crew.load(SimpleNamespace(read_text=lambda encoding: text))


if __name__ == "__main__":
    unittest.main()
