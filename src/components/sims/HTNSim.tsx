import { useState } from 'react';
import { Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { SimFrame, Step } from './SimFrame';
import { classify } from '@/lib/clinical';


const W = 300, H = 220;
const sx = (s: number) => ((s - 100) / 100) * W; // 100–200
const dy = (d: number) => H - ((d - 50) / 80) * H; // 50–130

export default function HTNSim() {
  const [sbp, setSbp] = useState(148);
  const [dbp, setDbp] = useState(92);
  const [high, setHigh] = useState(false);
  const [prevent, setPrevent] = useState(5);
  const [damage, setDamage] = useState(false);

  const cat = classify(sbp, dbp);
  const severe = sbp > 180 || dbp > 120;
  const highRisk = high || prevent >= 7.5;

  let tone: 'ok' | 'warn' | 'stop' | 'info' = 'ok';
  let title = '';
  let body = '';
  if (severe && damage) { tone = 'stop'; title = 'Hypertensive emergency → ED'; body = 'Acute organ damage: IV therapy in monitored setting.'; }
  else if (cat === 'Stage 2') { tone = 'stop'; title = 'Two drugs now, one pill'; body = 'ACEi/ARB + DHP-CCB or thiazide-type as a single-pill combination. Recheck in about a month.' + (severe ? ' Severe but no acute damage: outpatient, do not rush to ED.' : ''); }
  else if (cat === 'Stage 1' && highRisk) { tone = 'warn'; title = 'Lifestyle + one first-line drug'; body = 'CVD, diabetes, CKD or PREVENT ≥7.5% → treat at ≥130/80.'; }
  else if (cat === 'Stage 1') { tone = 'info'; title = 'Lifestyle for 3–6 months'; body = 'PREVENT <7.5% and no CVD/DM/CKD. Start a drug if still ≥130/80.'; }
  else if (cat === 'Elevated') { tone = 'info'; title = 'Lifestyle, recheck in 3–6 months'; body = 'Sodium, DASH diet, activity, weight, alcohol.'; }
  else { tone = 'ok'; title = 'Normal: recheck yearly'; }

  const zones = [
    { s0: 100, s1: 200, d0: 50, d1: 130, c: 'rgb(244 63 94 / .18)' }, // stage 2 background
    { s0: 100, s1: 140, d0: 50, d1: 90, c: 'rgb(249 115 22 / .22)' }, // stage 1
    { s0: 100, s1: 130, d0: 50, d1: 80, c: 'rgb(234 179 8 / .25)' }, // elevated
    { s0: 100, s1: 120, d0: 50, d1: 80, c: 'rgb(16 185 129 / .28)' }, // normal
  ];

  return (
    <SimFrame
      inputs={<>
        <Slider label="Systolic" value={sbp} min={100} max={200} unit=" mmHg" onChange={setSbp} accent="rgb(244 63 94)" />
        <Slider label="Diastolic" value={dbp} min={50} max={130} unit=" mmHg" onChange={setDbp} accent="rgb(59 130 246)" />
        <Toggle label="CVD, diabetes or CKD" on={high} onChange={setHigh} />
        <Slider label="PREVENT 10-year CVD risk" value={prevent} min={0} max={30} step={0.5} unit="%" onChange={setPrevent} hint="Threshold 7.5% (2025)" />
        <Toggle label="New organ damage (chest pain, neuro, AKI, pulmonary edema)" on={damage} onChange={setDamage} />
      </>}
      output={<>
        <svg viewBox={`-34 -8 ${W + 44} ${H + 40}`} className="w-full" role="img" aria-label={`BP ${sbp}/${dbp}: ${cat}`}>
          {zones.map((z, i) => (
            <rect key={i} x={sx(z.s0)} y={dy(z.d1)} width={sx(z.s1) - sx(z.s0)} height={dy(z.d0) - dy(z.d1)} fill={z.c} />
          ))}
          <line x1={sx(180)} y1={0} x2={sx(180)} y2={H} stroke="rgb(244 63 94)" strokeDasharray="4 3" />
          <line x1={0} y1={dy(120)} x2={W} y2={dy(120)} stroke="rgb(244 63 94)" strokeDasharray="4 3" />
          <line x1={sx(130)} y1={dy(80)} x2={sx(130)} y2={H} stroke="currentColor" strokeOpacity=".5" strokeWidth={1.5} />
          <text x={sx(131)} y={H - 4} fontSize={9} fill="currentColor" opacity={0.7}>goal &lt;130/80</text>
          <text x={sx(102)} y={dy(52)} fontSize={10} fill="currentColor">Normal</text>
          <text x={sx(121)} y={dy(76)} fontSize={9} fill="currentColor" transform={`rotate(-90 ${sx(121)} ${dy(76)})`}>Elevated</text>
          <text x={sx(131)} y={dy(85)} fontSize={10} fill="currentColor">Stage 1</text>
          <text x={sx(150)} y={dy(100)} fontSize={11} fill="currentColor">Stage 2</text>
          <text x={sx(182)} y={dy(126)} fontSize={9} fill="rgb(244 63 94)">severe</text>
          {[100, 120, 140, 160, 180, 200].map((s) => <text key={s} x={sx(s)} y={H + 14} fontSize={9} textAnchor="middle" fill="currentColor" opacity={0.6}>{s}</text>)}
          {[60, 80, 100, 120].map((d) => <text key={d} x={-6} y={dy(d) + 3} fontSize={9} textAnchor="end" fill="currentColor" opacity={0.6}>{d}</text>)}
          <text x={W / 2} y={H + 28} fontSize={10} textAnchor="middle" fill="currentColor">Systolic →</text>
          <circle cx={sx(sbp)} cy={dy(dbp)} r={8} fill="hsl(var(--primary))" stroke="white" strokeWidth={2} style={{ transition: 'all 300ms ease' }} />
        </svg>
        <div className="flex items-center justify-between rounded-xl bg-muted/50 px-3 py-2">
          <span className="text-2xl font-bold tabular-nums">{sbp}/{dbp}</span>
          <span className="rounded-full bg-background px-3 py-1 text-sm font-semibold shadow-sm">{cat}{severe ? ' · severe' : ''}</span>
        </div>
        <Verdict tone={tone} title={title}>{body}</Verdict>
        <Step title="Category uses the higher of the two">Elevated 120–129/&lt;80 · Stage 1 130–139 or 80–89 · Stage 2 ≥140 or ≥90.</Step>
      </>}
    />
  );
}
