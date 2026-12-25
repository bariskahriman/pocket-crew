<h1 align="center">Pocket Crew</h1>

<p align="center"><strong>A tiny AI team that lives in your Telegram.</strong><br>
Text it <code>growth run</code>. Watch your crew get to work. Get a reviewed draft back.</p>

<p align="center"><img src="docs/office.gif" width="840" alt="The Pocket Crew office in pixel art. The Growth Lead chooses an idea and walks to the Marketing Writer, who writes the draft and brings it back for review. Then the lead waits for your reply."><br>
<sub>A sample run, shortened. A real one takes a few minutes.</sub></p>

<p align="center"><a href="#quick-start"><strong>Quick start</strong></a> · <a href="#how-a-run-works">How it works</a> · <a href="#watch-them-work">The office</a> · <a href="#make-it-yours">Make it yours</a></p>

Every team has two members. The lead picks one idea, the specialist drafts it, and the lead reviews it before it reaches you.

- **You can watch it work.** An optional pixel-art office shows who is choosing, drafting or reviewing.
- **You set the pace.** No schedules and no loops. A team works only when you ask, then stops.
- **No API key to buy.** It uses the Codex CLI or Claude Code you are already signed in to. When one is out of quota, the other takes over.
- **Drafts, never actions.** It cannot post, spend or change anything. You decide what happens next.
- **It learns what you like.** Reply `rejected: too long` and the next run knows.
- **You see what it costs.** Send `status` for today's tokens and how full your plan's limits are.
- **Small enough to read.** About 1,000 lines of Python, no dependencies.

## How a run works

<p align="center"><img src="docs/demo.svg" width="620" alt="Example chat: the founder sends growth run, and the Growth team replies with a reviewed proposal and a draft"></p>

```mermaid
flowchart LR
    You -->|growth run| Lead[Lead picks one idea]
    Lead -->|nothing worth doing| You
    Lead --> Specialist[Specialist writes the draft]
    Specialist --> Review[Lead reviews and fixes it]
    Review --> You
```

That is three model calls at most, and only one when nothing is worth doing. Prices, percentages and links that you never mentioned are flagged before you use the draft.

## Quick start

You need Python 3.11 or newer, macOS or Linux, and at least one of these, installed and signed in:

- [Codex CLI](https://github.com/openai/codex)
- [Claude Code](https://code.claude.com/docs)

Then:

1. In Telegram, message [@BotFather](https://t.me/BotFather), send `/newbot` and copy the token.
2. Get the code and connect your chat:

   ```bash
   git clone https://github.com/bariskahriman/pocket-crew.git
   cd pocket-crew
   python3 -m pocket_crew setup
   ```

   Setup shows a one-time code. Send it to your bot, and from then on the bot answers only you.

3. Start it:

   ```bash
   python3 -m pocket_crew run
   ```

   On macOS, `python3 -m pocket_crew install` keeps it running in the background instead, and `uninstall` stops it.

## Talk to your crew

| Send | What happens |
|---|---|
| `fact: Most users are students` | The crew remembers it. Start here. |
| `facts`, `forget 2` | See or remove what it knows |
| `growth run` | One run by the Growth team |
| `growth run: back to school` | The same, on a topic you choose |
| `used`, `edited`, `rejected: too long` | Your verdict on the last draft |
| `status` | Today's runs, the last result and [AI use](#what-a-run-costs) |

## What a run costs

The crew uses the plan you already pay for, so `status` shows how much of it went where:

```text
Up and running. 2/5 runs today, 6 facts.
Last run: growth, Back to school clip, fixed.
AI use today: Claude 3 calls, 14k tokens; Codex 3 calls, 21k tokens.
Claude limit (2026-01-15 14:20): 5-hour 12%, weekly 33% (+1)
Codex limit (2026-01-15 09:05): 5-hour 8% (+3), weekly 21%
```

*Sample numbers.* Tokens count what was sent and received, cached input included, and the day is in UTC. Each limit line shows how full that limit was after the last run on that model, with the rise during the run in brackets.

- Limits move in whole percents, so a small run may show no rise. Anything else you do on the same plan at that moment is included.
- Codex is asked for its limits before and after a run, without a model call. Claude reports them with its answers, so its rise is measured from the first answer to the last.
- What cannot be read is shown as `not measured` or `could not be read`, never as zero. It does not stop the run.

## Watch them work

<p align="center"><img src="docs/office.png" width="900" alt="The Pocket Crew office in pixel art: four rooms for Management, Growth, Creative and Product. The Marketing Writer in the Growth room is writing a draft."></p>

The virtual office is a read-only page with one room per team, its lead and its specialist. Commands stay in Telegram. Keep the bot running, then in a second terminal:

```bash
python3 -m pocket_crew office
```

Open http://127.0.0.1:8766. To try the office before you set up the bot, open http://127.0.0.1:8766/?demo, which shows the sample data in the picture above. The bot reports each step, and at least about once a minute while idle. After 12 minutes without news the office says the status is unknown.

On macOS, `office install` keeps it open in the background, `office phone` also opens it to your own [Tailscale](https://tailscale.com) devices, and `office uninstall` removes both.

The office is drawn by [Pixel Agents](https://github.com/pixel-agents-hq/pixel-agents) (MIT); see [office/](office/README.md) for details and credits.

## Make it yours

The crew is defined in [teams.toml](teams.toml). It ships with Management, Growth, Creative and Product. Change them or add your own; the table name becomes the command:

```toml
[support]
name = "Support"
lead = "Support Lead"
specialist = "Support Writer"
mission = "Help customers solve common problems on their own."
choose = "Pick the one question customers struggle with most."
produce = "Write a short help article that answers it."
done = "A new customer can follow it without asking anything else."
never = "Promises about refunds or future features."
```

Restart the bot and send `support run`. Reload the office page to see the new room. Add `private = true` to keep a team's titles, drafts and remarks out of the office, as Management does. Language, daily run limit (5) and model order live in `~/.pocket-crew/config.json`. To pick a model, add `"model"` to an entry in `engines`.

## Privacy and safety

- The bot answers one private chat, paired with a one-time code.
- Your facts, history, usage records and bot token stay in `~/.pocket-crew`, readable only by your user.
- Each run sends your facts, recent titles, replies and drafts to the model you use. Messages also pass through Telegram. **Do not store secrets or customer data as facts.**
- The office listens on your computer only and makes no outside connections. Anyone using that computer, or your Tailscale network after `office phone`, can open it and read recent drafts.
- Models are called with tools, web access and saved sessions turned off. This relies on the settings of each CLI, so it is a strong limit but not a guarantee. For more isolation, run the bot under a separate user account.
- Messages are never re-sent automatically, so a lost connection cannot cause duplicates.

## Good to know

- Runs count toward your own Codex or Claude plan; `status` shows [how much](#what-a-run-costs). Check that your plan's terms fit how you use it.
- The bot works only while your computer is on and awake.
- The models can still be wrong. Read a draft before you publish it.
- This is an early version, built with Codex CLI 0.172 and Claude Code 2.1. If a CLI update changes an option, the run stops with an error instead of dropping a restriction.

## Contributing

Issues and pull requests are welcome. The tests run offline and need no accounts:

```bash
python3 tests/test_pocket_crew.py
python3 tests/test_office.py
```

[MIT license](LICENSE). Not affiliated with Telegram, OpenAI or Anthropic.
