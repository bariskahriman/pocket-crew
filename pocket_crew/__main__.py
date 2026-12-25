"""Commands: setup, run, install, uninstall."""
import getpass
import json
import os
import plistlib
import re
import secrets
import shutil
import subprocess
import sys
import time
from pathlib import Path

from . import crew
from .bot import Bot
from .models import ENGINES, Models
from .telegram import Telegram, TelegramError

ROOT = Path(__file__).resolve().parents[1]
HOME = Path(os.environ.get("POCKET_CREW_HOME", Path.home() / ".pocket-crew"))
CONFIG = HOME / "config.json"
LABEL = "dev.pocket-crew.bot"
PLIST = Path.home() / "Library/LaunchAgents" / (LABEL + ".plist")


def pair(telegram, code, wait=300):
    """Return the chat that sends the one-time code, so nobody else can claim the bot."""
    offset, deadline = 0, time.monotonic() + wait
    while time.monotonic() < deadline:
        for update in telegram.updates(offset, 20):
            offset = update["update_id"] + 1
            message = update.get("message") or {}
            chat, sender = message.get("chat") or {}, message.get("from") or {}
            if (chat.get("type") == "private" and chat.get("id") == sender.get("id")
                    and (message.get("text") or "").strip() == code):
                return chat["id"], offset
    sys.exit("No code arrived within five minutes. Run setup again.")


def setup():
    crew.load(ROOT / "teams.toml")
    engines = [{"name": name, "path": path} for name in ENGINES if (path := shutil.which(name))]
    if not engines:
        sys.exit("Install and sign in to Codex CLI or Claude Code first. Neither was found.")
    print("Models found:", ", then ".join(e["name"].title() for e in engines))
    token = getpass.getpass("Bot token from @BotFather (hidden): ").strip()
    if not re.fullmatch(r"\d+:[\w-]{30,}", token):
        sys.exit("That does not look like a bot token.")
    telegram = Telegram(token)
    name = telegram.call("getMe", {})["username"]
    language = input("Language for the drafts [English]: ").strip() or "English"
    code = f"{secrets.randbelow(10 ** 6):06d}"
    print(f"\nSend this code to @{name} in Telegram: {code}\nWaiting...")
    telegram.chat, offset = pair(telegram, code)
    HOME.mkdir(mode=0o700, parents=True, exist_ok=True)
    HOME.chmod(0o700)
    CONFIG.unlink(missing_ok=True)
    with os.fdopen(os.open(CONFIG, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "w") as file:
        json.dump({"token": token, "chat": telegram.chat, "language": language, "daily_runs": 5,
                   "engines": engines}, file, indent=2)
    bot = build()
    bot.save_offset(offset)
    telegram.text("Connected. Only you can use this bot.\n\n" + bot.help())
    print("Done. Start it with: python3 -m pocket_crew run")


def build():
    if not CONFIG.exists():
        sys.exit("Not set up yet. Run: python3 -m pocket_crew setup")
    if CONFIG.stat().st_mode & 0o077:
        sys.exit(f"Other users can read {CONFIG}. Fix it with: chmod 600 {CONFIG}")
    config = json.loads(CONFIG.read_text())
    return Bot(Telegram(config["token"], config["chat"]), Models(config["engines"], HOME / "work"),
               crew.load(ROOT / "teams.toml"), HOME / "crew.sqlite", config["language"], config["daily_runs"])


def launchctl(*args):
    return subprocess.run(["/bin/launchctl", *args], capture_output=True, text=True)


def uninstall():
    launchctl("bootout", f"gui/{os.getuid()}/{LABEL}")
    PLIST.unlink(missing_ok=True)
    print("Stopped. Your facts and history are still in", HOME)


def install():
    """Keep the bot running in the background on macOS."""
    if sys.platform != "darwin":
        sys.exit("The background service is macOS only. Elsewhere, keep this running: python3 -m pocket_crew run")
    build()
    launchctl("bootout", f"gui/{os.getuid()}/{LABEL}")
    PLIST.parent.mkdir(parents=True, exist_ok=True)
    PLIST.write_bytes(plistlib.dumps({
        "Label": LABEL, "ProgramArguments": [sys.executable, "-m", "pocket_crew", "run"],
        "WorkingDirectory": str(ROOT), "EnvironmentVariables": {"POCKET_CREW_HOME": str(HOME)},
        "RunAtLoad": True, "KeepAlive": True, "ThrottleInterval": 30, "Umask": 0o077,
        "StandardOutPath": str(HOME / "bot.log"), "StandardErrorPath": str(HOME / "bot.log")}))
    for _ in range(10):
        started = launchctl("bootstrap", f"gui/{os.getuid()}", str(PLIST))
        if started.returncode == 0:
            return print("Running in the background. Send status to your bot.")
        time.sleep(1)
    sys.exit("Could not start the service. " + started.stderr.strip())


def run():
    bot = build()
    print("Pocket Crew is running. Press Ctrl+C to stop.", flush=True)
    bot.forever()


def main():
    os.umask(0o077)
    commands = {"setup": setup, "run": run, "install": install, "uninstall": uninstall}
    if len(sys.argv) != 2 or sys.argv[1] not in commands:
        sys.exit("Usage: python3 -m pocket_crew " + "|".join(commands))
    try:
        commands[sys.argv[1]]()
    except (TelegramError, ValueError) as error:
        sys.exit(f"Stopped: {error}")
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
