import { useState } from 'react';
import { Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { SimFrame, Step } from './SimFrame';
import { boneTier } from '@/lib/clinical';


export default function OsteoSim() {
  const [t, setT] = useState(-2.6);
  const [hipVert, setHipVert] = useState(false);
  const [recent, setRecent] = useState(false);
  const [multiple, setMultiple] = useState(false);
  const [mof, setMof] = useState(15);
  const [hip, setHip] = useState(2);
  const [cv, setCv] = useState(false);
  const [crcl, setCrcl] = useState(60);

  const tier = boneTier({ t, hipVert, recent, multiple, mof, hip });
  const pos = ((t + 4.5) / 6) * 100; // −4.5 … +1.5

  return (
    <SimFrame
      inputs={<>
        <Slider label="Lowest T-score" value={t} min={-4.5} max={1.5} step={0.1} onChange={setT} />
        <Toggle label="Hip or vertebral fragility fracture (ever)" on={hipVert} onChange={setHipVert} />
        <Toggle label="Fracture in the past 12 months" on={recent} onChange={setRecent} />
        <Toggle label="Multiple fractures or fracture on therapy" on={multiple} onChange={setMultiple} />
        <Slider label="FRAX 10-y major osteoporotic fracture" value={mof} min={0} max={50} unit="%" onChange={setMof} />
        <Slider label="FRAX 10-y hip fracture" value={hip} min={0} max={20} step={0.5} unit="%" onChange={setHip} />
        <Toggle label="MI or stroke in the past year" on={cv} onChange={setCv} />
        <Slider label="Creatinine clearance" value={crcl} min={10} max={120} unit=" mL/min" onChange={setCrcl} />
      </>}
      output={<>
        <div className="rounded-xl border p-3">
          <div className="relative h-8 overflow-hidden rounded-lg" style={{ background: 'linear-gradient(90deg, rgb(244 63 94 / .7) 0 33.3%, rgb(245 158 11 / .6) 33.3% 58.3%, rgb(16 185 129 / .6) 58.3% 100%)' }}>
            <div className="absolute top-0 h-full w-1 bg-foreground transition-all" style={{ left: `${pos}%` }} />
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>−4.5</span><span>−2.5 osteoporosis</span><span>−1.0</span><span>+1.5</span></div>
        </div>
        <Verdict tone={tier === 'very' ? 'stop' : tier === 'high' ? 'warn' : 'ok'} title={tier === 'very' ? 'Very high risk: anabolic first' : tier === 'high' ? 'High risk: treat' : tier === 'osteopenia' ? 'Osteopenia below FRAX thresholds' : 'Normal bone density'}>
          {tier === 'very' ? (cv ? 'Romosozumab is off the table (MI/stroke in past year): teriparatide or abaloparatide, then an antiresorptive.' : 'Romosozumab 12 months, or teriparatide/abaloparatide, then an antiresorptive.')
            : tier === 'high' ? (crcl < 35 ? 'CrCl <35: avoid bisphosphonates → denosumab (check calcium; plan follow-on therapy).' : 'Alendronate or risedronate; zoledronic acid yearly if oral not tolerated.')
            : 'Calcium from diet, vitamin D, exercise, fall prevention; repeat DXA per risk.'}
        </Verdict>
        <Step title="Treatment thresholds">Hip/vertebral fracture, or T ≤ −2.5, or osteopenia with FRAX ≥20% major or ≥3% hip.</Step>
        {(tier === 'high' || tier === 'very') && <Step title="Never stop denosumab cold" tone="warn">Rebound vertebral fractures; follow with a bisphosphonate.</Step>}
      </>}
    />
  );
}
