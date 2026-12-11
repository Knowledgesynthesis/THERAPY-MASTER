// Pure decision logic shared by the simulators and checked by scripts/check-content.mjs.

export type BpCat = 'Normal' | 'Elevated' | 'Stage 1' | 'Stage 2';
export type Cac = 'na' | '0' | '1-99' | '100-999' | '1000+';
export type Gate = { name: string; tone: 'on' | 'warn' | 'off'; note: string };

export function classify(s: number, d: number): BpCat {
  if (s >= 140 || d >= 90) return 'Stage 2';
  if (s >= 130 || d >= 80) return 'Stage 1';
  if (s >= 120) return 'Elevated';
  return 'Normal';
}


export function lipidGoal(o: { ascvd: boolean; ascvdVhigh?: boolean; ldl190: boolean; ldl190High?: boolean; dm: boolean; dmHigh: boolean; prevent: number; cac: Cac }) {
  if (o.ascvd) return o.ascvdVhigh
    ? { goal: 55, why: 'ASCVD at very high risk, or with CKD: goal <55 mg/dL' }
    : { goal: 70, why: 'ASCVD, not very high risk: goal <70 mg/dL (<55 optional)' };
  if (o.ldl190 && (o.ldl190High || o.cac === '1-99' || o.cac === '100-999' || o.cac === '1000+')) return { goal: o.cac === '1000+' ? 55 : 70, why: 'LDL ≥190 with FH, ASCVD risk factors or plaque: goal <70' + (o.cac === '1000+' ? '; CAC ≥1000: <55' : '') };
  if (o.cac === '1000+') return { goal: 55, why: 'CAC ≥1000: goal <55' };
  if (o.cac === '100-999') return { goal: 70, why: 'CAC 100–999: goal <70 (300–999: <55 optional)' };
  if (o.dm && o.dmHigh) return { goal: 70, why: 'Diabetes with higher risk: <70 (ADA)' };
  if (o.prevent >= 10) return { goal: 70, why: 'PREVENT ≥10% (high): goal <70' };
  if (o.ldl190) return { goal: 100, why: 'LDL ≥190 without FH, risk factors or plaque: maximally tolerated statin, goal <100' };
  if (o.dm) return { goal: 100, why: 'Diabetes age 40–75: goal <100' };
  if (o.cac === '1-99') return { goal: 100, why: 'CAC 1–99: goal <100' };
  if (o.prevent >= 5) return { goal: 100, why: 'PREVENT 5–<10% (intermediate): goal <100' };
  if (o.prevent >= 3) return { goal: 100, why: 'PREVENT 3–<5% (borderline): consider therapy; goal <100 if treated' };
  return { goal: null as number | null, why: 'PREVENT <3% (low): lifestyle; no drug goal' + (o.cac === '0' ? '. CAC 0 supports waiting.' : '') };
}


export function efClass(ef: number) {
  if (ef <= 40) return { k: 'HFrEF', c: 'rgb(244 63 94)' };
  if (ef < 50) return { k: 'HFmrEF', c: 'rgb(245 158 11)' };
  return { k: 'HFpEF', c: 'rgb(16 185 129)' };
}


