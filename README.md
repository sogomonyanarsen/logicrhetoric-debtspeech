# Half the Debt, Twice the Freedom

Interactive presentation site for a five-minute persuasive speech — **CHSS112 Logic & Rhetoric, American University of Armenia**.

> Armenia should decrease its international debt by half during the upcoming 10 years.

**Live:** https://sogomonyanarsen.github.io/logicrhetoric-debtspeech/

## Presenting

| Key | Action |
| --- | --- |
| `→` `↓` `Space` `PageDown` | Next section (clicker-remote friendly; tall sections scroll a page first) |
| `←` `↑` `Shift+Space` `PageUp` | Previous section |
| `0`–`9`, `Home`, `End` | Jump to a section |
| `T` / `Shift+T` | Start-pause / reset the 5:00 speech timer |
| `N` | Speaker notes for the current section |
| `R` | Rhetoric lens: highlight every rhetorical device on the page |
| `F` | Fullscreen |
| `?` | Shortcut card |

The timer paces you against each section's time budget (top progress bar + "On pace / Behind" status) and survives an accidental reload.
On phones and tablets the round buttons at the bottom right do the same jobs.

## What's inside

- **Nine timed sections** (≈ 5:00 total): the ask, the number, the cost, the price, the risk, the stakes, the plan, the objection, the call.
- **Visualisations**: unit (waffle) chart of total debt, a balance scale for debt service vs. education, slope charts, a donut, a timeline and causal chain, a repayment-plan simulator and an animated antimetabole.
- **Try-it widgets**: interest on a $750M bond at any rate, the cost of foreign debt when the dram weakens, and the yearly repayment needed to halve the debt.
- **Appendix for the instructor**: argument map (claim, five premises, objection & rebuttal), balance of appeals, a filterable index of all 22 rhetorical devices, and APA references.

All figures live in one file, [`src/data/speech.ts`](src/data/speech.ts), together with the speaker notes and the device list.

## Development

Requires Node 20.19+.

```bash
npm install
npm run dev      # local dev server
npm run check    # typecheck + lint + unit tests
npm run build    # production build into dist/
```

Stack: Vite + strict TypeScript, no UI framework, no chart library — hand-written SVG and CSS. Animations use only `transform` and `opacity`, run only while on screen, and respect `prefers-reduced-motion`.

```
src/
  data/speech.ts      numbers, sections, notes, devices, references
  lib/                pure helpers (formatting, finance maths) + DOM utilities
  modules/            one feature per file (timer, navigation, charts, …)
  styles/             tokens, base, chrome, components, sections, motion
tests/                Vitest unit tests for the pure helpers and the data
```

## Deployment

Every push to `main` runs typecheck, lint, tests and build, then deploys `dist/` to GitHub Pages (`.github/workflows/deploy.yml`).
