# EPC AI — Energy Prediction in Buildings Based on Outdoor Courtyards Architecture

Public, bilingual (Arabic RTL / English LTR) website for a university graduation project. Built with **Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Recharts and Lucide**. No backend, no database, no AI model runs in the browser.

## What is real and what is demo
| Area | Source |
|---|---|
| **Results page** | Actual figures from the project report (`data/results.json`), reproduced, not recomputed. |
| **Courtyard page statistics, dataset page** | Computed from the EDCS CSV files (`data/edcs-stats.json`). |
| **Prediction Studio & Comparison Studio** | **DEMO.** The value shown is the mean `TOTAL_LOAD` of the simulated EDCS record(s) with *exactly* the selected inputs (`data/edcs-lookup.json`). It is deterministic and comes from the dataset; it is **not** the output of a trained model and is labelled DEMO in the UI. Only values present in the dataset can be selected. `FORM_FACTOR` and `S_V_RATIO` are fixed by shape/width/length/height in EDCS and are filled in automatically. |

Categories: Low < 46.4076 ≤ Medium < 47.6251 ≤ High (statistical, 1D K-Means; not official ratings). Dataset: EDCS, 8,535 simulated records, Kuala Lumpur, Malaysia. Not validated for Saudi Arabian buildings.

Open points to confirm against the EDCS documentation: units of WIDTH/LENGTH/HIGHT, reference direction of ORIENTATION, and the basis of WINDOWS_RATIO (the UI says these are unspecified).

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # TypeScript check
npm run build && npm start   # production build
```
Requires Node 18.17+ (tested on Node 22). Fonts are self-hosted via `@fontsource`, so the build needs no internet beyond npm.

## Regenerating the data files (optional)
Put `train_data.csv` and `test_data.csv` in the project root, then `pip install pandas && npm run data`.

## Structure
```
app/            routes (/, /about, /courtyards, /predict, /compare, /models, /results, /dataset), layout, SEO metadata, favicon (icon.svg)
components/     Chrome (nav, footer), DesignForm, Iso (SVG illustrations), ui, pages/*
lib/            i18n (language context), demo (lookup logic), site (links, thresholds)
data/           results.json, edcs-lookup.json, edcs-stats.json
public/report/  confusion-matrix figures from the report
scripts/        build_data.py
```

## Before publishing
1. Optional: set `NEXT_PUBLIC_SITE_URL` (your final domain) in Vercel for correct social-preview URLs.

## Upload to GitHub
```bash
git init && git add . && git commit -m "EPC AI website"
git branch -M main
git remote add origin https://github.com/<your-username>/epc-ai.git   # create the empty repo on github.com first
git push -u origin main
```

## Deploy on Vercel
1. Sign in at vercel.com with GitHub → **Add New… → Project** → import `epc-ai`.
2. Framework preset: **Next.js** (auto-detected); no build settings needed.
3. Click **Deploy**. You get a public `https://epc-ai-xxxx.vercel.app` URL; add a custom domain later under Settings → Domains.

Alternatively from the terminal: `npx vercel --prod`.

## Disclaimer
Academic graduation project and research prototype, not a certified engineering energy assessment tool. No university approval or official affiliation is implied.
