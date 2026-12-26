<h1 align="center">Pocket Crew</h1>

<p align="center"><strong>A tiny AI team that lives in your Telegram.</strong><br>
Write to Leo from Growth like you would to a colleague. Watch the crew get to work. Get a reviewed draft back.</p>

<p align="center"><img src="docs/office.gif" width="840" alt="The Pocket Crew office in pixel art. Leo, the Growth lead, answers a message and asks Nora from Management for advice. Then Leo walks to the Marketing Writer, who writes the draft and brings it back for review, and waits for your reply."><br>
<sub>A sample run, shortened. A real one takes a few minutes.</sub></p>

<p align="center"><a href="#quick-start"><strong>Quick start</strong></a> · <a href="#talk-to-the-leads">The leads</a> · <a href="#how-a-run-works">How it works</a> · <a href="#watch-them-work">The office</a> · <a href="#make-it-yours">Make it yours</a></p>

Every team has two members. The lead picks one idea, the specialist drafts it, and the lead reviews it before it reaches you.

- **You talk to people, not to commands.** Each lead has a name, a manner and a field. They answer, ask each other for advice and start work when you ask for it.
- **You can watch it work.** An optional pixel-art office shows who is writing to you, asking a colleague, drafting or reviewing.
- **You set the pace.** No schedules and no loops. The crew works only when you write, then stops.
- **No API key to buy.** It uses the Codex CLI or Claude Code you are already signed in to. When one is out of quota, the other takes over.
- **Drafts, never actions.** It cannot post, spend or change anything. You decide what happens next.
- **It learns what you like.** Reply `rejected: too long` and the next run knows.
- **You see what it costs.** Send `status` for today's tokens and how full your plan's limits are.
- **Small enough to read.** About 1,300 lines of Python, no dependencies.

## Talk to the leads

```text
You:   Leo, what should we post this week?
Leo:   The photo diary gets the most love, so I would show one plant over thirty days.
       Nora, does that fit this month's priorities?
Nora:  Yes. New users come first, and it costs nothing to try.
Leo:   Then that is my pick. Shall I have the clip written?
You:   yes, go ahead
Leo:   On it. The Marketing Writer will draft it and I will review it.
```

*An example with a made-up plant app.* The crew ships with four leads:

| Lead | Team | Ask about |
|---|---|---|
| Nora | Management | The state of the business and priorities |
| Leo | Growth | New users, social media and content |
| Iris | Creative | Visual style and new concepts |
| Theo | Product | How the product works and what is feasible |

- **Start with a name** to choose who answers. Without one, the lead you last wrote to answers. After 30 minutes of silence it is Nora.
- **Leads can ask each other**, once per message: Nora asks one colleague, the others up to two. A colleague who is asked cannot call anyone else, so there are no endless discussions.
- **Work starts only when you clearly ask for it** or agree to a proposal. Leads start their own team; Nora can start any team.
- **They know what the crew knows:** your facts, recent work, your replies and the last few messages. Numbers without a source are flagged. They cannot post, set reminders or save facts for you.

A message takes one model call, or up to four when colleagues are asked. The limit is 30 messages a day.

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

That is three model calls at most, and only one when nothing is worth doing. When a run starts in a conversation, the lead has often picked the idea already, which saves a call. Prices, percentages and links that you never mentioned are flagged before you use the draft.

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

## Commands

Commands skip the conversation and always do the same thing.

| Send | What happens |
|---|---|
| `fact: Most users are students` | The crew remembers it. Start here. |
| `facts`, `forget 2` | See or remove what it knows |
| `growth run` | One run by the Growth team |
| `growth run: back to school` | The same, on a topic you choose |
| `used`, `edited`, `rejected: too long` | Your verdict on the last draft |
| `Leo, used` or `growth used` | The same, for that team's last draft |
| `help` | The leads and the commands |
| `status` | Today's runs, the last result and [AI use](#what-a-run-costs) |

## What a run costs

The crew uses the plan you already pay for, so `status` shows how much of it went where:

