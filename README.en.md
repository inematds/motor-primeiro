# Engine first

[![Engine first: AI changes only the screen.](guia/assets/banner-en.jpg)](https://inematds.github.io/motor-primeiro/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

**AI changes only the screen. The math stays the same.** You want a dashboard that looks good for your orders, tasks, or queue without worrying that AI will mess up the numbers. The engine holds the rules and does the math. The visuals are what you see on the screen. This free kit keeps the two separate. It includes a test dashboard that shows the same orders on a 2D map and in 3D, three prompts you can paste into AI, and a test that checks the rules. All you need to view the dashboard is a browser. To make your own, use Claude Code or Codex.

## 📖 User guide

Full guide in plain language: **https://inematds.github.io/motor-primeiro/guia/en/**

- Test dashboard in your browser: https://inematds.github.io/motor-primeiro/kit/
- The three prompts: [kit/PEDIDOS.md](kit/PEDIDOS.md) (in Portuguese)
- Build from scratch: [PLAYBOOK.en.md](PLAYBOOK.en.md)

## Get started without coding

Create an empty folder. Open Claude Code or Codex in that folder and paste this prompt:

```text
Read the repository at https://github.com/inematds/motor-primeiro (the README, PLAYBOOK.md, and kit/PEDIDOS.md). Explain the Engine first method in simple words. It means building the engine first and adding the visuals later. Wait for my approval before creating anything.

Then ask me one question at a time. What do I want to track (orders, tasks, or a queue)? What are the possible statuses? Which rules must always be followed?

Once I approve, follow the prompts in kit/PEDIDOS.md in order, using my answers:
1) Build the engine and add a test for each rule. The engine should read my spreadsheet using the status column and tell me which rows it couldn't understand. Leave the screen for the next step. Run the test, show me the output, and wait for my approval.
2) Build the 2D and 3D visuals with the totals and a button to open my spreadsheet. Keep the engine as it is. Show that switching between visuals gives the same numbers, then run the test again.
3) Only if I ask, improve the visuals for as long as I specify. Stop when they stop improving.

The kit files are in Portuguese. Talk to me in English, and create the screen, the messages and the status words in English.

Do not publish anything or send my data to any service.
```

## Where it comes from

The order of steps comes from [Wes Roth’s video](https://www.youtube.com/watch?v=KuKJjWeTKxw), where he tests GPT-6.3 Astra on a space game. Here’s what he reported:

- In the morning, the game was a 2D map. About 30 minutes after the prompt, it was in 3D.
- The drone carrier scene took 10 to 15 minutes and put 100,000 drones on the screen. The drones aren’t controlled one by one.
- The engine and some of the visuals already existed. The game is a prototype.

INEMA wrote the code for this kit. We didn’t use any code or images from his game.

## What the kit doesn’t do

- It doesn’t manage orders. It shows how many orders have each status, but it can’t edit or save them. It also doesn’t show which customer each dot represents.
- It doesn’t promise the same speed on every device. The measurements below come from our machine.
- It only accepts `feito` (done), `andando` (in progress), and `atrasado` (late). If a row has any other value, the kit leaves that row out of the count and reports its row number.

## How much it costs

The guide, the kit, and the test dashboard are free and open in your browser. To build your own dashboard, you use Claude Code or Codex, which may require a paid plan. Check the official site for pricing. The kit does not call any service that charges per use.

- **🧠 AI:** Claude Code or Codex writes the engine, the test, and the visuals from the ready-to-use prompts. This uses your plan's usage limit.
- **⚙️ Software, no AI:** The dashboard opens in your browser and reads your spreadsheet right there, without uploading it. The test runs on Node.js, which is free. None of this uses AI.

## What’s in the kit

This kit helps you see your orders or tasks on a dashboard in 2D and 3D and build your own with AI, with the math kept separate from the screen and checked by a test. Here’s what you get:

**The main pieces**

- **[Test dashboard](kit/index.html)**: shows each order as a colored dot, with the totals for done, in progress, and late, and lets you pause the motion.
- **[2D map and 3D visuals](kit/visual.js)**: draw the same orders in two ways; you switch with one click and the totals stay the same.
- **[Math engine](kit/motor.js)**: reads the status column in the spreadsheet, counts the orders, and lists the row numbers it didn't understand.
- **[Three ready-to-use prompts (in Portuguese)](kit/PEDIDOS.md)**: tell you what to write to the AI, in order: first the engine, then the visuals and, if you want, an improvement with a deadline.

**What else is included**

- **[Engine test](kit/teste.js)**: runs 7 checks on the engine's rules and measures its speed; it needs Node.js, a free program.
- **[Sample spreadsheet](kit/exemplo.csv)**: comes with 12 made-up orders so you can test the dashboard and see how to set up your own spreadsheet.
- **[Playbook, the step-by-step guide](PLAYBOOK.en.md)**: teaches you how to go from an empty folder to a finished dashboard, with one check per step and what to do when something goes wrong.

---

## Technical setup

### Requirements

- Dashboard. Use a modern browser. The 3D visuals use WebGL2, the part of the browser that draws in 3D. The 2D map still works without it.
- Tests. Use Node.js 18 or later. There are no dependencies.
- Tested on Linux with Chromium on 12 December 2026.

### Download, test, and open

```bash
git clone https://github.com/inematds/motor-primeiro.git
cd motor-primeiro
node kit/teste.js
```

Then open `kit/index.html` in your browser. You do not need a server.

### Your spreadsheet

Use a CSV file with a header row, a `status` column, and up to 100,000 rows. Separate values with commas or semicolons. See the sample at [kit/exemplo.csv](kit/exemplo.csv). Your browser reads the file locally without uploading it.

### How it works

1. `lerCSV` reads the spreadsheet and sets aside rows with an unknown status.
2. `criar` builds the state with each piece’s status, position, and speed. The same seed always gives the same result.
3. `passo` moves the pieces one step. `contar` returns the totals.
4. `visual2d` and `visual3d` use the state only to draw the pieces. The 3D view draws all the pieces in one call to the graphics card.
5. `digital` turns the positions into a short code. Comparing the code before and after switching views proves that the visuals left the engine unchanged.

### Tests

`node kit/teste.js` runs 7 checks. The same seed gives the same result. A different seed gives a different result. Every piece stays in the simulation. The test reports unknown statuses. It rejects spreadsheets without a `status` column. It reads the sample spreadsheet. It checks that the engine has no references to the screen. The last line shows how long the engine takes with 100,000 pieces.

### Measurements

Measured on 12 December 2026 on a computer with an NVIDIA GB10 chip and Chromium.

| Measurement | Result |
|---|---|
| 100,000 pieces in 3D | 60 frames per second |
| One engine step with 100,000 pieces | 3.2 ms |
| Switching 3D → 2D → 3D with the engine paused | Same fingerprint |

### Files

| File | What it contains |
|---|---|
| `kit/motor.js` | The rules and the math. The engine has no references to the screen. |
| `kit/visual.js` | The 2D map and the 3D visuals. They only read from the engine. |
| `kit/index.html` | The test dashboard |
| `kit/teste.js` | The 7 checks |
| `kit/exemplo.csv` | A sample spreadsheet with 12 orders |
| `kit/PEDIDOS.md` | The three prompts to paste into the AI |
| `PLAYBOOK.md` | Steps from an empty folder to a working dashboard |
| `guia/` | The guide page in Portuguese, English, and Spanish |

## The process from start to finish

Who does it? 🧠 You in a session with AI · ⚙️ Script · 🤖 `claude -p` (unused in this kit).

| # | Step | Command | Who |
|---|---|---|---|
| 1 | See the idea in action | open https://inematds.github.io/motor-primeiro/kit/ | 🧠 |
| 2 | Download the kit | `git clone https://github.com/inematds/motor-primeiro.git` | ⚙️ |
| 3 | Check the engine | `node kit/teste.js` | ⚙️ |
| 4 | Ask AI to build your engine with your rules | prompt 1 in `kit/PEDIDOS.md` | 🧠 |
| 5 | Ask AI to create the visuals and keep the engine unchanged | prompt 2 in `kit/PEDIDOS.md` | 🧠 |
| 6 | (Optional) Improve the visuals within a time limit | prompt 3 in `kit/PEDIDOS.md` | 🧠 |
| 7 | (Maintenance) Publish a change | `git push` → GitHub Pages publishes `guia/` and `kit/` | ⚙️ |

**INEMA.CLUB** · https://inema.club
