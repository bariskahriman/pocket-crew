"""Commands: setup, run, install, uninstall, office."""
import contextlib
import getpass
import json
import os
import plistlib
import re
import secrets
import shutil
import socket
import subprocess
import sys
import time
from pathlib import Path

from . import crew, office
from .bot import Bot
from .models import ENGINES, Models
from .telegram import Telegram, TelegramError

ROOT = Path(__file__).resolve().parents[1]
HOME = Path(os.environ.get("POCKET_CREW_HOME", Path.home() / ".pocket-crew"))
CONFIG = HOME / "config.json"
LABEL = "dev.pocket-crew.bot"
OFFICE_LABEL = "dev.pocket-crew.office"
AGENTS = Path.home() / "Library/LaunchAgents"
TAILSCALE = "/Applications/Tailscale.app/Contents/MacOS/Tailscale"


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
                   "daily_chats": 30, "engines": engines}, file, indent=2)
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
               crew.load(ROOT / "teams.toml"), HOME / "crew.sqlite", config["language"], config["daily_runs"],
               HOME / "office.json", config.get("daily_chats", 30))


def launchctl(*args):
    return subprocess.run(["/bin/launchctl", *args], capture_output=True, text=True)


def remove_service(label):
    launchctl("bootout", f"gui/{os.getuid()}/{label}")
    (AGENTS / (label + ".plist")).unlink(missing_ok=True)


def add_service(label, log, *command):
    """Start a command at login and keep it running. macOS only."""
    if sys.platform != "darwin":
        sys.exit(f"The background service is macOS only. Elsewhere, keep this running: python3 -m pocket_crew {command[0]}")
    remove_service(label)
    AGENTS.mkdir(parents=True, exist_ok=True)
    plist = AGENTS / (label + ".plist")
    plist.write_bytes(plistlib.dumps({
        "Label": label, "ProgramArguments": [sys.executable, "-m", "pocket_crew", *command],
        "WorkingDirectory": str(ROOT), "EnvironmentVariables": {"POCKET_CREW_HOME": str(HOME)},
        "RunAtLoad": True, "KeepAlive": True, "ThrottleInterval": 30, "Umask": 0o077,
        "StandardOutPath": str(HOME / log), "StandardErrorPath": str(HOME / log)}))
    for _ in range(10):
        started = launchctl("bootstrap", f"gui/{os.getuid()}", str(plist))
        if started.returncode == 0:
            return
        time.sleep(1)
    sys.exit("Could not start the service. " + started.stderr.strip())


def uninstall():
    remove_service(LABEL)
    print("Stopped. Your facts and history are still in", HOME)


def install():
    """Keep the bot running in the background on macOS."""
    build()
    add_service(LABEL, "bot.log", "run")
    print("Running in the background. Send status to your bot.")


def tailscale(*args):
    return subprocess.run([TAILSCALE, *args], capture_output=True, text=True, check=True).stdout.strip()


def office_uninstall():
    if Path(TAILSCALE).exists():
        with contextlib.suppress(subprocess.CalledProcessError):  # it was not shared
            tailscale("serve", f"--tcp={office.PORT}", "off")
    remove_service(OFFICE_LABEL)


def office_install(phone=False):
    """Keep the office open in the background. `phone` also opens it to your own Tailscale devices."""
    if phone and not Path(TAILSCALE).exists():
        sys.exit("Install Tailscale and sign in first.")
    address = tailscale("ip", "-4") if phone else None
    office_uninstall()
    HOME.mkdir(mode=0o700, parents=True, exist_ok=True)
    add_service(OFFICE_LABEL, "office.log", "office", *([address] if phone else []))
    for _ in range(10):
        time.sleep(1)
        if "state = running" in launchctl("print", f"gui/{os.getuid()}/{OFFICE_LABEL}").stdout:
            with contextlib.suppress(OSError), socket.create_connection(("127.0.0.1", office.PORT), 1):
                break
    else:
        sys.exit(f"The office did not start. See {HOME / 'office.log'}")
    print(f"The office is open: http://127.0.0.1:{office.PORT}")
    if phone:
        # "serve" reaches only your private network. Tailscale's public option is a different command, "funnel".
        # The number, not the name: phones may insist on https for a name.
        tailscale("serve", "--bg", f"--tcp={office.PORT}", f"tcp://127.0.0.1:{office.PORT}")
        print(f"On your phone: http://{address}:{office.PORT}")


def office_run(phone=None):
    try:
        server = office.Server(HOME / "office.json", ROOT / "teams.toml", phone=phone)
    except OSError as error:
        sys.exit(f"Port {office.PORT} is not available ({error.strerror}). Is the office already open?")
    print(f"The office is open: http://127.0.0.1:{office.PORT}. Press Ctrl+C to close it.", flush=True)
    server.serve_forever()


def open_office(option=None):
    if option == "uninstall":
        office_uninstall()
        print("The office is closed.")
    elif option in ("install", "phone"):
        office_install(option == "phone")
    else:
        office_run(option)


def run():
    bot = build()
    print("Pocket Crew is running. Press Ctrl+C to stop.", flush=True)
    bot.forever()


def main():
    os.umask(0o077)
    commands = {"setup": setup, "run": run, "install": install, "uninstall": uninstall, "office": open_office}
    command, options = "".join(sys.argv[1:2]), sys.argv[2:]
    if command not in commands or len(options) > (command == "office"):
        sys.exit("Usage: python3 -m pocket_crew " + "|".join(commands) + "\n       python3 -m pocket_crew office install|phone|uninstall")
    try:
        commands[command](*options)
    except (TelegramError, ValueError) as error:
        sys.exit(f"Stopped: {error}")
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
