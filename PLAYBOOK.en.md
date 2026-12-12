# PLAYBOOK: Engine first, from an empty folder to a test dashboard

Guide (what it is and why it matters): https://inematds.github.io/motor-primeiro/guia/en/ · Ready-to-use kit: https://github.com/inematds/motor-primeiro

## 1. What you will build

A dashboard that shows up to 100,000 orders on a 2D map and in 3D in your browser. The math is in a separate, tested file. The screen only reads it. This lets AI redesign the visuals without changing the numbers.

```text
CSV spreadsheet ──> motor.js (rules and the math) ──> teste.js checks each rule
                     │ state, read-only
                     ├──> visual2d (map)
                     └──> visual3d (3D)  ──> index.html (buttons and totals)
```

## 2. Before you start

- Node.js 18 or later for the test. An up-to-date browser for the screen.
- The 3D visuals use WebGL2, the part of the browser that draws in 3D.
- Use Claude Code or Codex if you want AI to write the code. You can use the plan you already have. Copying the ready-to-use files is free.
- Tested on Linux with Chromium on 12/12/2026.

## 3. The final file tree

```text
meu-painel/
├── motor.js      # rules and the math, with no mention of the screen, color, or 3D
├── teste.js      # 7 checks for the engine
├── exemplo.csv   # 12 orders for testing
├── visual.js     # 2D map and 3D visuals that only read from the engine
└── index.html    # the dashboard with buttons, totals, and a spreadsheet
```

## 4. Steps

Who does the work? 🧠 You · ⚙️ Script · 🤖 Claude Code or Codex.

For each step, you can paste the prompt into the AI or copy the files from the kit. The AI will write different code. Both versions should pass the same checks.

### Step 1. Create the folder (🧠)

```bash
mkdir -p ~/projetos/meu-painel
cd ~/projetos/meu-painel
```

Run `pwd`. The path should end in `meu-painel`.

### Step 2. Build the engine and test it (🤖 or copy the files)

Replace the text in square brackets, then paste this prompt into the AI.

```text
Build just the engine for [a queue of orders for my store]. Put it in a file called motor.js with no dependencies. Read the status column in my CSV spreadsheet and report the number of every row the engine cannot understand. Follow these rules. [The statuses are feito (done), andando (in progress), and atrasado (late). No order can disappear. The same input must always give the same result.] The engine must not mention the screen, canvas, color, or 3D. Create an exemplo.csv file with 12 made-up rows. Write a test that runs with `node teste.js` and checks each rule. Do not build an interface. Stop when the tests pass and show me the output.
```

Or copy the files from the kit.

```bash
BASE=https://raw.githubusercontent.com/inematds/motor-primeiro/main/kit
curl -fsSLO "$BASE/motor.js"
curl -fsSLO "$BASE/teste.js"
curl -fsSLO "$BASE/exemplo.csv"
```

This rule in `motor.js` prevents an order from disappearing without a warning.

```js
const g = GRUPOS.indexOf((campos(l, sep)[col] || '').trim().toLowerCase());
if (g < 0) recusadas.push(i + 2); else itens.push(g);
```

Run the test.

```bash
node teste.js
```

With the kit files, expect seven lines that start with `ok` and one `info` line that shows how long the engine took to run on your machine. With the AI version, expect a success message for each rule in your prompt.

### Step 3. Add the visuals without changing the engine (🤖 or copy the files)

Whichever option you choose, first save a copy of the engine and its file checksum.

```bash
cp motor.js motor.copia.js
sha256sum motor.js > motor.sha256
```

On a Mac, use `shasum -a 256` in place of `sha256sum`, both here and in the check.

Paste this prompt into the AI.

```text
The engine in motor.js is ready and tested. Do not change this file. Create 3D visuals in the browser that only read the engine's state. Make a simple 2D map that reads the same state. Add one button to switch views and another to open my spreadsheet. Read the spreadsheet only in the browser. Show the totals on the screen. Draw all the items with a single call to the graphics card. Prove that switching views leaves the engine unchanged. Compare its state before and after the switch. Run the engine tests again and show me the results with 1,000, 10,000, and 100,000 items.
```

Or copy the files from the kit.

```bash
BASE=https://raw.githubusercontent.com/inematds/motor-primeiro/main/kit
curl -fsSLO "$BASE/visual.js"
curl -fsSLO "$BASE/index.html"
```

Run the first part of the check in the terminal.

```bash
sha256sum -c motor.sha256
node teste.js
```

Expect `motor.js: OK` (or `motor.js: SUCESSO` (success) on a system set to Portuguese). The test should pass again, as in step 2.

### Step 4. Open the screen and check that switching views works (🧠)

Open `index.html` in your browser. Click **Pausar** (Pause), then **Mapa 2D** (2D map), then **Visual 3D** (3D view).

Check that the totals stay the same. If you used AI, the buttons may have different names. Use the proof the AI showed in response to the second prompt. For the full check with the kit files, pause the test dashboard, open the browser console (F12), and paste this code.

```js
const antes = Motor.digital(m); ver('2'); ver('3'); antes === Motor.digital(m)
```

The expected output is `true`.

### Step 5. Use your own spreadsheet (🧠)

Click **Abrir minha planilha** (Open my spreadsheet) and choose `exemplo.csv`.

With the kit files, you should see “12 linhas lidas” (12 rows read), with 7 marked `feito` (done), 3 marked `andando` (in progress), and 2 marked `atrasado` (late). With the AI version, the total should match the number of rows in the `exemplo.csv` file it created. Then switch to your own spreadsheet. It needs a `status` column.

### Step 6. Improve the visuals within a time limit (🤖, optional)

Paste this prompt into the AI.

```text
Spend up to [2 hours] improving only the visuals. In each round, open the page in the browser, take a screenshot, find the worst problem, and fix one problem at a time. Compare the result with the previous version. If it got worse, undo the change. The engine tests must pass in every round. Record each round in diario.md. Include what changed, the frames per second, and what got worse. Stop when time runs out or after three rounds without improvement. Do not publish anything.
```

Run `sha256sum -c motor.sha256` and `node teste.js` to verify that the engine is unchanged and the test still passes. Check that `diario.md` has one entry per round.

## 5. Scheduling and monitoring

The kit has no scheduled task or running service. The test dashboard runs only while the page is open. In step 6, use the order deadline and `diario.md` to track progress. To stop early, end the AI session.

## 6. When something goes wrong

| What you see | What to do |
|---|---|
| "Este navegador não tem WebGL2" (This browser does not support WebGL2) | Use the 2D map or open it in another browser with video acceleration turned on. |
| "Falta a coluna "status"" (The "status" column is missing) | The spreadsheet header must have a column with that exact name. |
| "Fora por status desconhecido: linhas…" (Skipped due to unknown status: rows…) | Change the status in those rows to `feito` (done), `andando` (in progress), or `atrasado` (late). |
| Choppy movement | Choose 1000 pieces or use the 2D map. |
| The AI changed `motor.js` in step 3 | Restore it with `cp motor.copia.js motor.js`, then repeat prompt 2 and mention the rule. |

## 7. Next steps

- Change the statuses: update `GRUPOS` in the engine, then adjust the test. After that, update the colors and labels in the visuals.
- Change the topic: support tickets, deliveries, or job openings. Prompt 1 changes. Prompts 2 and 3 stay the same.
- Show which order each point represents. This is a new rule. Start with the engine and a test.

The files, commands, and checks from steps 1 to 5 were run in an empty folder on 12/12/2026 using the copy method. The results from the AI prompts may vary.
