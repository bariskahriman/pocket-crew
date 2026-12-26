"""The chat loop. It answers one private Telegram chat and starts work only when asked."""
import re
import sqlite3
import sys
import time
from datetime import datetime, timezone

from . import crew, leads, office
from .models import ModelError
from .telegram import TelegramError
from .usage import level, tokens

FACT_LIMIT = 50
LENGTH = 2000  # Longest message that is worked on.
MEMORY = 8  # Earlier lines of a conversation that a lead sees.
PAUSE = 1800  # Seconds a lead stays on the line without being called by name.
VERDICTS = ("used", "edited", "rejected")
SECRET = re.compile(r"-----BEGIN|\b(?:sk|rk|pk)[_-]\w{8,}|[A-Za-z0-9_-]{32,}")
WELCOME = """Your crew knows nothing about your product yet. Tell it a few things first, one message each:

fact: who uses it, or who you want to use it
fact: what people like most
fact: what is free, what is paid and the price
fact: where you can post, and how often
fact: what you already tried and how it went"""


class Bot:
    def __init__(self, telegram, models, teams, path, language="English", daily_runs=5, status_file=None, daily_chats=30):
        self.telegram, self.models, self.teams = telegram, models, teams
        self.language, self.daily_runs = language, daily_runs
        self.leads, self.daily_chats = leads.people(teams), daily_chats
        self.status_file, self.office_failed = status_file, False
        self.db = sqlite3.connect(path)
        self.db.executescript(
            "CREATE TABLE IF NOT EXISTS state(name TEXT PRIMARY KEY, value INTEGER);"
            "CREATE TABLE IF NOT EXISTS facts(id INTEGER PRIMARY KEY, text TEXT);"
            "CREATE TABLE IF NOT EXISTS runs(id INTEGER PRIMARY KEY, day TEXT, team TEXT, title TEXT,"
            " outcome TEXT, draft TEXT, reply TEXT);"
            "CREATE TABLE IF NOT EXISTS usage(day TEXT, team TEXT, model TEXT, sent INTEGER, received INTEGER);"
            "CREATE TABLE IF NOT EXISTS limits(model TEXT PRIMARY KEY, time TEXT, text TEXT);"
            "CREATE TABLE IF NOT EXISTS chat(id INTEGER PRIMARY KEY, time INTEGER, day TEXT, owner TEXT,"
            " speaker TEXT, text TEXT);")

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
        people = [team["person"] for team in self.leads.values()]
        intro = ["Write to a lead by name:",
                 *(f"• {team['person']}: {leads.topics(team)}" for team in self.leads.values()),
                 f"Example: {people[-1]}, what should we do next?",
                 f"Without a name, the lead you last wrote to answers, otherwise {people[0]}.", ""] if people else []
        return "\n".join([*intro, "Start a team:", *(f"• {key} run" for key in self.teams),
                          f"• {next(iter(self.teams))} run: a topic you choose", "", "Teach the crew:",
                          "• fact: something it should know", "• facts", "• forget 2", "",
                          "After a draft:", "• used, edited or rejected", "• rejected: too long",
                          f"• {people[0] if people else next(iter(self.teams))}, used: for that team's last draft",
                          "", "• status"])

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

    def feedback(self, word, note, team=None):
        row = self.db.execute("SELECT id, title FROM runs WHERE outcome IN ('approved','fixed') "
                              "AND (? IS NULL OR team=?) ORDER BY id DESC LIMIT 1", (team, team)).fetchone()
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
        return (f"Up and running. {runs}/{self.daily_runs} runs today, "
                + (f"{self.chats_today()}/{self.daily_chats} chat messages, " if self.leads else "")
                + f"{len(self.facts())} facts.\n"
                + (f"Last run: {last[0]}, {last[1] or 'no title'}, {last[2]}." if last else "No runs yet.")
                + f"\nAI use today: {spent or 'none recorded'}."
                + "".join(f"\n{model} limit ({when}): {text}" for model, when, text in limits))

    def history(self):
        return [f"{name}: {title} (result: {outcome}; founder: {reply or 'no reply'})"
                for name, title, outcome, reply in self.db.execute(
                    "SELECT team, title, outcome, reply FROM runs WHERE title!='' ORDER BY id DESC LIMIT 10")]

    def speak(self, owner, speaker, text, warning=""):
        """Keep one line of a conversation and send it, unless the founder wrote it."""
        now = datetime.now(timezone.utc)
        with self.db:
            self.db.execute("INSERT INTO chat(time, day, owner, speaker, text) VALUES(?,?,?,?,?)",
                            (int(now.timestamp()), now.date().isoformat(), owner, speaker, text))
        if speaker != "founder":
            self.telegram.text(f"{self.leads[speaker]['person']}: {text[:3400]}{warning}")

    def chats_today(self):
        return self.db.execute("SELECT count(*) FROM chat WHERE speaker='founder' AND day=?",
                               (self.runs_today()[0],)).fetchone()[0]

    def listener(self):
        """Who answers a message without a name: the lead of a fresh conversation, otherwise the first one."""
        row = self.db.execute("SELECT owner, time FROM chat ORDER BY id DESC LIMIT 1").fetchone()
        return row[0] if row and row[0] in self.leads and time.time() - row[1] < PAUSE else next(iter(self.leads))

    def talk(self, key, text):
        """The founder writes to a lead, who answers, consults colleagues or puts one team to work."""
        if SECRET.search(text):
            return self.telegram.text("That looks like a key or password, so I did not pass it on. If it is one, "
                                      "delete it here and replace it.")
        if self.chats_today() >= self.daily_chats:
            return self.telegram.text(f"That was today's limit of {self.daily_chats} chat messages. "
                                      "Commands still work; write help to see them.")
        self.speak(key, "founder", text)
        start = None
        try:
            self.models.begin(read=False)
            start = self.converse(key, text)
        except TelegramError:
            raise
        except Exception as error:
            log("chat", error)
            reason = f" ({error})" if isinstance(error, ModelError) else ""
            self.telegram.text(f"{self.leads[key]['person']} cannot answer right now{reason}. Write again in a moment.")
        finally:
            self.spent("chat")
            self.office()
        if start:
            self.run_team(*start)

    def converse(self, key, text):
        """At most two answers from the lead, with colleagues in between. Returns the run to start, if any."""
        def ask(prompt, schema, who=key):
            self.office(who, *(("answering",) if who == key else ("consulting", 0, key)))
            self.telegram.typing()
            return self.models.ask(prompt, schema)

        facts, used = self.facts(), self.runs_today()[1]
        blocked = ("the crew knows no facts yet. Ask the founder to send one, for example: fact: who uses the product."
                   if not facts else "today's runs are used up. The next ones are possible tomorrow (UTC)."
                   if used >= self.daily_runs else "")
        draft = self.db.execute("SELECT title, draft FROM runs WHERE team=? AND outcome IN ('approved','fixed') "
                                "ORDER BY id DESC LIMIT 1", (key,)).fetchall()
        today = f"Today is {datetime.now().date().isoformat()}.\n"
        context = today + crew.information(facts, self.history(), draft, "")
        for consult in (True, False):
            lines = self.db.execute("SELECT speaker, text FROM chat WHERE owner=? ORDER BY id DESC LIMIT ?",
                                    (key, MEMORY)).fetchall()
            talk = [f"{self.leads[who]['person'] if who in self.leads else 'Founder'}: {said}"
                    for who, said in lines[::-1] if who in self.leads or who == "founder"]
            reply = leads.answer(ask, key, self.teams, self.language, context, talk, consult, blocked)
            doubt = crew.unsupported(reply["answer"], "\n".join([context, *talk]))
            self.speak(key, key, reply["answer"],
                       "\n\n⚠️ I found no source for: " + ", ".join(doubt[:5]) if doubt else "")
            if reply["step"] != "consult":
                break
            for mate in reply["ask"]:
                said = leads.opinion(lambda *args: ask(*args, who=mate), mate, key, self.teams, self.language,
                                     reply["question"].strip() or text,
                                     today + crew.information(facts, self.history(), [], ""))
                self.speak(key, mate, said)
        if reply["step"] != "start":
            return None
        target, brief = reply.get("team", key), reply["brief"].strip()
        if target == key and reply["title"].strip() and brief:
            return key, text, {"worth_doing": True, "title": reply["title"], "reason": reply["reason"], "brief": brief}
        return target, text, None, brief

    def run_team(self, key, topic, choice=None, brief=""):
        """One run, started only by the founder's message.

        A run that starts in a conversation brings the lead's own choice, or the coordinator's brief for another team.
        """
        today, used = self.runs_today()
        facts, team = self.facts(), self.teams[key]
        if not facts:
            return self.telegram.text(WELCOME)
        if used >= self.daily_runs:
            return self.telegram.text(f"That was today's limit of {self.daily_runs} runs. Try again tomorrow (UTC).")
        drafts = self.db.execute("SELECT title, draft FROM runs WHERE outcome IN ('approved','fixed') "
                                 "ORDER BY id DESC LIMIT 3").fetchall()
        # The run is recorded first, so a crash still counts toward the daily limit.
        with self.db:
            row = self.db.execute("INSERT INTO runs(day, team, title, outcome) VALUES(?,?,'','interrupted')",
                                  (today, key)).lastrowid
        name, steps = crew.called(team), office.STEPS[1:] if choice else office.STEPS
        self.office(key, steps[0], row)
        result, outcome, steps = {}, "failed", iter(steps)

        def ask(prompt, schema):
            self.office(key, next(steps), row)
            return self.models.ask(prompt, schema)

        try:
            if not choice:  # otherwise the lead has just said so
                self.telegram.text(f"{name} is on it. This can take a few minutes.")
            self.models.begin()
            try:
                result = crew.run(ask, team, self.language, facts, self.history(), drafts, topic, choice, brief)
            except (ModelError, ValueError, KeyError) as error:
                log("run", error)
                self.spent(key)
                reason = str(error) if isinstance(error, ModelError) else "the answer was incomplete"
                return self.telegram.text(f"{name} could not finish: {reason}.")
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
                or sender.get("id") != self.telegram.chat or not isinstance(text, str)):
            return
        if len(text) > LENGTH:
            return self.telegram.text(f"That message is too long. I can read at most {LENGTH} characters.")
        head, _, rest = text.partition(":")
        words, rest = head.casefold().replace(",", " ").strip(" /.!?").split(), rest.strip()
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
        elif len(words) == 1 and words[0] in VERDICTS:
            answer = self.feedback(words[0], rest)
        elif len(words) == 2 and words[0] in self.teams and words[1] in VERDICTS:
            answer = self.feedback(words[1], rest, words[0])
        elif not self.leads or words in ([], ["help"], ["start"]):
            answer = self.help()
        else:
            key, said = leads.addressed(text, self.teams)
            word, _, note = said.partition(":")
            if not key or word.casefold().strip(" .!") not in VERDICTS:
                return self.talk(key or self.listener(), text)
            answer = self.feedback(word.casefold().strip(" .!"), note.strip(), key)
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
