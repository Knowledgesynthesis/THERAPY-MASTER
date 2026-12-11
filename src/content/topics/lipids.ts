import type { Topic } from '../types';

export const lipids: Topic = {
  id: 'lipids',
  name: 'Dyslipidemia',
  short: 'Lipids',
  group: 'Cardiometabolic',
  hue: 32,
  icon: 'Activity',
  oneLiner: 'Estimate risk with PREVENT, set an LDL goal, then stack therapy until you reach it.',
  bigIdeas: [
    'LDL goals are back: <100 mg/dL for borderline/intermediate risk, <70 for high risk and ASCVD, <55 for very high-risk ASCVD or ASCVD with CKD.',
    'Statin first; add ezetimibe, bempedoic acid or a PCSK9 antibody (no fixed order) when not at goal.',
    'Measure Lp(a) once in every adult; ≥125 nmol/L is a risk enhancer. CAC refines uncertain risk.',
  ],
  updated: '2026 ACC/AHA dyslipidemia guideline replaces 2018: PREVENT risk bands (low <3%, borderline 3–<5%, intermediate 5–<10%, high ≥10%), explicit LDL goals instead of "thresholds", universal one-time Lp(a).',
  ladder: [
    { id: 'risk', title: 'Estimate risk', tone: 'base', when: 'Adults 30–79 without ASCVD', action: 'PREVENT 10-y ASCVD risk. Risk enhancers: Lp(a) ≥125 nmol/L, family history, CKD, inflammatory disease, metabolic syndrome. CAC if uncertain (men ≥40, women ≥45).' },
    { id: 'life', title: 'Lifestyle', tone: 'base', when: 'Everyone', action: 'Mediterranean/DASH pattern, saturated fat <6–10% of calories, activity, no tobacco, weight loss if needed.' },
    { id: 'statin', title: 'Statin', tone: 'core', when: 'ASCVD; LDL ≥190; diabetes, CKD 3–4 or HIV age 40–75; PREVENT ≥5% (consider at 3–<5%, especially with enhancers)', action: 'High-intensity for ASCVD, LDL ≥190 and high risk; moderate-intensity otherwise. Recheck lipids within 12 weeks.', drugs: ['Atorvastatin', 'Rosuvastatin'] },
    { id: 'add', title: 'Add non-statin', tone: 'add', when: 'Not at LDL goal on max-tolerated statin', action: 'Ezetimibe (oral, cheap), bempedoic acid (oral, statin-intolerant), or PCSK9 mAb (largest drop). Choose by gap to goal, cost and preference.', drugs: ['Ezetimibe', 'Bempedoic acid', 'Evolocumab', 'Inclisiran'] },
    { id: 'tg', title: 'Triglycerides', tone: 'special', when: 'TG ≥150 on a statin with ASCVD, or diabetes + ≥2 risk factors', action: 'Icosapent ethyl 2 g BID (REDUCE-IT). TG ≥500: treat secondary causes, fibrate/omega-3 to prevent pancreatitis; ≥1,000 = high pancreatitis risk.', drugs: ['Icosapent ethyl'] },
  ],
  drugs: [
    { name: 'Atorvastatin', cls: 'Statin', dose: 'High-intensity 40–80 mg; moderate 10–20 mg.', monitor: 'Lipids within 12 weeks of start; CK only for symptoms; ALT baseline.', avoid: 'Decompensated liver disease; stop when pregnancy is planned or confirmed. Interactions via CYP3A4 (clarithromycin, some antivirals).', why: 'Reduces LDL ≥50% at high intensity.', src: ['lip18tbl', 'lip26'] },
    { name: 'Rosuvastatin', cls: 'Statin', dose: 'High-intensity 20–40 mg; moderate 5–10 mg. Lower doses in severe kidney disease.', monitor: 'As atorvastatin.', avoid: 'Severe renal impairment at high dose.', why: 'Most potent per mg.', src: ['lip18tbl', 'lip26'] },
    { name: 'Ezetimibe', cls: 'Cholesterol absorption inhibitor', dose: '10 mg daily.', monitor: 'Lipids within 12 weeks.', why: 'About 20–25% extra LDL lowering on a statin; MACE ↓ (IMPROVE-IT).', src: ['lbl-ezetimibe', 'improveit'] },
    { name: 'Bempedoic acid', cls: 'ACL inhibitor', dose: '180 mg daily (also with ezetimibe as a combination pill).', monitor: 'Uric acid (gout), tendon symptoms.', avoid: 'Gout history, with simvastatin >20 mg or pravastatin >40 mg.', why: 'Works without muscle symptoms; MACE ↓ in statin-intolerant (CLEAR Outcomes).', src: ['lbl-bempedoic', 'clear'] },
    { name: 'Evolocumab', cls: 'PCSK9 monoclonal antibody', dose: '140 mg SC every 2 weeks or 420 mg monthly (alirocumab 75–150 mg q2w or 300 mg q4w).', monitor: 'Lipids within 12 weeks.', why: 'About 60% further LDL drop; MACE ↓ (FOURIER).', src: ['lbl-evolocumab', 'fourier'] },
    { name: 'Inclisiran', cls: 'PCSK9 siRNA', dose: '284 mg SC at day 0, 3 months, then every 6 months (clinic-given).', monitor: 'Lipids.', why: 'About 50% LDL drop with two injections a year (ORION).', src: ['lbl-inclisiran', 'orion'] },
    { name: 'Icosapent ethyl', cls: 'Purified EPA', dose: '2 g BID with food.', monitor: 'Atrial fibrillation, bleeding.', avoid: 'Mixed omega-3 supplements are not equivalent.', why: 'MACE ↓ when TG ≥150 on a statin (REDUCE-IT enrolled 150–499).', src: ['lbl-icosapent', 'reduce'] },
  ],
  monitoring: [
    { when: 'Start', dayOffset: 0, what: 'Fasting or non-fasting lipids, ALT, A1C, TSH, Lp(a) once', why: 'Baseline and secondary causes.', src: ['lip26'] },
    { when: '≤12 wk', dayOffset: 70, what: 'Lipids after any start or change', why: 'Confirms response and adherence.', src: ['lip26'] },
    { when: 'Yearly', dayOffset: 365, what: 'Lipids', why: 'Annually once stable (2026 guideline).', src: ['lip26'] },
  ],
  admit: ['TG ≥1,000 mg/dL with abdominal pain (pancreatitis)', 'Rhabdomyolysis: severe muscle pain, dark urine, CK >10× ULN'],
  pitfalls: [
    { text: 'Stopping at "on a statin": the 2026 guideline sets LDL goals and expects add-on therapy when not at goal.', src: ['lip26'] },
    { text: 'Labeling statin intolerance after one complaint: try another statin, lower dose or alternate-day first.', src: ['lip26'] },
    { text: 'Never checking Lp(a): it is genetic, so once is enough.', src: ['lip26'] },
    { text: 'Treating high TG with over-the-counter fish oil or niacin: no outcome benefit; icosapent ethyl is the one with trial evidence.', src: ['reduce'] },
  ],
  sim: 'lipids',
  simTitle: 'LDL goal finder and therapy stacker',
  src: ['lip26', 'lip18tbl', 'improveit', 'fourier', 'clear', 'orion', 'reduce'],
};
