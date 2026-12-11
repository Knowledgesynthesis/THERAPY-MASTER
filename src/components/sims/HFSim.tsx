import { useState } from 'react';
import { Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { SimFrame, Step } from './SimFrame';
import { efClass, hfGates } from '@/lib/clinical';




export default function HFSim() {
  const [ef, setEf] = useState(30);
  const [sbp, setSbp] = useState(112);
  const [hr, setHr] = useState(84);
  const [k, setK] = useState(4.4);
  const [egfr, setEgfr] = useState(55);
  const [wet, setWet] = useState(false);
  const [obese, setObese] = useState(false);
  const [onAcei, setOnAcei] = useState(false);
  const [qrs, setQrs] = useState(110);
  const [lbbb, setLbbb] = useState(false);
  const [gdmt3, setGdmt3] = useState(false);

  const cls = efClass(ef);
  const gates = hfGates({ ef, sbp, hr, k, egfr, wet, obese, onAcei });
  const icd = ef <= 35 && gdmt3;
  const crt = icd && lbbb && qrs >= 150;

  return (
    <SimFrame
      inputs={<>
        <Slider label="Ejection fraction" value={ef} min={10} max={70} unit="%" onChange={setEf} accent={cls.c} />
        <div className="relative h-3 overflow-hidden rounded-full">
          <div className="absolute inset-y-0 left-0 bg-rose-500" style={{ width: `${(40 - 10) / 60 * 100}%` }} />
          <div className="absolute inset-y-0 bg-amber-500" style={{ left: `${30 / 60 * 100}%`, width: `${10 / 60 * 100}%` }} />
          <div className="absolute inset-y-0 right-0 bg-emerald-500" style={{ width: `${20 / 60 * 100}%` }} />
          <div className="absolute -top-0.5 h-4 w-1 rounded bg-foreground transition-all" style={{ left: `${(ef - 10) / 60 * 100}%` }} />
        </div>
        <Slider label="Systolic BP" value={sbp} min={70} max={170} unit=" mmHg" onChange={setSbp} />
        <Slider label="Heart rate" value={hr} min={40} max={130} unit=" bpm" onChange={setHr} />
        <Slider label="Potassium" value={k} min={3.0} max={6.5} step={0.1} unit=" mEq/L" onChange={setK} />
        <Slider label="eGFR" value={egfr} min={10} max={110} onChange={setEgfr} />
        <Toggle label="Congested (edema, orthopnea)" on={wet} onChange={setWet} />
        {ef <= 40 ? <Toggle label="Currently on an ACE inhibitor" on={onAcei} onChange={setOnAcei} /> : <Toggle label="Obesity (BMI ≥30)" on={obese} onChange={setObese} />}
      </>}
      output={<>
        <div className="flex items-center justify-between rounded-xl border p-3" style={{ borderColor: cls.c }}>
          <div>
            <div className="text-xs font-semibold uppercase text-muted-foreground">Phenotype</div>
            <div className="text-xl font-bold" style={{ color: cls.c }}>{cls.k}</div>
          </div>
          <div className="text-right text-sm text-muted-foreground">{ef <= 40 ? 'Four pillars, all within weeks' : 'SGLT2i for all; add by phenotype'}</div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {gates.map((g, i) => <Step key={g.name} n={i + 1} title={g.name} tone={g.tone}>{g.note}</Step>)}
        </div>
        {ef <= 40 && (
          <div className="space-y-2 rounded-xl border p-3">
            <div className="font-semibold">Device check</div>
            <Toggle label="≥3 months on optimized GDMT, NYHA II–III, life expectancy ≥1 year" on={gdmt3} onChange={setGdmt3} />
            <Slider label="QRS duration" value={qrs} min={80} max={200} unit=" ms" onChange={setQrs} />
            <Toggle label="LBBB morphology" on={lbbb} onChange={setLbbb} />
            <Verdict tone={crt ? 'stop' : icd ? 'warn' : 'info'} title={crt ? 'CRT-D referral' : icd ? 'ICD referral' : ef <= 35 ? 'Optimize GDMT, repeat echo' : 'No device indication'}>
              {crt ? 'EF ≤35%, LBBB, QRS ≥150 ms on GDMT.' : icd ? 'EF ≤35% on GDMT (≥40 days after MI).' : ef <= 35 ? 'Reassess EF after ~3 months of target doses.' : 'EF >35%.'}
            </Verdict>
          </div>
        )}
      </>}
    />
  );
}
