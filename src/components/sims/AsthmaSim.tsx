import { useState } from 'react';
import { Segmented, Toggle, Verdict } from '@/components/ui/Controls';
import { SimFrame } from './SimFrame';
import { cn } from '@/lib/utils';

const ADULT = [
  'As-needed low-dose ICS-formoterol (AIR)',
  'As-needed low-dose ICS-formoterol (AIR)',
  'Low-dose MART (ICS-formoterol daily + as needed)',
  'Medium-dose MART',
  'Refer: add-on LAMA, phenotype, biologic',
];
const CHILD = [
  'ICS taken whenever SABA is taken, or as-needed ICS-formoterol',
  'Daily low-dose ICS + as-needed SABA',
  'Medium-dose ICS, or low-dose ICS-LABA, or very-low-dose MART',
  'Medium-dose ICS-LABA, or low-dose MART; refer for advice',
  'Refer: phenotype, add-on therapy, biologic',
];

export default function AsthmaSim() {
  const [day, setDay] = useState(true);
  const [night, setNight] = useState(false);
  const [rel, setRel] = useState(true);
  const [limit, setLimit] = useState(false);
  const [age, setAge] = useState<'adult' | 'child'>('adult');
  const [step, setStep] = useState(1);
  const [attack, setAttack] = useState(false);

  const n = [day, night, rel, limit].filter(Boolean).length;
  const level = n === 0 ? 'Well controlled' : n <= 2 ? 'Partly controlled' : 'Uncontrolled';
  const color = n === 0 ? 'rgb(16 185 129)' : n <= 2 ? 'rgb(245 158 11)' : 'rgb(244 63 94)';
  const suggest = n === 0 && !attack ? Math.max(1, step - 1) : n >= 3 || attack ? Math.min(5, step + 1) : step;
  const plan = age === 'adult' ? ADULT : CHILD;

  return (
    <SimFrame
      inputs={<>
        <div className="text-sm font-semibold">In the past 4 weeks…</div>
        <Toggle label="Daytime symptoms more than twice a week" on={day} onChange={setDay} />
        <Toggle label="Any night waking from asthma" on={night} onChange={setNight} />
        <Toggle label={age === 'adult' ? 'SABA reliever more than twice a week' : 'Reliever more than twice a week'} on={rel} onChange={setRel} />
        <Toggle label="Any activity limitation" on={limit} onChange={setLimit} />
        <Toggle label="Severe attack in the past year" on={attack} onChange={setAttack} />
        <Segmented label="Age" value={age} onChange={setAge} options={[{ v: 'adult', l: '≥12 years' }, { v: 'child', l: '6–11 years' }]} />
        <Segmented label="Current GINA step" value={String(step) as '1'} onChange={(v) => setStep(Number(v))} options={[1, 2, 3, 4, 5].map((s) => ({ v: String(s) as '1', l: String(s) }))} />
      </>}
      output={<>
        <div className="flex items-center gap-3 rounded-xl border p-3">
          <svg viewBox="0 0 100 56" className="h-16 w-28" aria-hidden>
            <path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke="hsl(var(--muted))" strokeWidth={10} strokeLinecap="round" />
            <path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeDasharray={132} strokeDashoffset={132 - (n / 4) * 132} style={{ transition: 'all 400ms' }} />
          </svg>
          <div>
            <div className="text-lg font-bold" style={{ color }}>{level}</div>
            <div className="text-sm text-muted-foreground">{n} of 4 present</div>
          </div>
        </div>
        <div className="flex items-end gap-1.5" aria-label="GINA steps">
          {plan.map((_, i) => (
            <div key={i} className="flex-1">
              <div className={cn('rounded-t-lg border-x border-t p-1 text-center text-xs font-bold transition-all', i + 1 === suggest ? 'bg-primary text-primary-foreground' : i + 1 === step ? 'bg-muted' : 'bg-muted/40')} style={{ height: 30 + i * 22 }}>
                {i + 1}
              </div>
            </div>
          ))}
        </div>
        <Verdict tone={suggest > step ? 'warn' : suggest < step ? 'ok' : 'info'} title={suggest > step ? `Step up to ${suggest}` : suggest < step ? `Consider stepping down to ${suggest}` : `Stay at step ${step}`}>
          <b>Step {suggest}:</b> {plan[suggest - 1]}.{' '}
          {suggest > step ? 'First check inhaler technique, adherence, triggers and comorbidities.' : suggest < step ? 'After 2–3 months of good control; reduce ICS 25–50%, never to zero.' : ''}
        </Verdict>
        <p className="text-xs text-muted-foreground">{age === 'adult' ? 'Track 1 shown (preferred). Track 2 uses SABA as reliever with ICS-containing controller.' : 'Children 6–11: steps per GINA summary; budesonide-formoterol 80/4.5, max 8 inhalations/day.'} SABA alone is not recommended at any step.</p>
      </>}
    />
  );
}
