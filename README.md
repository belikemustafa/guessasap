# GuessASAP

A clean, minimalist guessing game that reveals **10 clues** about a random famous person in **5-second increments** along a live **50-second timeline**.

## How It Works

1. Every round picks a random figure from a no-repeat shuffle deck of **52 famous people** spanning **Actors**, **Footballers**, **Billionaires**, **Historical Figures**, and **Celebrities / Music & Sports Icons**.
2. A continuous **50-second timeline** divided into **10 × 5-second segments** counts down in real time.
3. One clue unlocks every 5 seconds in order:
   `Gender` → `Age` → `Height` → `Profession` → `Origin` → `Active Era` → `Major Milestone` → `Signature Work` → `Distinctive Fact` → `Final Clue`.
4. Guess at any time — earlier guesses earn more points (`1000` down to `100` + a speed bonus). Matching is accent-insensitive and typo-tolerant.

## Features

- **Zero dependencies / no build step** — pure HTML, CSS, and JavaScript.
- **Light & Dark theme** — follows system preference with a manual header toggle.
- **Category filtering** — play all 52 people or filter by category.
- **Keyboard shortcuts** — `Enter` to start / submit / advance, `Space` to pause/resume.
- **Subtle Web Audio cues** — toggleable sound effects for clue unlocks and results.

## Running Locally

Open `index.html` directly in any modern browser, or serve locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
