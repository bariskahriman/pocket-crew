# Pocket Crew

**A tiny AI team that lives in your Telegram.** Send `growth run`. A lead picks one idea, a specialist drafts it, the lead reviews it, and you get something you can use.

<p align="center"><img src="docs/demo.svg" width="620" alt="Example chat: the founder sends growth run, and the Growth team replies with a reviewed proposal and a draft"></p>

- **You set the pace.** No schedules and no loops. A team works only when you ask, then stops.
- **No API key to buy.** It uses the Codex CLI or Claude Code you are already signed in to. When one is out of quota, the other takes over.
- **Drafts, never actions.** It cannot post, spend or change anything. You decide what happens next.
- **It learns what you like.** Reply `rejected: too long` and the next run knows.
- **Small enough to read.** About 600 lines of Python, no dependencies.

## How a run works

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
| `status` | Today's runs and the last result |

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

Restart the bot and send `support run`. Language, daily run limit (5) and model order live in `~/.pocket-crew/config.json`. To pick a model, add `"model"` to an entry in `engines`.

## Privacy and safety

- The bot answers one private chat, paired with a one-time code.
- Your facts, history and bot token stay in `~/.pocket-crew`, readable only by your user.
- Each run sends your facts, recent titles, replies and drafts to the model you use. Messages also pass through Telegram. **Do not store secrets or customer data as facts.**
- Models are called with tools, web access and saved sessions turned off. This relies on the settings of each CLI, so it is a strong limit but not a guarantee. For more isolation, run the bot under a separate user account.
- Messages are never re-sent automatically, so a lost connection cannot cause duplicates.

## Good to know

- Runs count toward your own Codex or Claude plan. Check that your plan's terms fit how you use it.
- The bot works only while your computer is on and awake.
- The models can still be wrong. Read a draft before you publish it.
- This is an early version, built with Codex CLI 0.172 and Claude Code 2.1. If a CLI update changes an option, the run stops with an error instead of dropping a restriction.

## Contributing

Issues and pull requests are welcome. The tests run offline and need no accounts:

```bash
python3 tests/test_pocket_crew.py
```

[MIT license](LICENSE). Not affiliated with Telegram, OpenAI or Anthropic.
