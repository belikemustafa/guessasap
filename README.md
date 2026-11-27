# GuessASAP

A clean, minimalist, mobile-friendly guessing game that reveals **10 clues** about a random famous person in **5-second increments** along a live **50-second timeline**.

## What's Inside

- **319 curated personalities** across **8 multi-selectable sections**:
  - **Actors** (Hollywood & global cinema)
  - **Footballers** (global legends & current stars)
  - **Billionaires** (tech founders, investors & industrialists)
  - **World Leaders** (famous U.S. Presidents, Prime Ministers, monarchs & politicians)
  - **History** (scientists, inventors, philosophers, artists & conquerors)
  - **Celebrities** (music, sports & cultural icons)
  - **Indian** (cinema, cricket, leaders, history, science & business)
  - **Kannada** (Sandalwood legends, literature, history, sports, music & Karnataka icons)
- **Mix & Match Multi-Select**: Combine any sections (e.g., `Kannada` + `Indian` + `World Leaders`) for a custom no-repeat shuffle deck.
- **50-Second Segmented Line**: 10 × 5-second blocks with 1-second sub-ticks, a smooth 60fps playhead, and a live **Latest Clue Spotlight**.
- **Built for Phones**: Sticky bottom guess bar above the mobile keyboard, `16px` input font (prevents iOS Safari zoom), `enterkeyhint="go"`, quick clear `×` button, large touch targets, and forgiving typo/accent-tolerant matching.

## Running Locally

Open `index.html` directly in any browser, or run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