export function hfGates(v: { ef: number; sbp: number; hr: number; k: number; egfr: number; wet: boolean; obese: boolean; onAcei: boolean }): Gate[] {
  const g: Gate[] = [];
  const sglt2: Gate = v.egfr < 20
    ? { name: 'SGLT2i', tone: 'off', note: 'eGFR <20: do not start.' }
    : { name: 'SGLT2i', tone: 'on', note: `Dapagliflozin or empagliflozin 10 mg${v.egfr < 25 ? ' (empagliflozin; dapagliflozin not started <25)' : ''}. No titration; may need less loop diuretic.` };
  if (v.ef <= 40) {
    g.push(
      v.sbp < 90 ? { name: 'ARNI', tone: 'off', note: 'SBP <90: hold; look for hypoperfusion.' }
        : { name: 'ARNI', tone: v.sbp < 100 ? 'warn' : 'on', note: `${v.sbp < 100 || v.egfr < 30 || !v.onAcei ? 'Start 24/26 mg BID' : 'Start 49/51 mg BID'} → target 97/103.${v.onAcei ? ' Stop ACEi 36 h before.' : ''}` },
      v.wet ? { name: 'Beta-blocker', tone: 'warn', note: 'Congested: decongest first, then start low.' }
        : v.hr < 60 || v.sbp < 90 ? { name: 'Beta-blocker', tone: 'off', note: `${v.hr < 60 ? 'HR <60' : 'SBP <90'}: do not start now.` }
        : { name: 'Beta-blocker', tone: 'on', note: 'Carvedilol 3.125 mg BID, metoprolol succinate 12.5–25 mg or bisoprolol 1.25 mg.' },
      v.egfr <= 30 || v.k > 5.0 ? { name: 'MRA', tone: 'off', note: `${v.k > 5.0 ? 'K >5.0' : 'eGFR ≤30'}: do not start spironolactone/eplerenone.` }
        : { name: 'MRA', tone: 'on', note: `${v.egfr <= 50 ? 'Spironolactone 25 mg every other day (eGFR 30–50)' : 'Spironolactone 25 mg daily (or eplerenone 25 mg)'}. K + creatinine within 1 week, again at 1 month, then regularly.` },
      sglt2,
    );
  } else {
    g.push(sglt2);
    g.push(v.obese ? { name: 'GLP-1 RA / tirzepatide', tone: 'on', note: 'Obesity + HFpEF: semaglutide or tirzepatide (class 1, CKM 2026).' } : { name: 'GLP-1 RA / tirzepatide', tone: 'off', note: 'Indicated when obesity is present.' });
    g.push(v.egfr < 25 || v.k > 5.0 ? { name: 'Finerenone', tone: 'off', note: `${v.k > 5.0 ? 'K >5.0' : 'eGFR <25'}: do not start.` } : { name: 'Finerenone', tone: 'on', note: `${v.egfr < 60 ? '10 → 20 mg' : '20 → 40 mg'} daily (FINEARTS-HF). Not with spironolactone.` });
  }
  g.push(v.wet ? { name: 'Loop diuretic', tone: 'on', note: 'Furosemide or torsemide to euvolemia; daily weights.' } : { name: 'Loop diuretic', tone: 'off', note: 'Only for congestion.' });
  return g;
}


export function goldGroup(exac: number, hosp: number, cat: number, mmrc: number): 'A' | 'B' | 'E' {
  if (exac + hosp >= 1) return 'E';
  return cat >= 10 || mmrc >= 2 ? 'B' : 'A';
}


/** KDIGO G category index 0–5 (G1…G5, with G3a/G3b). */
export const gIdx = (e: number) => [90, 60, 45, 30, 15, 0].findIndex((lo) => e >= lo);


export const aIdx = (u: number) => (u < 30 ? 0 : u <= 300 ? 1 : 2);


export function mmiDose(x: number) {
  if (x < 1) return 'FT4 normal: methimazole not needed for FT4 (check T3)';
  if (x <= 1.5) return '5–10 mg/day';
  if (x <= 2) return '10–20 mg/day';
  return '30–40 mg/day';
}


export function boneTier(o: { t: number; hipVert: boolean; recent: boolean; multiple: boolean; mof: number; hip: number }) {
  const treat = o.hipVert || o.t <= -2.5 || (o.t < -1 && (o.mof >= 20 || o.hip >= 3));
  const vhigh = treat && (o.recent || o.multiple || o.t < -3.0 || o.mof > 30 || o.hip > 4.5);
  return vhigh ? 'very' : treat ? 'high' : o.t < -1 ? 'osteopenia' : 'normal';
}

