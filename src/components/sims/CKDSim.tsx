import { useState } from 'react';
import { Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { SimFrame, Step } from './SimFrame';
import { cn } from '@/lib/utils';
import { gIdx, aIdx } from '@/lib/clinical';

const G = [
  { k: 'G1', r: '≥90', lo: 90 },
  { k: 'G2', r: '60–89', lo: 60 },
  { k: 'G3a', r: '45–59', lo: 45 },
  { k: 'G3b', r: '30–44', lo: 30 },
  { k: 'G4', r: '15–29', lo: 15 },
  { k: 'G5', r: '<15', lo: 0 },
];
const A = [ { k: 'A1', r: '<30' }, { k: 'A2', r: '30–300' }, { k: 'A3', r: '>300' } ];
// KDIGO prognosis colors: 0 green (low), 1 yellow (moderate), 2 orange (high), 3 red (very high)
const RISK = [ [0, 1, 2], [0, 1, 2], [1, 2, 3], [2, 3, 3], [3, 3, 3], [3, 3, 3] ];
const RC = ['bg-emerald-500/70', 'bg-yellow-400/80', 'bg-orange-500/80', 'bg-rose-600/80'];
const RL = ['Low', 'Moderate', 'High', 'Very high'];


export default function CKDSim() {
  const [egfr, setEgfr] = useState(42);
  const [uacr, setUacr] = useState(250);
  const [dm, setDm] = useState(true);
  const [hf, setHf] = useState(false);
  const [k, setK] = useState(4.6);
  const [age, setAge] = useState(60);
  const [cr0, setCr0] = useState(1.4);
  const [cr1, setCr1] = useState(1.6);

  const gi = gIdx(egfr);
  const ai = aIdx(uacr);
  const risk = RISK[gi][ai];
  const ckd = egfr < 60 || uacr >= 30;
  const rise = Math.round(((cr1 - cr0) / cr0) * 100);

  const rasi = (ai === 2) || (ai >= 1 && dm);
  const sglt2 = egfr >= 20 && (dm || uacr >= 200 || hf);
  const sglt2maybe = egfr >= 20 && egfr <= 45 && !sglt2 && ckd;
  const fin = dm && egfr >= 25 && k <= 5.0 && uacr >= 30;
  const statin = age >= 50 && egfr < 60;
  const refer = egfr < 30 || uacr >= 300;

  return (
    <SimFrame
      inputs={<>
        <Slider label="eGFR" value={egfr} min={5} max={120} onChange={setEgfr} />
        <Slider label="UACR" value={uacr} min={0} max={2000} step={10} unit=" mg/g" onChange={setUacr} />
        <Toggle label="Type 2 diabetes" on={dm} onChange={setDm} />
        <Toggle label="Heart failure" on={hf} onChange={setHf} />
        <Slider label="Potassium" value={k} min={3.0} max={6.5} step={0.1} onChange={setK} />
        <Slider label="Age" value={age} min={18} max={90} onChange={setAge} />
      </>}
      output={<>
        <div className="overflow-x-auto rounded-xl border p-2">
          <table className="w-full border-separate border-spacing-1 text-center text-xs">
            <thead>
              <tr><th />{A.map((a) => <th key={a.k} className="font-semibold">{a.k}<div className="font-normal text-muted-foreground">{a.r}</div></th>)}</tr>
            </thead>
            <tbody>
              {G.map((g, i) => (
                <tr key={g.k}>
                  <th className="whitespace-nowrap pr-1 text-left font-semibold">{g.k} <span className="font-normal text-muted-foreground">{g.r}</span></th>
                  {A.map((a, j) => (
                    <td key={a.k}>
                      <button
                        type="button"
                        aria-label={`${g.k} ${a.k}: ${RL[RISK[i][j]]} risk`}
                        onClick={() => { setEgfr(i === 5 ? 10 : g.lo + (i === 0 ? 5 : 7)); setUacr(j === 0 ? 10 : j === 1 ? 150 : 600); }}
                        className={cn('h-9 w-full rounded-md transition-all', RC[RISK[i][j]], i === gi && j === ai ? 'scale-110 ring-4 ring-foreground/70' : 'opacity-60 hover:opacity-100')}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-1 text-center text-sm font-semibold">{ckd ? `${G[gi].k} ${A[ai].k}: ${RL[risk]} risk` : 'Not CKD unless other kidney damage markers'}</div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <Step n={1} title="ACEi or ARB" tone={rasi ? 'on' : 'off'}>{rasi ? 'Max tolerated dose; continue unless creatinine rises >30% in 4 weeks.' : 'For A3, or A2 with diabetes (also treat BP).'}</Step>
          <Step n={2} title="SGLT2 inhibitor" tone={sglt2 ? 'on' : sglt2maybe ? 'warn' : 'off'}>{sglt2 ? '10 mg daily (1A).' : sglt2maybe ? 'eGFR 20–45 with UACR <200: reasonable (2B).' : egfr < 20 ? 'eGFR <20: do not start.' : 'Not indicated by these numbers.'}</Step>
          <Step n={3} title="Finerenone" tone={fin ? 'on' : 'off'}>{fin ? `${egfr >= 60 ? '20' : '10'} mg daily; K at 4 weeks.` : 'T2D, eGFR ≥25, K ≤5.0, UACR ≥30 on max RASi.'}</Step>
          <Step n={4} title="GLP-1 RA" tone={dm && ckd ? 'on' : 'off'}>{dm && ckd ? 'Semaglutide 1 mg weekly (FLOW).' : 'For T2D with CKD.'}</Step>
          <Step n={5} title="Statin" tone={statin ? 'on' : 'off'}>{statin ? 'Age ≥50 with eGFR <60 (1A).' : 'Age ≥50 with eGFR <60, or 18–49 with risk.'}</Step>
          <Step n={6} title="Nephrology referral" tone={refer ? 'warn' : 'off'}>{refer ? 'eGFR <30 or UACR ≥300.' : 'Also: KFRE 5-y ≥3–5%, fast decline, hematuria with casts.'}</Step>
        </div>
        <div className="rounded-xl border p-3">
          <div className="mb-1 font-semibold">Creatinine bump after RASi or SGLT2i</div>
          <div className="grid grid-cols-2 gap-3">
            <Slider label="Before" value={cr0} min={0.5} max={4} step={0.1} unit=" mg/dL" onChange={setCr0} />
            <Slider label="2–4 weeks after" value={cr1} min={0.5} max={5} step={0.1} unit=" mg/dL" onChange={setCr1} />
          </div>
          <Verdict tone={rise > 30 ? 'stop' : rise > 0 ? 'ok' : 'info'} title={`${rise > 0 ? '+' : ''}${rise}%: ${rise > 30 ? 'look for a cause' : 'expected, keep the drug'}`}>
            {rise > 30 ? 'Check volume, NSAIDs, renal artery stenosis; reduce dose and recheck.' : 'Hemodynamic dip; long-term kidney benefit is preserved.'}
          </Verdict>
        </div>
      </>}
    />
  );
}
