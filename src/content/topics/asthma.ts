import type { Topic } from '../types';

export const asthma: Topic = {
  id: 'asthma',
  name: 'Asthma',
  short: 'Asthma',
  group: 'Lungs',
  hue: 175,
  icon: 'Wind',
  oneLiner: 'No SABA-only treatment: every patient gets an inhaled steroid, ideally ICS-formoterol as reliever.',
  bigIdeas: [
    'GINA Track 1 (preferred, age ≥12): as-needed low-dose ICS-formoterol at steps 1–2, then daily maintenance-and-reliever therapy (MART) at steps 3–4.',
    'SABA alone raises the risk of severe attacks and death; if SABA is the reliever, ICS must be given with it or daily.',
    'Check control (4 questions), technique, adherence and triggers before stepping up; step down after 2–3 months of good control, never to zero ICS.',
  ],
  updated: 'GINA 2026: SABA-only not recommended at any step; anti-inflammatory reliever (AIR) and MART are the preferred track; biologics by phenotype at step 5.',
  ladder: [
    { id: 'dx', title: 'Confirm', tone: 'base', when: 'Episodic wheeze, cough, chest tightness', action: 'Spirometry with bronchodilator reversibility (FEV₁ ↑ >12% and >200 mL in adults) or PEF variability; FeNO and eosinophils help phenotype.' },
    { id: 's12', title: 'Steps 1–2', tone: 'core', when: 'Symptoms < 4–5 days/week', action: 'As-needed low-dose budesonide-formoterol (AIR). Track 2: low-dose ICS whenever SABA is taken, or daily low-dose ICS + SABA.', drugs: ['Budesonide-formoterol'] },
    { id: 's3', title: 'Step 3', tone: 'core', when: 'Most days (≥4 days/week), waking ≥1×/week, or low lung function', action: 'Low-dose MART: budesonide-formoterol 1 puff once or twice daily + as needed. Track 2: low-dose ICS-LABA + SABA.', drugs: ['Budesonide-formoterol'] },
    { id: 's4', title: 'Step 4', tone: 'add', when: 'Daily symptoms or waking ≥1×/week, plus low lung function or a recent attack', action: 'Medium-dose MART (2 puffs BID + as-needed). Track 2: medium/high ICS-LABA. Consider adding LAMA.', drugs: ['Budesonide-formoterol', 'Tiotropium'] },
    { id: 's5', title: 'Step 5', tone: 'special', when: 'Uncontrolled on step 4', action: 'Refer for phenotyping. Add-on LAMA; biologic by phenotype (anti-IgE, anti-IL-5/5R, anti-IL-4R, anti-TSLP). Avoid maintenance oral steroids.', drugs: ['Mepolizumab', 'Dupilumab'] },
    { id: 'attack', title: 'Attack', tone: 'urgent', when: 'Acute worsening', action: 'Repeated SABA or ICS-formoterol, prednisolone 40–50 mg × 5–7 days for moderate–severe; O₂ to SpO₂ 92–95%. Review action plan after.' },
  ],
  drugs: [
    { name: 'Budesonide-formoterol', cls: 'ICS + fast-acting LABA', dose: '160/4.5 mcg (adults/adolescents): 1 puff as needed (AIR), or 1–2 puffs once or twice daily + 1 as needed (MART). Max 12 inhalations/day. Children 6–11: 80/4.5 MART, max 8/day.', monitor: 'Reliever use, thrush (rinse mouth), technique.', avoid: 'Only formoterol-containing ICS-LABA works as a reliever; salmeterol does not.', why: 'Fewer severe attacks than SABA-based regimens.', src: ['gina26', 'gina25tbl'] },
    { name: 'Low-dose ICS (daily)', cls: 'Inhaled corticosteroid', dose: 'Budesonide 200–400 mcg/day or fluticasone propionate 100–250 mcg/day (adults).', monitor: 'Adherence, technique.', why: 'Track 2 controller; children 6–11 step 2 preferred.', src: ['gina26'] },
    { name: 'Tiotropium', cls: 'LAMA (add-on)', dose: '2.5 mcg × 2 puffs daily (Respimat).', why: 'Add-on at steps 4–5; improves lung function.', src: ['gina26'] },
    { name: 'Mepolizumab', cls: 'Anti-IL-5 biologic', dose: '100 mg SC every 4 weeks (age ≥6, 40 mg for 6–11).', why: 'Severe eosinophilic asthma.', src: ['lbl-mepolizumab', 'gina26'] },
    { name: 'Dupilumab', cls: 'Anti-IL-4Rα biologic', dose: 'Load then every 2 weeks (dose by age/weight).', monitor: 'Transient eosinophilia, conjunctivitis.', why: 'Type 2 severe asthma or oral-steroid dependent.', src: ['lbl-dupilumab', 'gina26'] },
  ],
  monitoring: [
    { when: 'Start', dayOffset: 0, what: 'Spirometry, written action plan, technique check', why: 'Every patient needs a plan.', src: ['gina26'] },
    { when: '1 wk after attack', dayOffset: 7, what: 'Follow-up after any attack', why: 'Attacks predict attacks; step up and fix risk factors.', src: ['gina26'] },
    { when: '1–3 mo', dayOffset: 60, what: 'Control (4 questions), reliever use', why: 'Review response after any change.', src: ['gina26'] },
    { when: '2–3 mo stable', dayOffset: 90, what: 'Step-down: cut ICS 25–50%', why: 'Lowest dose that keeps control; never stop ICS in adults.', src: ['gina26'] },
    { when: 'Yearly', dayOffset: 365, what: 'Spirometry, vaccines', why: 'Track lung function.', src: ['gina26'] },
  ],
  admit: ['Talks in words, agitated, drowsy or confused', 'SpO₂ <90%, PEF <50% after treatment', 'Silent chest or rising CO₂', 'Prior intubation, recent admission, heavy SABA use'],
  pitfalls: [
    { text: 'Prescribing a SABA inhaler alone, at any age ≥6, even for mild asthma.', src: ['gina26'] },
    { text: 'Stepping up before checking technique and adherence.', src: ['gina26'] },
    { text: 'Using salmeterol-based ICS-LABA as a reliever: only formoterol has rapid onset.', src: ['gina26'] },
    { text: 'Repeated oral steroid bursts without asking about step 5 referral (cumulative harm from ~500–1000 mg prednisone lifetime).', src: ['gina26'] },
  ],
  sim: 'asthma',
  simTitle: 'Control check and GINA step navigator',
  src: ['gina26', 'gina25tbl'],
};
