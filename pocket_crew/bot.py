"""The chat loop. It answers one private Telegram chat and starts work only when asked."""
import re
import sqlite3
import sys
import time
from datetime import datetime, timezone

from . import crew, office
from .models import ModelError
from .telegram import TelegramError
from .usage import level, tokens

FACT_LIMIT = 50
SECRET = re.compile(r"-----BEGIN|\b(?:sk|rk|pk)[_-]\w{8,}|[A-Za-z0-9_-]{32,}")
WELCOME = """Your crew knows nothing about your product yet. Tell it a few things first, one message each:

fact: who uses it, or who you want to use it
fact: what people like most
fact: what is free, what is paid and the price
fact: where you can post, and how often
fact: what you already tried and how it went"""


class Bot:
    def __init__(self, telegram, models, teams, path, language="English", daily_runs=5, status_file=None):
        self.telegram, self.models, self.teams = telegram, models, teams
        self.language, self.daily_runs = language, daily_runs
        self.status_file, self.office_failed = status_file, False
        self.db = sqlite3.connect(path)
        self.db.executescript(
            "CREATE TABLE IF NOT EXISTS state(name TEXT PRIMARY KEY, value INTEGER);"
            "CREATE TABLE IF NOT EXISTS facts(id INTEGER PRIMARY KEY, text TEXT);"
            "CREATE TABLE IF NOT EXISTS runs(id INTEGER PRIMARY KEY, day TEXT, team TEXT, title TEXT,"
            " outcome TEXT, draft TEXT, reply TEXT);"
            "CREATE TABLE IF NOT EXISTS usage(day TEXT, team TEXT, model TEXT, sent INTEGER, received INTEGER);"
            "CREATE TABLE IF NOT EXISTS limits(model TEXT PRIMARY KEY, time TEXT, text TEXT);")

    def office(self, *active):
        """Tell the virtual office what is happening. A failure here must never affect a run."""
        if not self.status_file:
            return
        try:
            office.write(self.status_file, self.db, self.teams, *active)
            self.office_failed = False
        except Exception as error:
            if not self.office_failed:
                log("office", error)
            self.office_failed = True

    def spent(self, team):
        """Save the tokens and limits of the run that just ended. A failure here must never affect the run."""
        try:
            usage, now = self.models.finish(), datetime.now()
            today = now.astimezone(timezone.utc).date().isoformat()
            with self.db:
                self.db.executemany("INSERT INTO usage VALUES(?,?,?,?,?)", [(today, team, *c) for c in usage.calls])
                self.db.executemany("INSERT OR REPLACE INTO limits VALUES(?,?,?)", [
                    (model, now.strftime("%Y-%m-%d %H:%M"), level(before, after) if after else "could not be read")
                    for model, (before, after) in usage.limits.items()])
        except Exception as error:
            log("usage", error)

    def help(self):
        return "\n".join(["Start a team:", *(f"• {key} run" for key in self.teams),
                          f"• {next(iter(self.teams))} run: a topic you choose", "", "Teach the crew:",
                          "• fact: something it should know", "• facts", "• forget 2", "",
                          "After a draft:", "• used, edited or rejected", "• rejected: too long", "", "• status"])

    def facts(self):
        return [row[0] for row in self.db.execute("SELECT text FROM facts ORDER BY id")]

    def add_fact(self, text):
        if not text:
            return "Write it after the colon. Example: fact: Most of our users are students."
        if SECRET.search(text):
            return "That looks like a key or password, so I did not save it. If it is one, delete it here and replace it."
        if len(self.facts()) >= FACT_LIMIT:
            return f"I keep at most {FACT_LIMIT} facts. Remove one first, for example: forget 1"
        with self.db:
            self.db.execute("INSERT INTO facts(text) VALUES(?)", (" ".join(text.split()),))
        return f"Saved. The crew knows {len(self.facts())} facts."

    def forget(self, number):
        rows = self.db.execute("SELECT id, text FROM facts ORDER BY id").fetchall()
        if not 1 <= number <= len(rows):
            return "There is no fact with that number. Write facts to see the list."
        with self.db:
            self.db.execute("DELETE FROM facts WHERE id=?", (rows[number - 1][0],))
        return "Forgotten: " + rows[number - 1][1]

    def feedback(self, word, note):
        row = self.db.execute("SELECT id, title FROM runs WHERE outcome IN ('approved','fixed') "
                              "ORDER BY id DESC LIMIT 1").fetchone()
        if not row:
            return "There is no draft to reply to yet."
        with self.db:
            self.db.execute("UPDATE runs SET reply=? WHERE id=?", (word + (": " + note if note else ""), row[0]))
        return f"Noted for “{row[1]}”. The next run will take it into account."

    def runs_today(self):
        today = datetime.now(timezone.utc).date().isoformat()
        return today, self.db.execute("SELECT count(*) FROM runs WHERE day=?", (today,)).fetchone()[0]

    def status(self):
        last = self.db.execute("SELECT team, title, outcome FROM runs ORDER BY id DESC LIMIT 1").fetchone()
        today, runs = self.runs_today()
        spent = tokens(self.db.execute("SELECT model, sent, received FROM usage WHERE day=?", (today,)).fetchall())
        limits = self.db.execute("SELECT model, time, text FROM limits ORDER BY model")
        return (f"Up and running. {runs}/{self.daily_runs} runs today, {len(self.facts())} facts.\n"
                + (f"Last run: {last[0]}, {last[1] or 'no title'}, {last[2]}." if last else "No runs yet.")
                + f"\nAI use today: {spent or 'none recorded'}."
                + "".join(f"\n{model} limit ({when}): {text}" for model, when, text in limits))

    def run_team(self, key, topic):
        today, used = self.runs_today()
        facts, team = self.facts(), self.teams[key]
        if not facts:
            return self.telegram.text(WELCOME)
        if used >= self.daily_runs:
            return self.telegram.text(f"That was today's limit of {self.daily_runs} runs. Try again tomorrow (UTC).")
        history = [f"{name}: {title} (result: {outcome}; founder: {reply or 'no reply'})"
                   for name, title, outcome, reply in self.db.execute(
                       "SELECT team, title, outcome, reply FROM runs WHERE title!='' ORDER BY id DESC LIMIT 10")]
        drafts = self.db.execute("SELECT title, draft FROM runs WHERE outcome IN ('approved','fixed') "
                                 "ORDER BY id DESC LIMIT 3").fetchall()
        # The run is recorded first, so a crash still counts toward the daily limit.
        with self.db:
            row = self.db.execute("INSERT INTO runs(day, team, title, outcome) VALUES(?,?,'','interrupted')",
                                  (today, key)).lastrowid
        result, outcome, steps = {}, "failed", iter(office.STEPS)
        self.office(key, office.STEPS[0], row)

        def ask(prompt, schema):
            self.office(key, next(steps), row)
            return self.models.ask(prompt, schema)

        try:
            self.telegram.text(f"{team['name']} is on it. This can take a few minutes.")
            self.models.begin()
            try:
                result = crew.run(ask, team, self.language, facts, history, drafts, topic)
            except (ModelError, ValueError, KeyError) as error:
                log("run", error)
                self.spent(key)
                reason = str(error) if isinstance(error, ModelError) else "the answer was incomplete"
                return self.telegram.text(f"{team['name']} could not finish: {reason}.")
            self.spent(key)
            outcome = "delivery uncertain"
            self.telegram.text(crew.summary(team, result, self.models.used))
            if result["verdict"] in ("approved", "fixed"):
                self.telegram.text(result["draft"])
            outcome = result["verdict"]
        finally:
            with self.db:
                self.db.execute("UPDATE runs SET title=?, outcome=?, draft=? WHERE id=?",
                                (result.get("title", ""), outcome, result.get("draft", ""), row))
            self.office()

    def handle(self, message):
        sender, chat, text = message.get("from") or {}, message.get("chat") or {}, message.get("text")
        if (chat.get("type") != "private" or chat.get("id") != self.telegram.chat
                or sender.get("id") != self.telegram.chat or not isinstance(text, str) or len(text) > 2000):
            return
        head, _, rest = text.partition(":")
        words, rest = head.casefold().strip(" /.!?").split(), rest.strip()
        if len(words) == 2 and words[0] in self.teams and words[1] == "run":
            return self.run_team(words[0], rest)
        if len(words) == 2 and words[0] == "forget" and words[1].isdecimal():
            answer = self.forget(int(words[1]))
        elif words == ["fact"]:
            answer = self.add_fact(rest)
        elif words == ["facts"]:
            answer = "\n".join(f"{n}. {fact}" for n, fact in enumerate(self.facts(), 1)) or WELCOME
        elif words == ["status"]:
            answer = self.status()
        elif len(words) == 1 and words[0] in ("used", "edited", "rejected"):
            answer = self.feedback(words[0], rest)
        else:
            answer = self.help()
        self.telegram.text(answer)

    def step(self):
        """Handle one batch. The offset is saved first, so a crash never repeats a message or a run."""
        self.office()  # also the sign of life, about once a minute
        saved = self.db.execute("SELECT value FROM state WHERE name='offset'").fetchone()
        for update in self.telegram.updates(saved[0] if saved else 0):
            self.save_offset(update["update_id"] + 1)
            try:
                self.handle(update.get("message") or {})
            except TelegramError as error:
                log("send", error)

    def save_offset(self, offset):
        with self.db:
            self.db.execute("INSERT OR REPLACE INTO state VALUES('offset',?)", (offset,))

    def forever(self):
        pause = 5
        while True:
            try:
                self.step()
                pause = 5
            except Exception as error:
                log("waiting", error)
                time.sleep(pause)
                pause = min(pause * 2, 300)


def log(where, error):
    """Our own errors carry no secrets. Anything else is logged by type only."""
    detail = str(error) if isinstance(error, (TelegramError, ModelError)) else ""
    print(datetime.now().isoformat(timespec="seconds"), where, type(error).__name__, detail, file=sys.stderr, flush=True)
