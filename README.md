# Therapy Master

Learn chronic-disease treatment by doing it. Ten conditions, each with a treatment ladder, a live simulator, drug cards, a monitoring timeline and decision questions. Every dose and threshold links to the guideline or FDA label it came from.

**Live:** https://therapy-master.vercel.app

## What's inside

| | |
|---|---|
| **Topics** | Type 2 diabetes, hypertension, lipids, heart failure, CKD, COPD, asthma, hypothyroidism, hyperthyroidism, osteoporosis |
| **Simulators** | Change the patient (A1C, eGFR, BP, EF, K⁺, exacerbations, T-score…) and watch the next step, gates and doses update |
| **Treatment ladders** | Tap each rung for when to use it, the drugs and their sources |
| **Monitoring timelines** | What to check, when, and why, from day 0 to yearly |
| **Branching cases** | 8 patients; a wrong choice explains itself and lets you retry |
| **Practice** | 48 decision questions, filter by topic, new or missed |
| **Drug cards** | 57 flip cards with dose, monitoring and hard stops |
| **Sources** | Every reference, plus a plain list of what was read only in summary |

Progress is saved in the browser. Works offline after the first visit and updates itself when a new version is deployed.

## Evidence base (checked December 2026)

ADA Standards of Care 2026 · 2025 AHA/ACC Hypertension · 2026 ACC/AHA Dyslipidemia · 2022 AHA/ACC/HFSA Heart Failure · 2026 AHA/ACC/ADA/ASN CKM · 2026 ACC HFpEF pathway · KDIGO 2024 CKD · GOLD 2027 · GINA 2026 · ATA hypothyroidism and hyperthyroidism · Endocrine Society / AACE / USPSTF 2025 osteoporosis · current FDA labels (DailyMed).

Doses were checked against FDA labels; thresholds and steps against guideline text or official summaries. See `/sources` in the app for the full list and the items not fully confirmed.

For clinicians and learners. Check local protocols and the current label before prescribing.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # content integrity + decision-logic tests
npm run build    # typecheck, content check, production build
npm run lint
```

Content lives in `src/content` (one file per topic, plus `questions.ts`, `cases.ts`, `sources.ts`). Decision logic used by the simulators is in `src/lib/clinical.ts` and is tested by `scripts/check-content.ts`.

Stack: Vite 5, React 18, TypeScript, Tailwind, Zustand, vite-plugin-pwa. Deployed on Vercel.
