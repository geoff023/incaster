# INCASTER — *The Silent Observatory*

A web-based detective game where an LLM (Google **Gemini**) voices the **suspects** and the **ghosts**.
You are the detective in a storm-locked Victorian observatory. The living lie to protect their secrets;
the dead cannot lie, but each ghost knows only the single thing it witnessed. Solve the murder by finding
the **contradiction** between what the ghosts saw and what the suspects claim — and realize that
*everyone lied, yet only one is the killer.*

## Stack

- **Frontend:** Vite + React 19 + Tailwind v4 (plain JS).
- **Backend:** a tiny Node/Express relay (`server/`) that holds the Gemini API key server-side and forwards
  each character turn. The frontend never sees the key.
- **Engine:** fully data-driven. The entire mystery lives in `src/data/stories/silentObservatory.js`.
  Add a new file in the same shape and register it in `src/data/stories/index.js` to ship another case.
- **Portraits:** the character ASCII art is plain, hand-editable strings in
  `src/data/stories/portraits.js` (`open` = normal frame, `blink` = eyes-closed frame). Edit it freely.
  To regenerate the faces procedurally instead, tweak `scripts/genPortraits.mjs` and run
  `npm run gen:portraits` (this overwrites `portraits.js`).

## Setup

```bash
npm install
cp .env.example .env        # then put your key in .env
# .env -> GEMINI_API_KEY=your_key_here
npm run dev                 # runs Vite (5173) + the relay (8787) together
```

Open http://localhost:5173.

Get a free Gemini API key at https://aistudio.google.com/apikey. If you hit a `429 quota` message, the key
has no remaining quota — wait a minute, enable billing, or set a different model with `GEMINI_MODEL` in `.env`
(default is `gemini-2.5-flash`).

## How to play

- **Real World** — pick a suspect and interrogate them. They hold an alibi and a hidden lie.
- **Enter the Mind World** — a transition carries you to the ghosts. Pick a ghost; it speaks one cryptic
  vision of what it saw. Some ghosts are locked until you reach them another way.
- **Insight** (toggle) — while on, every answer reveals a hidden stress tell (a micro-expression).
- **Psychometry** — touch objects to feel the emotion left on them. Touching the **fountain pen** is the
  only way to reach the hardest ghost.
- **Logic Link** — combine two contradicting clues into a breakthrough deduction.
- **Casebook** — all discovered clues + the timeline you reconstruct.
- **Final Solution** — a closing examination: who killed him, the method, who stole the ledger, who
  confronted him, who raided the safe, why the room was locked, and the killer's true motive. You must get
  the killer *and* the method right to win; your full score on every question is shown. You can only open it
  once you've uncovered the key chain.

## The intended path (spoiler)

<details><summary>Solution</summary>

Break the three alibis with ghost + clue Logic Links (Helena on the stairs, Marcus at the safe, Victor with
the ledger). The Fireplace Shadow proves Blackthorn was alive and alone after every visitor left — so none of
them killed him. Use **Psychometry on the fountain pen** to find the signed statement and unlock the
**Fountain Pen's Echo**, which felt *a woman's hand offer the pen.* Link the pen vision with the signed
statement to expose the method, then accuse **Eleanor Finch** of the **poisoned-pen** murder.

</details>

## Project layout

```
server/                 # Gemini relay (index.js + gemini.js)
src/data/stories/       # the mystery as data
src/engine/             # state, prompt-building, logic-link, gemini client
src/components/         # screens, world stage, chat, character, casebook/skills
```
