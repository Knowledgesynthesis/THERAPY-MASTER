import { useState } from 'react';
import { Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { SimFrame } from './SimFrame';

const TABS = [25, 50, 75, 88, 100, 112, 125, 137, 150, 175, 200, 300];
const nearestTab = (x: number) => TABS.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));

export default function HypoSim() {
  const [kg, setKg] = useState(70);
  const [frail, setFrail] = useState(false);
  const [week, setWeek] = useState(3);

  const full = kg * 1.6;
  const tab = nearestTab(full);
  // T4 half-life ~7 days → fraction of new steady state reached
  const frac = (w: number) => 1 - Math.pow(0.5, (w * 7) / 7);
  const pts = Array.from({ length: 13 }, (_, w) => [w, frac(w)] as const);
  const X = (w: number) => 20 + (w / 12) * 270;
  const Y = (f: number) => 110 - f * 95;
  const ready = week >= 4;

  return (
    <SimFrame
      inputs={<>
        <Slider label="Weight" value={kg} min={35} max={160} unit=" kg" onChange={setKg} />
        <Toggle label="Older adult, frail or coronary disease" on={frail} onChange={setFrail} />
        <Slider label="Weeks since the dose change" value={week} min={0} max={12} onChange={setWeek} />
      </>}
      output={<>
        <Verdict tone={frail ? 'warn' : 'ok'} title={frail ? 'Start low and go slow' : `Full dose ≈ ${Math.round(full)} mcg/day → ${tab} mcg tablet`}>
          {frail ? 'Start well below 1.6 mcg/kg (12.5–25 mcg/day with coronary disease) and raise by 12.5–25 mcg every 4–8 weeks by TSH.' : '1.6 mcg/kg/day. Empty stomach, 30–60 minutes before breakfast, 4 h apart from calcium, iron and PPIs.'}
        </Verdict>
        <div className="rounded-xl border p-3">
          <div className="mb-1 text-sm font-semibold">Why wait 4–8 weeks for TSH?</div>
          <svg viewBox="0 0 300 135" className="w-full" role="img" aria-label="Approach to steady state over weeks">
            <line x1={20} y1={110} x2={290} y2={110} stroke="currentColor" strokeOpacity=".3" />
            <line x1={20} y1={15} x2={290} y2={15} stroke="rgb(16 185 129)" strokeDasharray="4 3" />
            <text x={292} y={18} fontSize={8} textAnchor="end" fill="rgb(16 185 129)">steady state</text>
            <rect x={X(6)} y={10} width={X(8) - X(6)} height={100} fill="rgb(16 185 129 / .12)" />
            <text x={(X(6) + X(8)) / 2} y={124} fontSize={8} textAnchor="middle" fill="currentColor">check TSH</text>
            <polyline fill="none" stroke="hsl(var(--primary))" strokeWidth={2.5} points={pts.map(([w, f]) => `${X(w)},${Y(f)}`).join(' ')} />
            <circle cx={X(week)} cy={Y(frac(week))} r={5} fill={ready ? 'rgb(16 185 129)' : 'rgb(245 158 11)'} style={{ transition: 'all 300ms' }} />
            {[0, 2, 4, 6, 8, 10, 12].map((w) => <text key={w} x={X(w)} y={133} fontSize={8} textAnchor="middle" fill="currentColor" opacity={0.6}>{w}w</text>)}
          </svg>
          <p className="text-sm">Week {week}: T4 level is about <b>{Math.round(frac(week) * 100)}%</b> of its new steady state (half-life ~7 days), and TSH lags behind it. {ready ? 'TSH now reflects the dose.' : 'Too early: TSH will mislead you.'}</p>
        </div>
      </>}
    />
  );
}
