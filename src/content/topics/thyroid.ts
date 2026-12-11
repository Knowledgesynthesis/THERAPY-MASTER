import type { Topic } from '../types';

export const hypothyroid: Topic = {
  id: 'hypothyroid',
  name: 'Hypothyroidism',
  short: 'Hypo',
  group: 'Endocrine & Bone',
  hue: 210,
  icon: 'Gauge',
  oneLiner: 'Levothyroxine by weight, taken alone on an empty stomach, adjusted by TSH every 4–8 weeks.',
  bigIdeas: [
    'Overt hypothyroidism (high TSH, low free T4): treat. Subclinical (high TSH, normal FT4): treat if TSH >10, consider if symptomatic, pregnant or planning pregnancy.',
    'Full dose 1.6 mcg/kg/day in healthy younger adults; start lower in older adults, and at 12.5–25 mcg/day with coronary disease.',
    'TSH lags: recheck 4–8 weeks after any change (ATA 4–6, label 6–8). Absorption problems (food, calcium, iron, PPIs, celiac) are the usual reason for a rising dose.',
  ],
  updated: 'ATA 2026 pregnancy guideline: raise LT4 20–30% as soon as pregnancy is confirmed (up to 50% may be needed), aim TSH 0.5–2.5; no LT4 for antibodies alone with normal TSH.',
  ladder: [
    { id: 'dx', title: 'Confirm', tone: 'base', when: 'High TSH', action: 'Repeat TSH with free T4 in 6–12 weeks (TSH rises transiently after illness). TPO antibodies help predict progression.' },
    { id: 'overt', title: 'Overt', tone: 'core', when: 'TSH high + FT4 low', action: 'Levothyroxine. Young, healthy: ~1.6 mcg/kg/day. Older: start low and go slow. Coronary disease: start 12.5–25 mcg/day.', drugs: ['Levothyroxine'] },
    { id: 'subcl', title: 'Subclinical', tone: 'add', when: 'TSH high + FT4 normal', action: 'TSH >10: treat. TSH 4.5–10: treat if symptoms, goiter, pregnancy or planning; otherwise recheck in 6–12 months. Avoid in older adults with TSH <10.', drugs: ['Levothyroxine'] },
    { id: 'preg', title: 'Pregnancy', tone: 'special', when: 'On LT4 and pregnant', action: 'Raise dose 20–30% as soon as pregnancy is confirmed (or 2 extra doses/week), check TSH every 4 weeks to mid-pregnancy, aim TSH 0.5–2.5. Return to the prior dose after delivery; TSH at 6 weeks.', drugs: ['Levothyroxine'] },
    { id: 'coma', title: 'Myxedema', tone: 'urgent', when: 'Hypothermia, low mental status, hyponatremia, bradycardia', action: 'ICU: IV levothyroxine plus stress-dose hydrocortisone until adrenal insufficiency excluded.' },
  ],
  drugs: [
    { name: 'Levothyroxine', cls: 'T4 replacement', dose: '1.6 mcg/kg/day (full); lower start in older adults; 12.5–25 mcg/day with coronary disease. Change by 12.5–25 mcg.', monitor: 'TSH 4–8 weeks after any change; then every 6–12 months once stable.', avoid: 'Take with water 30–60 min before breakfast; separate from calcium, iron, PPIs, binders by 4 h. Over-replacement → AF, bone loss.', why: 'Synthetic T4; long half-life (≈7 days) allows once daily or weekly catch-up.', src: ['lbl-levothyroxine', 'ata14'] },
  ],
  monitoring: [
    { when: 'Start', dayOffset: 0, what: 'TSH, FT4, TPO Ab; ECG if CAD', why: 'Confirm and set starting dose.', src: ['ata14'] },
    { when: '4–8 wk', dayOffset: 42, what: 'TSH after each dose change', why: 'Half-life ~7 days; steady state takes 4–6 weeks.', src: ['ata14', 'lbl-levothyroxine'] },
    { when: 'Stable', dayOffset: 270, what: 'TSH every 6–12 months', why: 'And after weight change, new meds or pregnancy.', src: ['lbl-levothyroxine'] },
  ],
  admit: ['Myxedema coma: hypothermia, stupor, hypoventilation, hyponatremia'],
  pitfalls: [
    { text: 'Checking TSH at 2–4 weeks and adjusting again before steady state.', src: ['lbl-levothyroxine'] },
    { text: 'Treating TSH 6 in an 80-year-old: mild TSH rise is normal with age.', src: ['ata14'] },
    { text: 'Liothyronine (T3) combinations as routine therapy: not recommended.', src: ['ata14'] },
    { text: 'Missing the dose increase in early pregnancy.', src: ['ata26preg'] },
    { text: 'Starting LT4 before steroids in central or combined adrenal insufficiency (can precipitate crisis).', src: ['ata14'] },
  ],
  sim: 'hypothyroid',
  simTitle: 'Levothyroxine dose calculator and TSH timeline',
  src: ['ata14', 'lbl-levothyroxine', 'ata26preg'],
};

