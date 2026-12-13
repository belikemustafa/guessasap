# GuessASAP

A clean, minimalist, mobile-first guessing game that reveals **10 progressive clues** about a random personality along a live **50-second timeline** (customizable by section or per individual clue).

**Live Play:** [https://guessasap.pages.dev](https://guessasap.pages.dev)

## Features

- **700 Curated Personalities Across 9 Multi-Selectable Sections:**
  - **Actors** (Hollywood & global cinema + acclaimed character actors & directors)
  - **Footballers** (global legends, modern stars & iconic managers)
  - **YouTubers** (global, science, tech, gaming, Indian & Kannada creators)
  - **Billionaires** (tech founders, investors & industrialists)
  - **World Leaders** (U.S. Presidents, Prime Ministers, monarchs & politicians)
  - **History** (scientists, inventors, philosophers, artists, writers & conquerors)
  - **Celebrities** (musicians, sports icons & cultural figures)
  - **Indian** (cinema, cricket, leaders, history, science, business & creators)
  - **Kannada** (Sandalwood legends, literature, history, sports, music & creators)
  - Uses a shuffle-bag deck so people do not repeat back-to-back.
- **10 Progressive Clues:** Unlocks `Gender`, `Age`, `Height`, `Profession`, `Origin`, `Active Era`, `Major Milestone`, `Signature Work`, `Distinctive Fact`, and `Final Clue`.
- **Difficulty Modes:**
  - **Easy** — Household-name superstars and global icons
  - **Hard** — Deeper cuts, cult figures, niche creators, and lesser-known historical/regional icons (`+100` bonus points)
  - **All** — Full 700-person mix
- **Custom Time Limits:**
  - **By Section:** Set a custom default or per-section total timer (`20s`–`150s` in `10s` steps, with `30s`, `50s`, `80s`, `100s` presets).
  - **By Clue (1–10):** Set exact seconds (`1s`–`20s`) for each individual clue with proportional timeline segments and pacing presets (*Equal (5s)*, *Ramp Up*, *Fast Start*, *Sprint (3s)*).
- **Smart Fuzzy Matching & Scoring:** Accepts aliases and minor typos via accent/punctuation normalization and Levenshtein distance, gives "very close" hints on partial/near matches, and awards base clue points, speed bonuses, and streaks.
- **Quality-of-Life Controls:** Pause/Resume (hides active clues until resumed), skip to the next clue, reveal answer, Light/Dark theme toggle, subtle Web Audio sound effects toggle, and `localStorage` persistence for settings and best score.
- **Keyboard Shortcuts (Desktop):** `Enter` to start or advance to the next round, `Space` to pause/resume while playing, and `Esc` to close the timers modal.

## Mobile & Phone Compatibility

- **Responsive Phone Layout (360px–430px+):** Adapts cleanly to narrow screens with safe-area insets (`viewport-fit=cover`, `env(safe-area-inset-*)`), touch-friendly tap targets, a bottom-sheet timers modal, and an upper-third guess dock positioned directly beneath the timeline with unlocked clues shown newest-first below it.
- **Virtual-Keyboard Viewport Stability:** Uses `interactive-widget=overlays-content`, a width-locked `--stable-vh` viewport height (ignoring height-only resizes when the virtual keyboard opens or closes), `16px` minimum input font size to prevent iOS Safari auto-zoom on focus, and `focusin`/`focusout` scroll-jump protection so the layout never jumps when typing on mobile.

## Tech Stack

- **Frontend:** Vanilla HTML, CSS, and JavaScript (`index.html`, `styles.css`, `app.js`, `data.js`, and modular personality packs in `data/`) — zero build step or external runtime dependencies.
- **Browser APIs:** Web Audio API (synthesized UI tones) and `localStorage` (best score, theme, sound, section filters, difficulty, and custom timers).
- **Hosting:** Deployed on Cloudflare Pages at [https://guessasap.pages.dev](https://guessasap.pages.dev).

## Run Locally

Open `index.html` directly in any browser, or serve the directory with a simple static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