```text
Up and running. 2/5 runs today, 4/30 chat messages, 6 facts.
Last run: growth, Back to school clip, fixed.
AI use today: Claude 5 calls, 19k tokens; Codex 6 calls, 34k tokens.
Claude limit (2026-01-15 14:20): 5-hour 12%, weekly 33% (+1)
Codex limit (2026-01-15 09:05): 5-hour 8% (+3), weekly 21%
```

*Sample numbers.* Tokens count what was sent and received, cached input included, and the day is in UTC. Each limit line shows how full that limit was when it was last read, with the rise during that run in brackets.

- Limits move in whole percents, so a small run may show no rise. Anything else you do on the same plan at that moment is included.
- Codex is asked for its limits before and after a run, without a model call. Chat messages skip this so that answers come faster. Claude reports them with its answers, so its rise is measured from the first answer to the last.
- What cannot be read is shown as `not measured` or `could not be read`, never as zero. It does not stop the run.

## Watch them work

<p align="center"><img src="docs/office.png" width="900" alt="The Pocket Crew office in pixel art: four rooms for Management, Growth, Creative and Product. The Marketing Writer in the Growth room is writing a draft."></p>

The virtual office is a read-only page with one room per team, its lead and its specialist. It shows who is writing or asking whom, but never what is said. Conversations and commands stay in Telegram. Keep the bot running, then in a second terminal:

```bash
python3 -m pocket_crew office
```

Open http://127.0.0.1:8766. To try the office before you set up the bot, open http://127.0.0.1:8766/?demo, which shows the sample data in the picture above. The bot reports each step, and at least about once a minute while idle. After 12 minutes without news the office says the status is unknown.

On macOS, `office install` keeps it open in the background, `office phone` also opens it to your own [Tailscale](https://tailscale.com) devices, and `office uninstall` removes both.

After you update Pocket Crew, restart the office first and then the bot, so the office knows every step the bot reports. Pages that are already open reload themselves.

The office is drawn by [Pixel Agents](https://github.com/pixel-agents-hq/pixel-agents) (MIT); see [office/](office/README.md) for details and credits.

## Make it yours

The crew is defined in [teams.toml](teams.toml). It ships with Management, Growth, Creative and Product. Change them or add your own; the table name becomes the command:

```toml
[support]
name = "Support"
lead = "Support Lead"
person = "Maya"
manner = "patient and warm"
topics = "customer questions and help articles"
specialist = "Support Writer"
mission = "Help customers solve common problems on their own."
choose = "Pick the one question customers struggle with most."
produce = "Write a short help article that answers it."
done = "A new customer can follow it without asking anything else."
never = "Promises about refunds or future features."
```

Restart the bot and write `Maya, what do customers struggle with?` or send `support run`. Reload the office page to see the new room.

`person` is the name you write to: one word, and best one that does not start ordinary messages. The first person in the file coordinates the crew. `manner` and `topics` are optional. A team without a `person` takes only commands.

Add `private = true` to keep a team's titles, drafts and remarks out of the office, as Management does. Language, the daily limits (`daily_runs`, 5, and `daily_chats`, 30) and model order live in `~/.pocket-crew/config.json`. To pick a model, add `"model"` to an entry in `engines`.

## Privacy and safety

- The bot answers one private chat, paired with a one-time code.
- Your facts, history, conversations, usage records and bot token stay in `~/.pocket-crew`, readable only by your user.
- Each run or chat message sends your facts, recent titles, replies and drafts to the model you use. A chat message also sends the last few lines of that conversation. Messages also pass through Telegram. **Do not store secrets or customer data as facts or write them to a lead.**
- The office listens on your computer only and makes no outside connections. Anyone using that computer, or your Tailscale network after `office phone`, can open it and read recent drafts.
- Models are called with tools, web access and saved sessions turned off. This relies on the settings of each CLI, so it is a strong limit but not a guarantee. For more isolation, run the bot under a separate user account.
- Messages are never re-sent automatically, so a lost connection cannot cause duplicates.

## Good to know

- Runs and chat messages count toward your own Codex or Claude plan; `status` shows [how much](#what-a-run-costs). Check that your plan's terms fit how you use it.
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
