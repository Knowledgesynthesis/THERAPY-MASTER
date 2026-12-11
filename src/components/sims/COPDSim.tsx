import { useState } from 'react';
import { Slider, Verdict } from '@/components/ui/Controls';
import { SimFrame, Step } from './SimFrame';
import { cn } from '@/lib/utils';
import { goldGroup } from '@/lib/clinical';


export default function COPDSim() {
  const [exac, setExac] = useState(0);
  const [hosp, setHosp] = useState(0);
  const [cat, setCat] = useState(14);
  const [mmrc, setMmrc] = useState(1);
  const [eos, setEos] = useState(220);

  const grp = goldGroup(exac, hosp, cat, mmrc);
  const ics = eos >= 300 ? 'favor' : eos >= 100 ? 'consider' : 'against';
  const tx = grp === 'A' ? 'LAMA (a long-acting bronchodilator)' : grp === 'B' ? 'LABA + LAMA in one inhaler' : `LABA + LAMA${eos >= 300 ? ' + ICS (triple)' : eos >= 100 ? ', add ICS if exacerbations continue' : '; avoid ICS'}`;
  const eosPos = Math.min(eos, 600) / 600 * 100;

  return (
    <SimFrame
      inputs={<>
        <Slider label="Moderate exacerbations last year" value={exac} min={0} max={4} onChange={setExac} hint="Needed steroids or antibiotics" />
        <Slider label="Hospitalized exacerbations last year" value={hosp} min={0} max={3} onChange={setHosp} />
        <Slider label="CAT score" value={cat} min={0} max={40} onChange={setCat} />
        <Slider label="mMRC dyspnea grade" value={mmrc} min={0} max={4} onChange={setMmrc} />
        <Slider label="Blood eosinophils" value={eos} min={0} max={600} step={10} unit=" /µL" onChange={setEos} />
      </>}
      output={<>
        <div className="grid grid-cols-2 gap-2 text-center text-sm">
          <div className="col-span-2 rounded-xl border-2 p-3 transition" style={{ borderColor: grp === 'E' ? 'rgb(244 63 94)' : 'transparent', background: grp === 'E' ? 'rgb(244 63 94 / .1)' : 'hsl(var(--muted) / .5)' }}>
            <div className="text-2xl font-bold">E</div><div className="text-xs text-muted-foreground">≥1 moderate or severe exacerbation</div>
          </div>
          {(['A', 'B'] as const).map((g) => (
            <div key={g} className={cn('rounded-xl border-2 p-3 transition', grp === g ? 'border-sky-500 bg-sky-500/10' : 'border-transparent bg-muted/50')}>
              <div className="text-2xl font-bold">{g}</div>
              <div className="text-xs text-muted-foreground">{g === 'A' ? 'mMRC 0–1 and CAT <10' : 'mMRC ≥2 or CAT ≥10'}</div>
            </div>
          ))}
        </div>
        <Verdict tone={grp === 'E' ? 'stop' : grp === 'B' ? 'warn' : 'ok'} title={`Group ${grp}: ${tx}`}>
          Plus smoking cessation, vaccines, inhaler technique, rescue SABA{grp !== 'A' ? ', pulmonary rehab' : ''}.
        </Verdict>
        <div className="rounded-xl border p-3">
          <div className="mb-2 text-sm font-semibold">Eosinophils and inhaled steroids</div>
          <div className="relative h-4 rounded-full" style={{ background: 'linear-gradient(90deg, rgb(244 63 94 / .5) 0 16.6%, rgb(245 158 11 / .5) 16.6% 50%, rgb(16 185 129 / .55) 50% 100%)' }}>
            <div className="absolute -top-1 h-6 w-1.5 rounded bg-foreground transition-all" style={{ left: `calc(${eosPos}% - 3px)` }} />
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>0</span><span>100</span><span>300</span><span>600+</span></div>
          <p className="mt-2 text-sm">{ics === 'favor' ? '≥300: ICS benefit likely. If still exacerbating on triple: dupilumab or mepolizumab.' : ics === 'consider' ? '100–299: consider ICS when exacerbations continue on LABA + LAMA.' : '<100: ICS unlikely to help; pneumonia risk.'}</p>
        </div>
        {grp === 'E' && <Step title="Still exacerbating on LABA + LAMA (± ICS)?">Eos ≥300 → biologic. Chronic bronchitis + FEV₁ &lt;50% → roflumilast. Former smoker → azithromycin.</Step>}
      </>}
    />
  );
}
