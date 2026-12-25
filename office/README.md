# Office engine

Sources for `pocket_crew/web/pixel`, the built drawing engine of the [virtual office](../README.md#watch-them-work). You need this folder only to change the engine.

| File | Job |
|---|---|
| `motor.ts` | Small wrapper around the Pixel Agents canvas engine. Its exported names are Turkish |
| `vite.config.ts` | Build settings |
| `build.sh` | Rebuilds `pocket_crew/web/pixel`. Needs Node and downloads packages from npm, without running their install scripts |

The look comes from [Pixel Agents](https://github.com/pixel-agents-hq/pixel-agents) (MIT, commit `746663c`). Only its drawing engine and art are used: no server, terminal, agent launching or Claude Code settings. Characters build on [MetroCity](https://jik-a-4.itch.io/metrocity-free-topdown-character-pack) by JIK-A-4, whose author allows commercial use. The font is [FS Pixel Sans](https://fontstruct.com/fontstructions/show/2606508/fs-pixel-sans-unicode-regular), Open Font License.

Rooms, furniture and characters are in `pocket_crew/web/plan.js` and need no rebuild. To check a change with sample data, open http://127.0.0.1:8766/?demo.
