// Content integrity checks. Run: npm run check
import { TOPICS, TOPIC } from '../src/content/topics';
import { QUESTIONS } from '../src/content/questions';
import { CASES } from '../src/content/cases';
import { SOURCES, SRC } from '../src/content/sources';
import { classify, lipidGoal, efClass, hfGates, goldGroup, gIdx, aIdx, mmiDose, boneTier } from '../src/lib/clinical';

const errs: string[] = [];
const bad = (m: string) => errs.push(m);
const srcOk = (ids: string[] | undefined, where: string) => {
  if (!ids || !ids.length) bad(`${where}: no source`);
  ids?.forEach((s) => { if (!SRC[s]) bad(`${where}: unknown source "${s}"`); });
};

const ids = new Set<string>();
for (const s of SOURCES) { if (ids.has(s.id)) bad(`duplicate source ${s.id}`); ids.add(s.id); if (!/^https:\/\//.test(s.url)) bad(`source ${s.id} url not https`); }

for (const t of TOPICS) {
  srcOk(t.src, `${t.id}`);
  const names = new Set(t.drugs.map((d) => d.name));
  t.drugs.forEach((d) => srcOk(d.src, `${t.id} drug ${d.name}`));
  t.ladder.forEach((r) => {
    r.drugs?.forEach((n) => { if (!names.has(n)) bad(`${t.id} rung ${r.id}: drug "${n}" not in drug list`); });
  });
  t.monitoring.forEach((m, i) => { if (i && m.dayOffset < t.monitoring[i - 1].dayOffset) bad(`${t.id} monitoring out of order at ${m.when}`); m.src && srcOk(m.src, `${t.id} monitor ${m.when}`); });
}
const qids = new Set<string>();
for (const q of QUESTIONS) {
  if (qids.has(q.id)) bad(`duplicate question ${q.id}`); qids.add(q.id);
  if (!TOPIC[q.topic]) bad(`question ${q.id}: unknown topic ${q.topic}`);
  if (q.answer < 0 || q.answer >= q.choices.length) bad(`question ${q.id}: answer index out of range`);
  if (new Set(q.choices).size !== q.choices.length) bad(`question ${q.id}: duplicate choices`);
  srcOk(q.src, `question ${q.id}`);
}
for (const c of CASES) {
  if (!TOPIC[c.topic]) bad(`case ${c.id}: unknown topic`);
  srcOk(c.src, `case ${c.id}`);
  c.steps.forEach((s, i) => { const good = s.choices.filter((x) => x.correct).length; if (good !== 1) bad(`case ${c.id} step ${i + 1}: ${good} correct choices`); });
}

// Logic spot checks (expected values from the cited guidelines)
const eq = (got: unknown, want: unknown, m: string) => { if (JSON.stringify(got) !== JSON.stringify(want)) bad(`${m}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
eq(classify(118, 78), 'Normal', 'BP 118/78');
eq(classify(125, 78), 'Elevated', 'BP 125/78');
eq(classify(128, 82), 'Stage 1', 'BP 128/82');
eq(classify(142, 85), 'Stage 2', 'BP 142/85');
eq(efClass(40).k, 'HFrEF', 'EF 40'); eq(efClass(45).k, 'HFmrEF', 'EF 45'); eq(efClass(50).k, 'HFpEF', 'EF 50');
eq(goldGroup(0, 0, 8, 1), 'A', 'GOLD A'); eq(goldGroup(0, 0, 12, 1), 'B', 'GOLD B (CAT 12)'); eq(goldGroup(0, 0, 5, 2), 'B', 'GOLD B (mMRC 2)');
eq(goldGroup(1, 0, 8, 1), 'E', 'GOLD 2027 E (1 moderate)'); eq(goldGroup(0, 1, 5, 0), 'E', 'GOLD E (1 hospitalised)');
eq(gIdx(95), 0, 'G1'); eq(gIdx(60), 1, 'G2 at 60'); eq(gIdx(59), 2, 'G3a'); eq(gIdx(44), 3, 'G3b'); eq(gIdx(29), 4, 'G4'); eq(gIdx(10), 5, 'G5');
eq(aIdx(20), 0, 'A1'); eq(aIdx(30), 1, 'A2 at 30'); eq(aIdx(300), 1, 'A2 at 300'); eq(aIdx(301), 2, 'A3');
const base = { ascvd: false, ldl190: false, dm: false, dmHigh: false, prevent: 2, cac: 'na' as const };
eq(lipidGoal({ ...base, ascvd: true }).goal, 70, 'lipids ASCVD'); eq(lipidGoal({ ...base, ascvd: true, ascvdVhigh: true }).goal, 55, 'lipids ASCVD very high'); eq(lipidGoal({ ...base, ldl190: true }).goal, 100, 'lipids LDL 190'); eq(lipidGoal({ ...base, ldl190: true, ldl190High: true }).goal, 70, 'lipids LDL 190 + FH'); eq(lipidGoal({ ...base, prevent: 12 }).goal, 70, 'lipids PREVENT 12%');
eq(lipidGoal({ ...base, prevent: 6 }).goal, 100, 'lipids PREVENT 6%'); eq(lipidGoal(base).goal, null, 'lipids low risk');
eq(mmiDose(1.2), '5–10 mg/day', 'MMI 1.2x'); eq(mmiDose(1.8), '10–20 mg/day', 'MMI 1.8x'); eq(mmiDose(2.5), '30–40 mg/day', 'MMI 2.5x');
const bone = { t: -1.5, hipVert: false, recent: false, multiple: false, mof: 10, hip: 1 };
eq(boneTier(bone), 'osteopenia', 'bone osteopenia'); eq(boneTier({ ...bone, t: -2.6 }), 'high', 'bone T -2.6'); eq(boneTier({ ...bone, hip: 3.2 }), 'high', 'bone FRAX hip 3.2');
eq(boneTier({ ...bone, t: -3.1 }), 'very', 'bone T -3.1'); eq(boneTier({ ...bone, hipVert: true, recent: true }), 'very', 'bone recent fracture');
eq(hfGates({ ef: 30, sbp: 110, hr: 70, k: 4.5, egfr: 50, wet: false, obese: false, onAcei: false }).map((g) => g.tone), ['on', 'on', 'on', 'on', 'off'], 'HFrEF gates stable');
eq(hfGates({ ef: 30, sbp: 110, hr: 70, k: 5.2, egfr: 50, wet: false, obese: false, onAcei: false }).find((g) => g.name === 'MRA')?.tone, 'off', 'MRA K 5.2');

console.log(`${TOPICS.length} topics, ${TOPICS.reduce((a, t) => a + t.drugs.length, 0)} drugs, ${QUESTIONS.length} questions, ${CASES.length} cases, ${SOURCES.length} sources`);
if (errs.length) { console.error(errs.map((e) => '✗ ' + e).join('\n')); process.exit(1); }
console.log('✓ all content checks passed');
