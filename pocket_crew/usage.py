"""What a run cost: tokens per model call, and how far it moved your subscription limits.

Everything here is best effort. A number that cannot be read stays unknown and never stops a run.
"""
import json
import os
import signal
import subprocess
import threading

WINDOWS = {"five_hour": "5-hour", "seven_day": "weekly", 300: "5-hour", 10080: "weekly"}


class Usage:
    """The calls and limits of one run."""

    def __init__(self):
        self.calls = []  # [model, tokens sent, tokens received] per call. None means unknown, not zero.
        self.limits = {}  # model -> [before, after] of {window: (percent, reset time)}. None means unreadable.

    def clear(self):
        self.calls.clear()
        self.limits.clear()

    def count(self, found, *sent):
        """Fill in the tokens of the running call. Anything unexpected leaves them unknown."""
        try:
            self.calls[-1][1:] = [sum(int(found[name]) for name in sent), int(found["output_tokens"])]
        except (KeyError, TypeError, ValueError):
            pass


def parse(output):
    """The JSON objects in a CLI's line-by-line output. Other lines are skipped."""
    events = []
    for line in output.splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if isinstance(event, dict):
            events.append(event)
    return events


def last(events, kind):
    return next((event for event in reversed(events) if event.get("type") == kind), {})


def codex_limits(path, work, env, timeout=20):
    """Ask Codex for the account's limit windows. No model call. None when it cannot be read."""
    try:
        process = subprocess.Popen([path, "app-server"], stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                   stderr=subprocess.DEVNULL, text=True, env=env, cwd=work, start_new_session=True)
    except OSError:
        return None

    def stop():
        try:
            os.killpg(process.pid, signal.SIGKILL)
        except (ProcessLookupError, PermissionError):  # macOS says "not permitted" for one that already ended
            pass

    def send(**message):
        process.stdin.write(json.dumps(message) + "\n")
        process.stdin.flush()

    timer = threading.Timer(timeout, stop)
    timer.start()
    try:
        send(id=1, method="initialize", params={"clientInfo": {"name": "pocket-crew", "version": "1"}})
        for line in process.stdout:
            reply = json.loads(line)
            if reply.get("id") == 1:
                send(method="initialized")
                send(id=2, method="account/rateLimits/read")
            elif reply.get("id") == 2:
                found = reply["result"]["rateLimits"]
                return {WINDOWS[w["windowDurationMins"]]: (round(w["usedPercent"]), int(w.get("resetsAt") or 0))
                        for w in (found.get("primary"), found.get("secondary"))
                        if w and w["windowDurationMins"] in WINDOWS} or None
    except (OSError, ValueError, KeyError, TypeError, AttributeError):
        pass
    finally:
        timer.cancel()
        stop()
        process.communicate()
    return None


def claude_limits(events):
    """The limit windows Claude reports along with an answer. None when the answer has none."""
    found = {}
    for event in events:
        try:
            if event.get("type") == "rate_limit_event":
                for name, window in event["rate_limit_info"]["unifiedWindows"].items():
                    if name in WINDOWS:
                        found[WINDOWS[name]] = (round(window["utilization"] * 100), int(window.get("resetsAt") or 0))
        except (KeyError, TypeError, ValueError, AttributeError):
            pass
    return found or None


def tokens(rows):
    """Calls and tokens per model, in short. A call without a count is named, never treated as zero."""
    parts = []
    for model in sorted({row[0] for row in rows}):
        mine = [row for row in rows if row[0] == model]
        known = [sent + received for _, sent, received in mine if sent is not None]
        total = sum(known)
        text = f"{model} {len(mine)} call{'s' if len(mine) > 1 else ''}"
        if known:
            text += f", {round(total / 1000)}k tokens" if total >= 1000 else f", {total} tokens"
        if len(known) < len(mine):
            text += f" ({len(mine) - len(known)} not measured)"
        parts.append(text)
    return "; ".join(parts)


def level(before, after):
    """How full each limit window is, with the rise during the last run when it is known and visible."""
    parts = []
    for window, (now, reset) in after.items():
        was, old_reset = (before or {}).get(window, (None, None))
        # An unused window has no fixed reset time, so 0% before the run is not a renewal.
        renewed = was and reset and old_reset and abs(reset - old_reset) > 300
        rise = f" (+{now - was})" if was is not None and now > was and not renewed else ""
        parts.append(f"{window} {now}%{rise}")
    return ", ".join(parts)
