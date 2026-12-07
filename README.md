# Half the Debt, Twice the Freedom

Presentation site for a five-minute persuasive speech in CHSS112 Logic & Rhetoric at the American University of Armenia.

> Armenia should decrease its international debt by half during the upcoming 10 years.

**Live:** https://sogomonyanarsen.github.io/logicrhetoric-debtspeech/

## Presenting

| Key | Action |
| --- | --- |
| `→` `↓` `Space` `PageDown` | Next section. A clicker remote works too. On a tall section, the first press scrolls one screen. |
| `←` `↑` `Shift+Space` `PageUp` | Previous section |
| `0`–`9`, `Home`, `End` | Jump to a section |
| `T` / `Shift+T` | Start or pause the 5:00 timer / reset it |
| `N` | Speaker notes for the current section |
| `F` | Fullscreen |
| `?` | Shortcut card |

The timer gives each section a time budget. The bar at the top shows elapsed time, and the status line tells you if you fall behind. If you reload the page, the timer keeps its time.
On a phone or tablet, use the round buttons in the bottom right corner.

## Contents

- Nine timed sections, 5:00 in total: the ask, the number, the cost, the price, the risk, the stakes, the plan, the objection, the call.
- Charts: a square-unit chart of total debt, a balance scale for debt service against education, two slope charts, a donut, a timeline, a cause-and-effect chain, and the closing line animated.
- Three sliders: interest on a $750M bond at any rate, the dram cost of $1B of foreign debt as the dram weakens, and the yearly repayment needed to halve the debt.
- APA references.

[`src/data/speech.ts`](src/data/speech.ts) holds every figure and the speaker notes.

## Development

You need Node 20.19 or newer.

```bash
npm install
npm run dev      # local dev server
npm run check    # typecheck, lint, unit tests
npm run build    # production build into dist/
```

The site uses Vite and strict TypeScript, with no UI framework or chart library. The charts are hand-written SVG and CSS. Animations change only `transform` and `opacity`, run only while visible, and switch off when the visitor's system asks for reduced motion.

```
src/
  data/speech.ts      figures, sections, speaker notes, references
  lib/                formatting, finance maths, DOM helpers
  modules/            one feature per file (timer, navigation, charts, …)
  styles/             tokens, base, chrome, components, sections, motion
tests/                Vitest unit tests for the helpers and the data
```

## Deployment

Each push to `main` runs the typecheck, lint, tests and build, then GitHub Actions publishes `dist/` to GitHub Pages (`.github/workflows/deploy.yml`).
