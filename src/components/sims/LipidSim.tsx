import { useState } from 'react';
import { Segmented, Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { SimFrame } from './SimFrame';
import { cn } from '@/lib/utils';
import { lipidGoal, type Cac } from '@/lib/clinical';

type Statin = 'none' | 'mod' | 'high';

// Average LDL reductions used for the projection (approximate, from guideline tables and outcome trials).
const EFFECT = { mod: 0.6, high: 0.5, eze: 0.77, bemp: 0.8, pcsk9: 0.41, incl: 0.5 };


export default function LipidSim() {
  const [ldl0, setLdl0] = useState(150);
  const [ascvd, setAscvd] = useState(true);
  const [vhigh, setVhigh] = useState(true);
  const [fh, setFh] = useState(false);
  const [dm, setDm] = useState(false);
  const [dmHigh, setDmHigh] = useState(false);
  const [ldl190, setLdl190] = useState(false);
  const [prevent, setPrevent] = useState(8);
  const [cac, setCac] = useState<Cac>('na');
  const [statin, setStatin] = useState<Statin>('high');
  const [eze, setEze] = useState(false);
  const [bemp, setBemp] = useState(false);
  const [mab, setMab] = useState<'none' | 'pcsk9' | 'incl'>('none');

  const g = lipidGoal({ ascvd, ascvdVhigh: vhigh, ldl190: ldl190 || ldl0 >= 190, ldl190High: fh, dm, dmHigh, prevent, cac });
  const steps: { name: string; f: number }[] = [];
  if (statin !== 'none') steps.push({ name: statin === 'high' ? 'High-intensity statin' : 'Moderate statin', f: EFFECT[statin] });
  if (eze) steps.push({ name: 'Ezetimibe', f: EFFECT.eze });
  if (bemp) steps.push({ name: 'Bempedoic acid', f: EFFECT.bemp });
  if (mab !== 'none') steps.push({ name: mab === 'pcsk9' ? 'PCSK9 mAb' : 'Inclisiran', f: EFFECT[mab] });
  let cur = ldl0;
  const bars = [{ name: 'Baseline', v: ldl0 }, ...steps.map((s) => ({ name: s.name, v: (cur = Math.round(cur * s.f)) }))];
  const final = bars[bars.length - 1].v;
  const max = Math.max(ldl0, 200);
  const atGoal = g.goal === null || final < g.goal;

  return (
    <SimFrame
      inputs={<>
        <Slider label="Untreated LDL-C" value={ldl0} min={70} max={300} step={5} unit=" mg/dL" onChange={setLdl0} />
        <Toggle label="ASCVD (MI, stroke, PAD, revascularization)" on={ascvd} onChange={setAscvd} />
        {ascvd && <Toggle label="…very high risk (repeat events, or one event plus several high-risk conditions) or CKD" on={vhigh} onChange={setVhigh} />}
        {!ascvd && <>
          <Toggle label="Diabetes, age 40–75" on={dm} onChange={setDm} />
          {dm && <Toggle label="…plus other risk factors or target organ damage" on={dmHigh} onChange={setDmHigh} />}
          <Toggle label="LDL ≥190 / familial hypercholesterolemia" on={ldl190 || ldl0 >= 190} onChange={setLdl190} />
          {(ldl190 || ldl0 >= 190) && <Toggle label="…plus genetic FH or any ASCVD risk factor" on={fh} onChange={setFh} />}
          <Slider label="PREVENT 10-year ASCVD risk" value={prevent} min={0} max={30} step={0.5} unit="%" onChange={setPrevent} hint="Bands: <3 low · 3–<5 borderline · 5–<10 intermediate · ≥10 high" />
          <Segmented label="Coronary calcium (CAC)" value={cac} onChange={setCac} options={[{ v: 'na', l: 'Not done' }, { v: '0', l: '0' }, { v: '1-99', l: '1–99' }, { v: '100-999', l: '100–999' }, { v: '1000+', l: '≥1000' }]} />
        </>}
        <div className="border-t pt-3 text-sm font-semibold">Build the regimen</div>
        <Segmented value={statin} onChange={setStatin} options={[{ v: 'none', l: 'No statin' }, { v: 'mod', l: 'Moderate' }, { v: 'high', l: 'High-intensity' }]} />
        <Toggle label="+ Ezetimibe 10 mg" on={eze} onChange={setEze} />
        <Toggle label="+ Bempedoic acid 180 mg" on={bemp} onChange={setBemp} />
        <Segmented value={mab} onChange={setMab} options={[{ v: 'none', l: 'No injectable' }, { v: 'pcsk9', l: 'PCSK9 mAb' }, { v: 'incl', l: 'Inclisiran' }]} />
      </>}
      output={<>
        <div className="rounded-xl border p-3">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Goal</div>
          <div className="text-lg font-bold">{g.goal ? `LDL < ${g.goal} mg/dL` : 'No LDL drug goal'}</div>
          <div className="text-sm text-muted-foreground">{g.why}</div>
        </div>
        <div className="relative rounded-xl border p-3" aria-label="Projected LDL after each step">
          <div className="relative h-56">
            {g.goal && (
              <div className="absolute inset-x-0 border-t-2 border-dashed border-emerald-500" style={{ bottom: `${(g.goal / max) * 100}%` }}>
                <span className="absolute -top-5 right-0 rounded bg-emerald-500 px-1.5 text-[10px] font-bold text-white">goal {g.goal}</span>
              </div>
            )}
            <div className="flex h-full items-end gap-2">
              {bars.map((b, i) => (
                <div key={b.name} className="flex h-full flex-1 flex-col items-center justify-end">
                  <span className="mb-1 text-xs font-bold tabular-nums">{b.v}</span>
                  <div
                    className={cn('w-full rounded-t-lg transition-all duration-500', i === 0 ? 'bg-muted-foreground/40' : g.goal && b.v < g.goal ? 'bg-emerald-500' : 'bg-sky-500')}
                    style={{ height: `${(b.v / max) * 100}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-1 flex gap-2">
            {bars.map((b) => <span key={b.name} className="flex-1 text-center text-[10px] leading-tight text-muted-foreground">{b.name}</span>)}
          </div>
        </div>
        <Verdict tone={atGoal ? 'ok' : 'warn'} title={atGoal ? (g.goal ? `At goal: ${final} mg/dL` : 'Lifestyle; reassess risk') : `Not at goal: ${final} vs <${g.goal}`}>
          {!atGoal && 'Max the statin first, then add ezetimibe, bempedoic acid or a PCSK9 antibody, chosen by the gap, cost and preference.'}
        </Verdict>
        <p className="text-xs text-muted-foreground">Projection uses average trial reductions: moderate statin ~40%, high ~50%, ezetimibe ~23%, bempedoic acid ~20%, PCSK9 mAb ~59%, inclisiran ~50%. Individual response varies; recheck lipids within 12 weeks.</p>
      </>}
    />
  );
}
