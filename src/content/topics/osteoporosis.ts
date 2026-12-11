import type { Topic } from '../types';

export const osteoporosis: Topic = {
  id: 'osteo',
  name: 'Osteoporosis',
  short: 'Bone',
  group: 'Endocrine & Bone',
  hue: 45,
  icon: 'Bone',
  oneLiner: 'Screen, sort by fracture risk, and give anabolic therapy first to those at very high risk.',
  bigIdeas: [
    'Treat if hip/vertebral fragility fracture, T-score ≤ −2.5, or osteopenia with FRAX 10-y major fracture ≥20% or hip ≥3%.',
    'Bisphosphonates are first line for most; very high risk (recent fracture, multiple fractures, T < −3.0) → anabolic first is preferred, then antiresorptive.',
    'Denosumab must never just stop: rebound vertebral fractures. Plan a bisphosphonate after the last dose.',
  ],
  updated: 'USPSTF 2025: screen all women ≥65 and postmenopausal women <65 with a risk factor (B); evidence insufficient for men (I).',
  ladder: [
    { id: 'screen', title: 'Screen', tone: 'base', when: 'Women ≥65; postmenopausal <65 with risk (FRAX); anyone with fragility fracture or steroids ≥3 months', action: 'DXA hip + spine. Labs: Ca, 25-OH vitamin D, creatinine, ALP, TSH, ± PTH, SPEP if vertebral fracture.' },
    { id: 'base', title: 'Foundation', tone: 'base', when: 'Everyone', action: 'Calcium ~1,000–1,200 mg/day mostly from diet, vitamin D to sufficiency, weight-bearing and balance exercise, fall prevention, stop smoking, limit alcohol.' },
    { id: 'high', title: 'High risk', tone: 'core', when: 'T ≤ −2.5, hip/vertebral fracture, or osteopenia + FRAX ≥20% / hip ≥3%', action: 'Oral bisphosphonate (alendronate, risedronate) or IV zoledronic acid; denosumab if bisphosphonate unsuitable or CrCl <35.', drugs: ['Alendronate', 'Zoledronic acid', 'Denosumab'] },
    { id: 'vhigh', title: 'Very high risk', tone: 'add', when: 'Fracture in past 12 months, multiple fractures, fracture on therapy or on bone-harming drugs, T < −3.0, high fall risk, FRAX major >30% or hip >4.5%', action: 'Anabolic first: romosozumab (12 months), teriparatide or abaloparatide → then antiresorptive to lock in gains. Denosumab or zoledronate are AACE alternatives.', drugs: ['Romosozumab', 'Teriparatide'] },
    { id: 'holiday', title: 'Drug holiday', tone: 'special', when: 'After 5 y oral or 3 y IV bisphosphonate, risk no longer high', action: 'Consider a holiday; keep reassessing fracture risk and BMD, restart for a new fracture or BMD loss. Still high risk: oral up to 10 y, IV up to 6 y. No holiday for denosumab.' },
  ],
  drugs: [
    { name: 'Alendronate', cls: 'Oral bisphosphonate', dose: '70 mg weekly (or 10 mg daily). Risedronate 35 mg weekly or 150 mg monthly.', monitor: 'DXA every 2 years; dental check.', avoid: 'CrCl <35; esophageal disease or unable to sit upright 30 min; hypocalcemia.', why: 'Hip, spine and non-vertebral fractures ↓; cheap.', src: ['lbl-alendronate', 'endo20'] },
    { name: 'Zoledronic acid', cls: 'IV bisphosphonate', dose: '5 mg IV yearly over ≥15 minutes.', monitor: 'Creatinine before each dose; Ca and vitamin D replete first.', avoid: 'CrCl <35 or acute kidney injury.', why: 'Adherence-proof; mortality ↓ after hip fracture.', src: ['lbl-zoledronic', 'endo20'] },
    { name: 'Denosumab', cls: 'RANKL antibody', dose: '60 mg SC every 6 months, on time.', monitor: 'Calcium (esp. CKD) before each dose.', avoid: 'Stopping without follow-on therapy (rebound fractures). Boxed warning: severe hypocalcemia in advanced CKD.', why: 'Works at any eGFR; continuous gains.', src: ['lbl-denosumab', 'endo20'] },
    { name: 'Romosozumab', cls: 'Sclerostin antibody (anabolic + antiresorptive)', dose: '210 mg SC monthly × 12 months, then antiresorptive.', avoid: 'MI or stroke in past year (boxed warning).', why: 'Fastest BMD gain; fewer fractures than alendronate (ARCH).', src: ['lbl-anabolic', 'endo20'] },
    { name: 'Teriparatide', cls: 'PTH analog (anabolic)', dose: '20 mcg SC daily; >2 years lifetime only if risk stays high. Abaloparatide 80 mcg daily, >2 years not recommended.', monitor: 'Calcium, orthostasis.', avoid: 'Paget disease, prior skeletal radiation, open epiphyses, unexplained high ALP.', why: 'Vertebral fractures ↓ ~65%.', src: ['lbl-anabolic', 'endo20'] },
  ],
  monitoring: [
    { when: 'Start', dayOffset: 0, what: 'DXA, Ca, vitamin D, creatinine, dental status', why: 'Correct low Ca/vitamin D before antiresorptives.', src: ['endo20'] },
    { when: '1–2 y', dayOffset: 540, what: 'DXA', why: 'Stable or rising BMD = response.', src: ['endo20'] },
    { when: '3–5 y', dayOffset: 1460, what: 'Reassess for drug holiday', why: 'Weigh atypical femur fracture risk vs fracture risk.', src: ['aace20', 'bhof22', 'endo20'] },
  ],
  admit: ['Hip fracture', 'Severe hypocalcemia with tetany or arrhythmia'],
  pitfalls: [
    { text: 'Stopping denosumab with no follow-on bisphosphonate.', src: ['lbl-denosumab'] },
    { text: 'Discharging a hip or vertebral fracture without starting osteoporosis therapy: the fracture itself is the diagnosis.', src: ['endo20'] },
    { text: 'Starting with a bisphosphonate in a very-high-risk patient instead of an anabolic.', src: ['endo20'] },
    { text: 'Giving IV zoledronic acid without checking vitamin D, calcium and creatinine.', src: ['lbl-zoledronic'] },
  ],
  sim: 'osteo',
  simTitle: 'T-score number line and risk tiering',
  src: ['uspstf25', 'aace20', 'bhof22', 'endo20', 'lbl-alendronate', 'lbl-denosumab', 'lbl-anabolic'],
};
