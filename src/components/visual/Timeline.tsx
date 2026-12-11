import { useState } from 'react';
import type { MonitorItem } from '@/content/types';
import { Cite } from '@/components/ui/Cite';
import { cn } from '@/lib/utils';

/** Monitoring timeline on a log-like scale so day 7 and year 1 both fit. */
export function Timeline({ items, hue }: { items: MonitorItem[]; hue: number }) {
  const sorted = [...items].sort((a, b) => a.dayOffset - b.dayOffset);
  const [sel, setSel] = useState(0);
  const max = Math.max(...sorted.map((i) => i.dayOffset), 30);
  const pos = (d: number) => (Math.log10(d + 1) / Math.log10(max + 1)) * 100;
  const cur = sorted[sel];
  return (
    <div>
      <div className="relative mx-3 mb-10 mt-8 h-1 rounded-full bg-muted">
        <div className="absolute inset-y-0 left-0 rounded-full transition-all duration-500" style={{ width: `${pos(cur.dayOffset)}%`, background: `hsl(${hue} 70% 50%)` }} />
        {sorted.map((m, i) => (
          <button
            key={m.when + i}
            type="button"
            onClick={() => setSel(i)}
            aria-label={`${m.when}: ${m.what}`}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${pos(m.dayOffset)}%` }}
          >
            <span
              className={cn('block h-4 w-4 rounded-full border-2 border-background transition-transform', i === sel ? 'scale-150' : 'hover:scale-125')}
              style={{ background: i <= sel ? `hsl(${hue} 70% 50%)` : 'hsl(var(--muted-foreground) / 0.5)' }}
            />
            <span className={cn('absolute left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium', i % 2 ? 'top-4' : '-top-7', i === sel ? 'text-foreground' : 'text-muted-foreground')}>{m.when}</span>
          </button>
        ))}
      </div>
      <div className="rounded-xl border p-3" aria-live="polite">
        <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{cur.when}</div>
        <div className="mt-0.5 font-semibold">{cur.what}</div>
        <div className="mt-1 text-sm text-muted-foreground">{cur.why}</div>
        <Cite ids={cur.src} className="mt-2" />
      </div>
    </div>
  );
}