export const hyperthyroid: Topic = {
  id: 'hyperthyroid',
  name: 'Hyperthyroidism',
  short: 'Hyper',
  group: 'Endocrine & Bone',
  hue: 20,
  icon: 'Flame',
  oneLiner: 'Find the cause first, block symptoms with a beta-blocker, then choose methimazole, radioiodine or surgery.',
  bigIdeas: [
    'Low TSH + high FT4/T3 → find the cause: TRAb (Graves), radioactive iodine uptake scan (high = Graves/toxic nodule, low = thyroiditis or exogenous).',
    'Thyroiditis is self-limited: beta-blocker only, no antithyroid drug.',
    'Graves: methimazole dosed by FT4 × upper limit of normal for 12–18 months; PTU only in first trimester or thyroid storm.',
  ],
  updated: 'ATA 2026 pregnancy: switch methimazole to PTU before conception; consider stopping antithyroid drug in first trimester if relapse risk low.',
  ladder: [
    { id: 'dx', title: 'Find the cause', tone: 'base', when: 'Low TSH', action: 'FT4, total T3, TRAb. If TRAb negative: RAIU scan (not in pregnancy). Thyroid ultrasound with Doppler if scan unavailable.' },
    { id: 'sx', title: 'Control symptoms', tone: 'base', when: 'HR >90, tremor, older adult or CVD', action: 'Propranolol 10–40 mg TID–QID or atenolol 25–100 mg daily–BID.', drugs: ['Propranolol', 'Atenolol'] },
    { id: 'thyroiditis', title: 'Thyroiditis', tone: 'core', when: 'Low uptake, TRAb negative', action: 'Beta-blocker; NSAID or prednisone for painful subacute thyroiditis. Expect a hypothyroid phase. No methimazole.', drugs: ['Propranolol'] },
    { id: 'graves', title: 'Graves / toxic nodule', tone: 'core', when: 'TRAb positive or high uptake', action: 'Methimazole (by FT4 × ULN) for 12–18 months, or radioiodine, or thyroidectomy. Toxic nodule: RAI or surgery preferred.', drugs: ['Methimazole'] },
    { id: 'preg', title: 'Pregnancy', tone: 'special', when: 'Planning or first trimester', action: 'PTU in first trimester (methimazole embryopathy); RAI contraindicated.', drugs: ['Propylthiouracil'] },
    { id: 'storm', title: 'Thyroid storm', tone: 'urgent', when: 'Fever, delirium, HF, AF with RVR', action: 'ICU: propranolol, PTU, then iodine ≥1 h later, hydrocortisone, cooling, treat trigger.' },
  ],
  drugs: [
    { name: 'Methimazole', cls: 'Thionamide', dose: 'FT4 1–1.5× ULN: 5–10 mg/day; 1.5–2×: 10–20 mg; 2–3×: 30–40 mg. Taper to maintenance 5–10 mg.', monitor: 'FT4/T3 every 4–6 weeks initially; baseline CBC and LFTs. Stop and check CBC for fever or sore throat.', avoid: 'First trimester (use PTU). Agranulocytosis, hepatotoxicity.', why: 'Once daily, safer liver profile than PTU.', src: ['ata16', 'lbl-methimazole'] },
    { name: 'Propylthiouracil', cls: 'Thionamide', dose: '50–150 mg TID (first trimester, storm).', monitor: 'LFTs; fever/sore throat → CBC.', avoid: 'Boxed warning: severe liver injury. Not first-line outside first trimester or storm.', why: 'Lower teratogenic risk in first trimester; blocks T4→T3.', src: ['ata16', 'ata26preg'] },
    { name: 'Propranolol', cls: 'Nonselective beta-blocker', dose: '10–40 mg 3–4×/day.', avoid: 'Asthma (use atenolol or diltiazem).', why: 'Fast symptom control; reduces T4→T3 at high doses.', src: ['ata16'] },
    { name: 'Atenolol', cls: 'β1-selective blocker', dose: '25–100 mg 1–2×/day.', why: 'Once-daily option.', src: ['ata16'] },
  ],
  monitoring: [
    { when: 'Start', dayOffset: 0, what: 'TSH, FT4, T3, TRAb, CBC, LFTs', why: 'Baseline for thionamide toxicity.', src: ['ata16'] },
    { when: '2–6 wk', dayOffset: 28, what: 'FT4 + T3 (TSH stays low for months)', why: 'Titrate methimazole.', src: ['ata16'] },
    { when: '12–18 mo', dayOffset: 450, what: 'TRAb before stopping methimazole', why: 'Positive TRAb predicts relapse.', src: ['ata16'] },
  ],
  admit: ['Thyroid storm (Burch-Wartofsky ≥45)', 'Agranulocytosis with fever', 'AF with RVR or HF'],
  pitfalls: [
    { text: 'Titrating methimazole by TSH: TSH stays suppressed for months; follow FT4 and T3.', src: ['ata16'] },
    { text: 'Giving methimazole for painless/postpartum thyroiditis.', src: ['ata16'] },
    { text: 'Iodine before thionamide in storm (feeds hormone synthesis).', src: ['ata16'] },
    { text: 'Radioiodine with active moderate–severe Graves eye disease without steroid cover.', src: ['ata16'] },
  ],
  sim: 'hyperthyroid',
  simTitle: 'Cause finder and methimazole dose by FT4',
  src: ['ata16', 'ata26preg', 'lbl-methimazole'],
};
