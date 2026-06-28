# Japan PR Points Checker

A mobile-friendly calculator that checks your eligibility for Japan's fast-track permanent residence via the **Highly Skilled Professional (HSP) points system**.

🔗 **Live:** [prpointcheck.netlify.app](https://prpointcheck.netlify.app)

---

## What it does

Japan's HSP points system lets you skip the standard 10-year permanent residence wait:

- **70 points** → apply for PR after **3 years** of HSP status
- **80 points** → apply for PR after **1 year** of HSP status

This tool covers all three official activity categories:

| Category | Who it's for |
|---|---|
| HSP (i)(a) — Academic Research | Researchers, professors, research fellows |
| HSP (i)(b) — Specialized / Technical | Engineers, IT specialists, scientists (incl. 技人国 visa holders) |
| HSP (i)(c) — Business Management | Executives, directors, senior managers |

Point tables are sourced directly from the [official MOJ Excel calculator](https://www.moj.go.jp/isa/content/001398888.xls).

---

## Stack

- **Runtime / package manager:** Bun
- **Framework:** React 18 + TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **Deploy:** Netlify

---

## Getting started

```bash
bun install
bun run dev      # http://localhost:5173
bun run build    # production build → dist/
bun run preview  # preview production build locally
```

---

## Project structure

```
src/
├── data/points.ts        # MOJ point tables (verbatim from official Excel)
├── lib/scoring.ts        # Pure scoring engine
├── types.ts              # Shared types
├── App.tsx               # App state + screen routing
└── components/
    ├── Hero.tsx
    ├── TrackSelect.tsx
    ├── Wizard.tsx         # Step controller + progress bar
    ├── ScoreBar.tsx       # Sticky live score bar
    ├── Result.tsx         # Result screen with seal animation
    ├── PrOverview.tsx     # General PR info section
    └── steps/
        ├── EducationStep.tsx
        ├── CareerStep.tsx
        ├── SalaryAgeStep.tsx   # Tracks (a) & (b)
        ├── SalaryStep.tsx      # Track (c)
        ├── AchievementsStep.tsx
        ├── LicenseStep.tsx
        ├── PositionStep.tsx
        └── BonusesStep.tsx
```

---

## Disclaimer

This is an **unofficial tool** for informational purposes only. Always confirm your eligibility with the [Immigration Services Agency of Japan](https://www.moj.go.jp/isa/applications/resources/newimmiact_3_evaluate_index.html).
