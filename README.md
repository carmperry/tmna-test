# TMNA test: BDC Console Internal Dashboard

An experiment in taking a wireframe to a real design system. This is the **Compare** view of the TMNA internal dashboard in BDC Console, built with React and [shadcn/ui](https://ui.shadcn.com), themed from the Figma variable collection "shadcn · Toyota".

All data is placeholder sample data.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- shadcn/ui (new-york style, neutral base, Radix primitives, Lucide icons)
- Geist as the fallback typeface

## Where things live

| Path | What it is |
| --- | --- |
| `src/index.css` | Theme tokens (shadcn CSS variables plus BDC Console additions) |
| `src/components/ui/` | shadcn components: alert, avatar, badge, button, card, select, separator, table, tabs, tooltip |
| `src/components/dashboard/` | Page building blocks: app bar, comparison setup, metric cards, breakdown table, badges |
| `src/data/compare.ts` | Sample data for the focus dealer and the three comparisons |
| `src/lib/delta.ts` | Works out every change badge (rates in pts, counts and money in %) |
| `src/pages/compare-page.tsx` | The Compare page and its state |

## Design tokens

Standard shadcn tokens keep their names and take their values from Figma (`--primary` is near-black, radius 10px gives sm 6 / md 8 / lg 10 / xl 14). Project additions:

| Token | Value | Use |
| --- | --- | --- |
| `--brand` | `#eb0a1e` | Toyota Red: logo mark and active tab only |
| `--success-muted` / `--success-foreground` | `#c6f6d5` / `#276b33` | "Ahead" pills (5.4:1) |
| `--destructive-muted` / `--destructive-foreground` | `#fcdcdc` / `#b42318` | "Behind" pills (5.1:1) |
| `--notice` | `#fffae2` | First-visit data notice |
| `--nav*` | neutral 950 / 800 | Dark BDC Console app bar |

Badge and Alert gain project variants (`success`, `danger`, `notice`) and Tabs gains a `line` variant.

## Typography

`--font-sans` is `"Toyota Type", "Geist Variable", …`. Toyota Type is a licensed font and is not bundled: it renders on machines where it is installed, and everything else falls back to Geist. The brand uses two weights, so Tailwind's `font-medium` is mapped to 600 (Semibold).

## Notes

- The shadcn CLI couldn't reach ui.shadcn.com from the environment this was built in, so the components in `src/components/ui/` were written by hand to match shadcn's source. To swap in the official copies, run `npx shadcn@latest add alert avatar badge button card select separator table tabs tooltip --overwrite`, then re-apply the project variants noted above.
- Working in this prototype: focus and date pickers, removing and re-adding comparisons (cards, badges and table update), "Show change against" on the breakdown table, dismissing the notice, info tooltips. The Another period mode and the Leaderboard and Usage tabs are placeholders.
