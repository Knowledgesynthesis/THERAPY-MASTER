import { useState } from 'react';
import { Segmented, Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { SimFrame, Step } from './SimFrame';
import { mmiDose } from '@/lib/clinical';

type Trab = 'pos' | 'neg' | 'na';
type Up = 'high-diffuse' | 'nodular' | 'low' | 'na';


export default function HyperSim() {
  const [trab, setTrab] = useState<Trab>('na');
  const [up, setUp] = useState<Up>('na');
  const [preg, setPreg] = useState(false);
  const [x, setX] = useState(1.8);

  let dx = 'Order TRAb first';
  let plan = 'TRAb positive confirms Graves without a scan. If negative: radioactive iodine uptake scan (not in pregnancy or breastfeeding).';
  let tone: 'info' | 'warn' | 'ok' | 'stop' = 'info';
  if (trab === 'pos' || up === 'high-diffuse') { dx = 'Graves disease'; tone = 'warn'; plan = preg ? 'Pregnancy: PTU in the first trimester; radioiodine contraindicated.' : 'Methimazole 12–18 months, radioiodine, or thyroidectomy. Beta-blocker for symptoms.'; }
  else if (up === 'nodular') { dx = 'Toxic nodule or multinodular goiter'; tone = 'warn'; plan = 'Radioiodine or surgery preferred (rarely remits on methimazole).'; }
  else if (up === 'low') { dx = 'Thyroiditis or exogenous hormone'; tone = 'ok'; plan = 'Beta-blocker only. NSAID or steroid if painful. Recheck in 4–6 weeks for a hypothyroid phase. Check thyroglobulin if exogenous intake suspected.'; }
  else if (trab === 'neg') { dx = 'Not Graves by TRAb'; plan = 'Get an uptake scan to separate nodular disease from thyroiditis.'; }

  return (
    <SimFrame
      inputs={<>
        <Segmented label="TRAb" value={trab} onChange={setTrab} options={[{ v: 'na', l: 'Not done' }, { v: 'pos', l: 'Positive' }, { v: 'neg', l: 'Negative' }]} />
        <Segmented label="Uptake scan" value={up} onChange={setUp} options={[{ v: 'na', l: 'Not done' }, { v: 'high-diffuse', l: 'High, diffuse' }, { v: 'nodular', l: 'Hot nodule(s)' }, { v: 'low', l: 'Low' }]} />
        <Toggle label="Pregnant or planning" on={preg} onChange={setPreg} />
        <Slider label="Free T4 × upper limit of normal" value={x} min={0.8} max={3.5} step={0.1} unit="×" onChange={setX} />
      </>}
      output={<>
        <Verdict tone={tone} title={dx}>{plan}</Verdict>
        {(trab === 'pos' || up === 'high-diffuse') && (
          <div className="rounded-xl border p-3">
            <div className="text-xs font-semibold uppercase text-muted-foreground">{preg ? 'Outside the first trimester' : 'Methimazole starting dose'}</div>
            <div className="text-2xl font-bold">{mmiDose(x)}</div>
            <div className="mt-2 flex h-3 overflow-hidden rounded-full text-[0px]">
              <span className="flex-[0.5] bg-emerald-400" /><span className="flex-[0.5] bg-yellow-400" /><span className="flex-[1] bg-orange-500" /><span className="flex-[1] bg-rose-500" />
            </div>
            <div className="flex justify-between text-[10px] text-muted-foreground"><span>1×</span><span>1.5×</span><span>2×</span><span>3×</span></div>
            <p className="mt-2 text-sm text-muted-foreground">Recheck FT4 and T3 in 2–6 weeks (TSH stays low for months). Baseline CBC and LFTs; stop and check CBC for fever or sore throat.</p>
          </div>
        )}
        <Step title="Symptoms now">Propranolol 10–40 mg 3–4×/day or atenolol 25–100 mg 1–2×/day for HR &gt;90, older adults or CVD.</Step>
      </>}
    />
  );
}
