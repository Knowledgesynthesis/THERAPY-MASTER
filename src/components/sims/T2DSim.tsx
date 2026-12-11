import { useState } from 'react';
import { HeartPulse, Heart, Filter, Scale, Syringe } from 'lucide-react';
import { Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { SimFrame, Step } from './SimFrame';
import { cn } from '@/lib/utils';

export default function T2DSim() {
  const [a1c, setA1c] = useState(8.2);
  const [ascvd, setAscvd] = useState(false);
  const [hf, setHf] = useState(false);
  const [egfr, setEgfr] = useState(75);
  const [uacr, setUacr] = useState(15);
  const [obese, setObese] = useState(true);
  const [catabolic, setCatabolic] = useState(false);
  const [wt, setWt] = useState(90);

  const ckd = egfr < 60 || uacr >= 30;
  const gap = a1c - 7;
  const needInsulin = catabolic || a1c > 10;
  const organs = [
    { on: ascvd, icon: HeartPulse, label: 'ASCVD', pick: 'GLP-1 RA or SGLT2i with proven CV benefit' },
    { on: hf, icon: Heart, label: 'Heart failure', pick: 'SGLT2i (any EF); GLP-1 RA/tirzepatide if obese with HFpEF' },
    { on: ckd, icon: Filter, label: 'CKD', pick: egfr < 20 ? 'eGFR <20: GLP-1 RA (do not start SGLT2i)' : egfr < 30 ? 'SGLT2i (eGFR ≥20) and GLP-1 RA preferred for glucose at eGFR <30' : 'SGLT2i + GLP-1 RA (semaglutide for CKD)' },
    { on: obese, icon: Scale, label: 'Obesity', pick: 'Tirzepatide or semaglutide (largest weight loss)' },
  ];

  const metformin = egfr < 30 ? { tone: 'off' as const, t: 'Metformin: contraindicated (eGFR <30)' }
    : egfr < 45 ? { tone: 'warn' as const, t: 'Metformin: do not start at eGFR 30–45; if already on it, reduce dose' }
    : { tone: 'on' as const, t: 'Metformin: reasonable low-cost base' };

  const basalLo = Math.round(wt * 0.1);
  const basalHi = Math.round(wt * 0.2);

  return (
    <SimFrame
      inputs={<>
        <Slider label="A1C" value={a1c} min={6} max={13} step={0.1} unit="%" onChange={setA1c} hint={`Goal <7% for most → ${gap > 0 ? gap.toFixed(1) + '% above' : 'at goal'}`} />
        <Toggle label="ASCVD (MI, stroke, PAD)" on={ascvd} onChange={setAscvd} />
        <Toggle label="Heart failure" on={hf} onChange={setHf} />
        <Slider label="eGFR" value={egfr} min={10} max={120} unit="" onChange={setEgfr} />
        <Slider label="UACR" value={uacr} min={0} max={1000} step={5} unit=" mg/g" onChange={setUacr} />
        <Toggle label="BMI ≥30 / weight loss is a goal" on={obese} onChange={setObese} />
        <Toggle label="Catabolic: weight loss, polyuria, glucose ≥300" on={catabolic} onChange={setCatabolic} />
      </>}
      output={<>
        <div className="grid grid-cols-4 gap-2">
          {organs.map(({ on, icon: I, label }) => (
            <div key={label} className={cn('flex flex-col items-center rounded-xl border p-2 text-center text-[11px] font-medium transition-all', on ? 'scale-105 border-primary bg-primary/10 text-foreground' : 'text-muted-foreground opacity-50')}>
              <I className={cn('mb-1 h-6 w-6', on && 'animate-pulse text-primary')} />{label}
            </div>
          ))}
        </div>
        {needInsulin && (
          <Verdict tone="stop" title="Start insulin now (keep or add a GLP-1 RA)">
            A1C &gt;10%, glucose ≥300 mg/dL or catabolic symptoms. Basal {basalLo}–{basalHi} U/day ({wt} kg × 0.1–0.2 U/kg).
          </Verdict>
        )}
        <div className="space-y-2">
          {organs.filter((o) => o.on).map((o, i) => <Step key={o.label} n={i + 1} title={o.label} tone="on">{o.pick}. Give it regardless of A1C.</Step>)}
          <Step n={organs.filter((o) => o.on).length + 1} title={metformin.t} tone={metformin.tone} />
          {gap >= 1.5 && !needInsulin && <Step title="Start two agents at once" tone="warn">A1C is {gap.toFixed(1)}% above goal (≥1.5%): combination therapy from the start.</Step>}
          {!organs.some((o) => o.on) && <Step title="No compelling organ indication" tone="default">Choose by A1C gap, weight goal, hypoglycemia risk and cost. GLP-1–based drugs before insulin.</Step>}
        </div>
        <div className="rounded-xl border p-3">
          <div className="flex items-center gap-2 font-semibold"><Syringe className="h-4 w-4" /> Basal insulin starter</div>
          <Slider label="Weight" value={wt} min={40} max={180} unit=" kg" onChange={setWt} />
          <div className="mt-2 text-sm">Start <b>{basalLo}–{basalHi} U</b> once daily (or 10 U). Titrate to fasting 80–130 mg/dL. Above <b>{Math.round(wt * 0.5)} U/day</b> (0.5 U/kg), think overbasalization: add a GLP-1 RA or prandial coverage instead.</div>
        </div>
      </>}
    />
  );
}
