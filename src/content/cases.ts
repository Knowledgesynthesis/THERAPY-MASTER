import type { CaseFile } from './types';

// Branching cases: every wrong choice explains itself and lets you try again.
export const CASES: CaseFile[] = [
  {
    id: 'c-dm',
    topic: 't2d',
    title: 'The A1C that "looks fine"',
    patient: 'Mr. R, 61, T2D for 6 years, MI 2 years ago, BMI 33. On metformin 1,000 mg BID.',
    steps: [
      {
        prompt: 'Today\'s labs. What is the priority?',
        data: [ { label: 'A1C', value: '7.2%', flag: 'ok' }, { label: 'eGFR', value: '68' }, { label: 'UACR', value: '84 mg/g', flag: 'high' }, { label: 'LDL', value: '88 mg/dL', flag: 'high' }, { label: 'BP', value: '138/84', flag: 'high' } ],
        choices: [
          { text: 'A1C is near goal: no change', correct: false, feedback: 'ASCVD + albuminuria are compelling indications for organ-protective drugs regardless of A1C (ADA 9.7, 9.10).' },
          { text: 'Add a GLP-1 RA with CV benefit (and plan SGLT2i)', correct: true, feedback: 'Right. Semaglutide covers ASCVD, weight and kidney (FLOW); an SGLT2i adds kidney/HF protection.' },
          { text: 'Add sitagliptin for A1C', correct: false, feedback: 'DPP-4i is neutral on CV and kidney outcomes and adds little here.' },
        ],
      },
      {
        prompt: 'His LDL is 88 on atorvastatin 40. Prior MI. Your LDL goal and move?',
        choices: [
          { text: 'Goal <100: fine', correct: false, feedback: 'Secondary prevention, very high risk: goal <55 mg/dL (2026 lipid guideline; ADA 10.27).' },
          { text: 'Goal <55: atorvastatin 80 + ezetimibe', correct: true, feedback: 'Yes. Max statin and add ezetimibe; PCSK9 mAb if still above goal.' },
          { text: 'Switch to fenofibrate', correct: false, feedback: 'Fibrates do not lower ASCVD events on a statin.' },
        ],
      },
      {
        prompt: 'BP 138/84 with albuminuria. Which change?',
        choices: [
          { text: 'Start ACEi or ARB and titrate to max tolerated', correct: true, feedback: 'Albuminuria + diabetes → RASi (KDIGO 1B), goal <130/80 (SBP <120 encouraged).' },
          { text: 'Start atenolol', correct: false, feedback: 'Beta-blockers are not first-line for HTN without a specific indication and do not reduce albuminuria.' },
          { text: 'Lifestyle only', correct: false, feedback: 'He has diabetes and CKD: drug therapy at ≥130/80.' },
        ],
      },
    ],
    takeaway: 'In T2D, organs decide drugs: ASCVD/CKD → GLP-1 RA and SGLT2i, RASi for albuminuria, LDL <55 after MI.',
    src: ['ada26', 'lip26', 'kdigo24', 'htn25'],
  },
  {
    id: 'c-htn',
    topic: 'htn',
    title: 'Two drugs or one?',
    patient: 'Ms. K, 48, no history. Clinic BP 162/98 and 158/96.',
    steps: [
      {
        prompt: 'What do you do first?',
        choices: [
          { text: 'Confirm with home BP monitoring (validated upper-arm cuff)', correct: true, feedback: 'Out-of-office confirmation is standard; teach technique and have her bring a week of readings.' },
          { text: 'Start one drug and see her in 3 months', correct: false, feedback: 'Confirm first, then stage 2 needs two drugs, and follow-up about monthly until controlled.' },
          { text: 'Smartwatch readings are enough', correct: false, feedback: 'Cuffless devices are not recommended for diagnosis or management (2025).' },
        ],
      },
      {
        prompt: 'Home average 154/96. Labs normal, UACR 10. Start:',
        data: [ { label: 'Home BP', value: '154/96', flag: 'high' }, { label: 'K', value: '4.2' }, { label: 'eGFR', value: '92' } ],
        choices: [
          { text: 'Single pill amlodipine + ARB (or ACEi + thiazide)', correct: true, feedback: 'Stage 2 → two first-line classes, single-pill combination preferred.' },
          { text: 'Amlodipine 5 mg alone', correct: false, feedback: 'Monotherapy rarely brings 154/96 to <130/80.' },
          { text: 'ACEi + ARB', correct: false, feedback: 'Dual RAS blockade: more harm, no benefit.' },
        ],
      },
      {
        prompt: 'Two weeks later: creatinine 0.8 → 0.9, K 4.5. BP 136/86.',
        choices: [
          { text: 'Stop the ARB', correct: false, feedback: 'A 12% creatinine rise is expected hemodynamics.' },
          { text: 'Uptitrate toward full doses; add thiazide-type if still ≥130/80', correct: true, feedback: 'Keep going to goal <130/80.' },
          { text: 'At goal, no change', correct: false, feedback: 'Goal is <130/80.' },
        ],
      },
    ],
    takeaway: 'Confirm out of office, two drugs in one pill for stage 2, titrate monthly to <130/80.',
    src: ['htn25'],
  },
  {
    id: 'c-hf',
    topic: 'hf',
    title: 'New HFrEF, four pillars',
    patient: 'Mr. J, 66, dyspnea and edema. Echo EF 28%. After IV diuresis, euvolemic at discharge.',
    steps: [
      {
        prompt: 'Discharge vitals and labs. What do you start?',
        data: [ { label: 'BP', value: '112/70' }, { label: 'HR', value: '88', flag: 'high' }, { label: 'K', value: '4.4' }, { label: 'eGFR', value: '58' } ],
        choices: [
          { text: 'Lisinopril only; add others over 6–12 months', correct: false, feedback: 'Slow sequencing loses months of benefit. Start all four at low doses.' },
          { text: 'Sacubitril/valsartan 24/26 BID, carvedilol 3.125 BID, spironolactone 25, dapagliflozin 10', correct: true, feedback: 'All four pillars at safe starting doses; low ARNI dose because he is ACEi/ARB-naive.' },
          { text: 'Furosemide and digoxin', correct: false, feedback: 'Diuretics relieve symptoms; neither drug lowers mortality.' },
        ],
      },
      {
        prompt: 'Visit 2 weeks later: BP 104/66, no dizziness, creatinine +15%, K 4.9.',
        choices: [
          { text: 'Stop sacubitril/valsartan', correct: false, feedback: 'Asymptomatic BP ~100 and creatinine rise <30% are acceptable.' },
          { text: 'Continue; uptitrate one drug (e.g., carvedilol) and recheck in 1–2 weeks', correct: true, feedback: 'STRONG-HF style: titrate every 1–2 weeks with labs; one step at a time when BP is low-normal.' },
          { text: 'Add spironolactone 50 mg', correct: false, feedback: 'K 4.9 on spironolactone 25: do not raise now.' },
        ],
      },
      {
        prompt: 'At 4 months on target doses, EF 32%, NYHA II, QRS 156 ms with LBBB.',
        choices: [
          { text: 'Refer for CRT-D', correct: true, feedback: 'EF ≤35% on GDMT with LBBB and QRS ≥150 → CRT (with ICD).' },
          { text: 'No device: EF improved', correct: false, feedback: 'Still ≤35%.' },
          { text: 'Add ivabradine and wait a year', correct: false, feedback: 'Device candidacy is reassessed after ~3 months of optimized GDMT.' },
        ],
      },
    ],
    takeaway: 'Four pillars at low doses within weeks, titrate every 1–2 weeks, reassess EF for devices after optimization.',
    src: ['hf22', 'strong', 'lbl-entresto'],
  },
  {
    id: 'c-ckd',
    topic: 'ckd',
    title: 'Protecting the kidney',
    patient: 'Ms. L, 59, T2D and HTN. On metformin and lisinopril 10 mg.',
    steps: [
      {
        prompt: 'Labs (repeated 3 months apart, same result). Stage?',
        data: [ { label: 'eGFR', value: '41', flag: 'low' }, { label: 'UACR', value: '520 mg/g', flag: 'high' }, { label: 'K', value: '4.6' } ],
        choices: [
          { text: 'G3a A2', correct: false, feedback: 'eGFR 30–44 is G3b; UACR >300 is A3.' },
          { text: 'G3b A3', correct: true, feedback: 'High-risk cell on the heat map: refer (A3) and intensify therapy.' },
          { text: 'G4 A3', correct: false, feedback: 'G4 is 15–29.' },
        ],
      },
      {
        prompt: 'What do you add or change first?',
        choices: [
          { text: 'SGLT2i + raise lisinopril to max tolerated', correct: true, feedback: 'Both are foundation therapy (KDIGO 1A/1B).' },
          { text: 'Add losartan to lisinopril', correct: false, feedback: 'Never combine ACEi + ARB.' },
          { text: 'Stop metformin', correct: false, feedback: 'eGFR 41: continue with dose reduction (max ~1,000 mg/day); stop if <30.' },
        ],
      },
      {
        prompt: '3 months later UACR 310, K 4.7, eGFR 38. Next?',
        choices: [
          { text: 'Finerenone 10 mg; K at 4 weeks', correct: true, feedback: 'Residual albuminuria in T2D with normal K, eGFR ≥25.' },
          { text: 'Spironolactone 50 mg', correct: false, feedback: 'Steroidal MRA lacks kidney-outcome data here and raises K more.' },
          { text: 'Nothing: improved', correct: false, feedback: 'UACR is still A3 (>300).' },
        ],
      },
    ],
    takeaway: 'Stage G and A, then RASi + SGLT2i, then finerenone (and GLP-1 RA) for residual albuminuria. Refer A3 or eGFR <30.',
    src: ['kdigo24', 'lbl-metformin'],
  },
  {
    id: 'c-copd',
    topic: 'copd',
    title: 'Breathless ex-smoker',
    patient: 'Mr. T, 68, 45 pack-years, quit 3 years ago. Dyspnea walking on level ground.',
    steps: [
      {
        prompt: 'Spirometry: post-BD FEV₁/FVC 0.58, FEV₁ 52% predicted. CAT 21. One ED visit with steroids last winter. Eos 340.',
        choices: [
          { text: 'GOLD B → LABA + LAMA', correct: false, feedback: 'Any moderate or severe exacerbation in the past year puts him in E.' },
          { text: 'GOLD E → LABA + LAMA, consider ICS given eos ≥300', correct: true, feedback: 'Group E with eos ≥300 favors triple therapy.' },
          { text: 'LABA + ICS', correct: false, feedback: 'Not recommended in COPD; use LABA + LAMA (± ICS).' },
        ],
      },
      {
        prompt: 'What else does every COPD patient need?',
        choices: [
          { text: 'Vaccines, pulmonary rehab, inhaler technique, rescue SABA', correct: true, feedback: 'Rehab improves symptoms and reduces admissions in groups B and E.' },
          { text: 'Long-term azithromycin for all', correct: false, feedback: 'Reserved for exacerbations despite inhalers.' },
          { text: 'Home oxygen for all', correct: false, feedback: 'Only for resting PaO₂ ≤55 mmHg / SpO₂ ≤88%.' },
        ],
      },
    ],
    takeaway: 'Spirometry, then A/B/E. E = ≥1 moderate or severe exacerbation. Eosinophils decide ICS.',
    src: ['gold27'],
  },
  {
    id: 'c-asthma',
    topic: 'asthma',
    title: 'The albuterol-only patient',
    patient: 'Ms. A, 24, uses albuterol 4–5 times a week, wakes at night once a week.',
    steps: [
      {
        prompt: 'How controlled is she?',
        choices: [
          { text: 'Well controlled', correct: false, feedback: 'Daytime symptoms >2×/week, night waking and reliever >2×/week = 3 of 4.' },
          { text: 'Uncontrolled (3 of 4)', correct: true, feedback: 'Daytime symptoms, night waking and reliever use are all positive.' },
          { text: 'Partly controlled', correct: false, feedback: 'Partly = 1–2 of 4.' },
        ],
      },
      {
        prompt: 'Best regimen (after checking technique and adherence)?',
        choices: [
          { text: 'Keep albuterol, add montelukast', correct: false, feedback: 'SABA-only care raises the risk of severe attacks; montelukast is a weak alternative with neuropsychiatric warnings.' },
          { text: 'Budesonide-formoterol MART (step 3)', correct: true, feedback: 'Low-dose MART: maintenance plus the same inhaler as reliever.' },
          { text: 'Oral prednisone burst only', correct: false, feedback: 'Bursts treat attacks, not chronic control.' },
        ],
      },
    ],
    takeaway: 'Nobody gets SABA alone. ICS-formoterol as reliever (AIR) or MART.',
    src: ['gina26'],
  },
  {
    id: 'c-thy',
    topic: 'hyperthyroid',
    title: 'Palpitations after delivery',
    patient: 'Ms. S, 29, 4 months postpartum, palpitations and weight loss. TSH <0.01, FT4 2.2× ULN.',
    steps: [
      {
        prompt: 'Next test to find the cause?',
        choices: [
          { text: 'TRAb (± uptake scan if not breastfeeding)', correct: true, feedback: 'Separates Graves from postpartum thyroiditis.' },
          { text: 'Start methimazole now', correct: false, feedback: 'If this is thyroiditis, methimazole does nothing.' },
          { text: 'Thyroid biopsy', correct: false, feedback: 'No role in thyrotoxicosis workup.' },
        ],
      },
      {
        prompt: 'TRAb negative, low uptake. Plan?',
        choices: [
          { text: 'Propranolol; recheck TFTs in 4–6 weeks (watch for hypothyroid phase)', correct: true, feedback: 'Postpartum thyroiditis: supportive care.' },
          { text: 'Radioiodine', correct: false, feedback: 'Low uptake means the gland is not overproducing.' },
          { text: 'Methimazole 30 mg', correct: false, feedback: 'No synthesis to block.' },
        ],
      },
    ],
    takeaway: 'Name the cause before treating thyrotoxicosis. Thyroiditis → beta-blocker only.',
    src: ['ata16'],
  },
  {
    id: 'c-bone',
    topic: 'osteo',
    title: 'After the wrist fracture',
    patient: 'Mrs. P, 71, distal radius fracture from standing height 6 weeks ago. Never treated.',
    steps: [
      {
        prompt: 'DXA: femoral neck T −2.9, spine −3.2. Labs normal, CrCl 55. Risk tier?',
        data: [ { label: 'Fracture', value: 'Wrist, 6 weeks ago', flag: 'high' }, { label: 'Lowest T-score', value: '−3.2', flag: 'low' } ],
        choices: [
          { text: 'Low risk', correct: false, feedback: 'T ≤ −2.5 with a recent fracture.' },
          { text: 'Very high risk (recent fracture + T ≤ −3.0)', correct: true, feedback: 'Recent fracture plus T ≤ −3.0 → very high risk.' },
          { text: 'Osteopenia', correct: false, feedback: 'Osteopenia is −1.0 to −2.5.' },
        ],
      },
      {
        prompt: 'No MI or stroke history. First therapy?',
        choices: [
          { text: 'Romosozumab 12 months, then alendronate or denosumab', correct: true, feedback: 'Anabolic first, then antiresorptive to keep the gain.' },
          { text: 'Calcium and vitamin D alone', correct: false, feedback: 'Supplements do not prevent fractures on their own.' },
          { text: 'Denosumab, stop after 2 years', correct: false, feedback: 'Stopping denosumab without follow-on therapy causes rebound fractures.' },
        ],
      },
    ],
    takeaway: 'A fragility fracture is a diagnosis. Very high risk → anabolic first, then antiresorptive.',
    src: ['endo20', 'lbl-anabolic', 'lbl-denosumab'],
  },
];
