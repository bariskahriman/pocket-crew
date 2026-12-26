"""One restricted model call through a CLI you are already signed in to.

The model gets text in and returns JSON. Tools, web access, project files and saved sessions are off.
When one engine is out of quota, the next one answers.
"""
import json
import os
import signal
import subprocess
import time
from pathlib import Path

from .usage import Usage, claude_limits, codex_limits, last, parse

TIMEOUT = 300
REST = 900  # Seconds to skip an engine after it runs out of quota.


class ModelError(Exception):
    """Carries a message that is safe to show in the chat."""


class QuotaError(ModelError):
    """The engine is out of quota or too busy, so the next one may answer."""


def environment(path):
    """What a CLI process gets to see. API keys are not passed on."""
    env = {key: os.environ[key] for key in ("HOME", "USER", "CODEX_HOME", "CLAUDE_CONFIG_DIR") if key in os.environ}
    return env | {"LANG": "C.UTF-8", "NO_COLOR": "1", "DISABLE_AUTOUPDATER": "1",
                  "PATH": os.pathsep.join([str(Path(path).parent), "/opt/homebrew/bin", "/usr/local/bin",
                                           "/usr/bin", "/bin"])}


def execute(args, prompt, work):
    """Run one CLI process. A timeout kills its whole process group."""
    process = subprocess.Popen(args, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                               text=True, env=environment(args[0]), cwd=work, start_new_session=True)
    try:
        output, _ = process.communicate(prompt, timeout=TIMEOUT)
    except BaseException as error:
        os.killpg(process.pid, signal.SIGKILL)
        process.wait()
        if isinstance(error, subprocess.TimeoutExpired):
            raise ModelError("the model took too long") from None
        raise
    return process.returncode, output


def explain(name, text):
    """Turn a provider error into a short reason. The provider text itself is never forwarded."""
    text = text.casefold()
    if any(hint in text for hint in ("usage limit", "usage_limit", "hit your limit", "limit reached")):
        return QuotaError(f"{name} is out of quota")
    if any(hint in text for hint in ("rate limit", "429", "overloaded")):
        return QuotaError(f"{name} is busy")
    if any(hint in text for hint in ("401", "unauthorized", "log in", "login", "logged in", "authenticat")):
        return ModelError(f"{name} needs you to sign in again")
    return ModelError(f"{name} failed")


def codex_command(path, work, model=None):
    profile = ('{description="Pocket Crew",workspace_roots={%s=true},filesystem={":root"="deny",'
               '":minimal"="read",":workspace_roots"="read"},network={enabled=false}}' % json.dumps(str(work)))
    settings = ['model_reasoning_effort="medium"', 'approval_policy="never"', 'web_search="disabled"',
                'default_permissions="crew"', "permissions.crew=" + profile, "agents.enabled=false",
                *(f"features.{name}=false" for name in ("shell_tool", "multi_agent", "multi_agent_v2", "apps",
                                                       "plugins", "hooks", "browser_use", "computer_use"))]
    args = [path, "exec", "--json", "--ephemeral", "--ignore-user-config", "--ignore-rules", "--strict-config",
            "--skip-git-repo-check", "--color", "never", "-C", str(work)]
    for setting in settings:
        args += ["-c", setting]
    return args + (["-m", model] if model else []) + [
        "--output-schema", str(work / "schema.json"), "-o", str(work / "output.json"), "-"]


def codex(path, work, prompt, schema, usage, model=None):
    (work / "schema.json").write_text(json.dumps(schema))
    output = work / "output.json"
    output.unlink(missing_ok=True)
    code, events = execute(codex_command(path, work, model), prompt, work)
    usage.count(last(parse(events), "turn.completed").get("usage"), "input_tokens")  # already includes cached tokens
    if code:
        raise explain("Codex", " ".join(line for line in events.splitlines() if "error" in line or "failed" in line))
    for line in events.splitlines():
        item = json.loads(line).get("item") or {}
        if item.get("type") not in (None, "agent_message", "reasoning", "error"):
            raise ModelError("Codex tried to use a tool, so its answer was dropped")
    return json.loads(output.read_text())


def claude_command(path, schema, model=None):
    return [path, "-p", "--output-format", "stream-json", "--verbose", "--model", model or "sonnet",
            "--effort", "medium",
            "--safe-mode", "--restricted", "--tools", "", "--strict-mcp-config", "--disable-slash-commands",
            "--no-chrome", "--no-session-persistence", "--permission-mode", "dontAsk",
            "--system-prompt", "Do the task you are given and fill in only the requested fields.",
            "--json-schema", json.dumps(schema)]


def claude(path, work, prompt, schema, usage, model=None):
    code, raw = execute(claude_command(path, schema, model), prompt, work)
    events = parse(raw)
    reply, now = last(events, "result"), claude_limits(events)
    usage.limits.setdefault("Claude", [now, now])[1] = now
    usage.count(reply.get("usage"), "input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens")
    answer = reply.get("structured_output")
    if code or reply.get("is_error") or not isinstance(answer, dict):
        raise explain("Claude", str(reply.get("result", "")))
    return answer


ENGINES = {"codex": codex, "claude": claude}


class Models:
    """Try engines in order. Only a quota problem moves on to the next one; other errors are shown."""

    def __init__(self, engines, work):
        self.engines, self.work = engines, work
        self.resting, self.used, self.usage = {}, set(), Usage()

    def codex_limits(self):
        """None when Codex is not set up, is resting or cannot say."""
        path = next((engine["path"] for engine in self.engines if engine["name"] == "codex"), None)
        if not path or time.monotonic() < self.resting.get("codex", 0):
            return None
        self.work.mkdir(mode=0o700, parents=True, exist_ok=True)
        return codex_limits(path, self.work, environment(path))

    def begin(self, read=True):
        """Start counting for one run or chat. A chat skips the slower reading of the Codex limits."""
        self.used.clear()
        self.usage.clear()
        if read:
            self.usage.limits["Codex"] = [self.codex_limits(), None]

    def finish(self):
        """Read Codex again if it worked. Claude reports its own limits with every answer."""
        if "Codex" in self.usage.limits:
            if any(call[0] == "Codex" for call in self.usage.calls):
                self.usage.limits["Codex"][1] = self.codex_limits()
            else:
                del self.usage.limits["Codex"]
        return self.usage

    def ask(self, prompt, schema):
        self.work.mkdir(mode=0o700, parents=True, exist_ok=True)
        reasons = []
        for engine in self.engines:
            name = engine["name"]
            if time.monotonic() < self.resting.get(name, 0):
                reasons.append(f"{name.title()} is out of quota")
                continue
            self.usage.calls.append([name.title(), None, None])
            try:
                answer = ENGINES[name](engine["path"], self.work, prompt, schema, self.usage, engine.get("model"))
            except QuotaError as error:
                if not self.usage.calls[-1][1]:
                    self.usage.calls.pop()  # refused before any work
                self.resting[name] = time.monotonic() + REST
                reasons.append(str(error))
            except (OSError, ValueError):
                raise ModelError(f"{name.title()} gave no usable answer") from None
            else:
                self.used.add(name.title())
                return answer
        raise ModelError("; ".join(reasons) or "no model is set up")
