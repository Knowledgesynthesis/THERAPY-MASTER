import { useState } from 'react';
import { ChevronDown, ChevronUp, Pill } from 'lucide-react';
import type { Topic, Rung } from '@/content/types';
import { cn } from '@/lib/utils';
import { Cite } from '@/components/ui/Cite';

const toneStyle: Record<Rung['tone'], { bar: string; chip: string; label: string }> = {
  base: { bar: 'bg-slate-400', chip: 'bg-slate-500/15 text-slate-700 dark:text-slate-200', label: 'Foundation' },
  core: { bar: 'bg-sky-500', chip: 'bg-sky-500/15 text-sky-800 dark:text-sky-200', label: 'Core' },
  add: { bar: 'bg-violet-500', chip: 'bg-violet-500/15 text-violet-800 dark:text-violet-200', label: 'Escalate' },
  special: { bar: 'bg-amber-500', chip: 'bg-amber-500/15 text-amber-800 dark:text-amber-200', label: 'Special' },
  urgent: { bar: 'bg-rose-500', chip: 'bg-rose-500/15 text-rose-800 dark:text-rose-200', label: 'Urgent' },
};

/** Treatment ladder: a staircase you climb one step at a time. */
export function Ladder({ topic }: { topic: Topic }) {
  const [at, setAt] = useState(0);
  const rungs = topic.ladder;
  const drug = (n: string) => topic.drugs.find((d) => d.name === n);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">Tap a step, or walk the ladder with the arrows.</p>
        <div className="flex gap-1">
          <button aria-label="Previous step" className="rounded-lg border p-1.5 hover:bg-muted disabled:opacity-40" disabled={at === 0} onClick={() => setAt(at - 1)}><ChevronUp className="h-4 w-4" /></button>
          <button aria-label="Next step" className="rounded-lg border p-1.5 hover:bg-muted disabled:opacity-40" disabled={at === rungs.length - 1} onClick={() => setAt(at + 1)}><ChevronDown className="h-4 w-4" /></button>
        </div>
      </div>
      <ol className="relative space-y-2">
        {rungs.map((r, i) => {
          const t = toneStyle[r.tone];
          const open = i === at;
          return (
            <li key={r.id} style={{ marginLeft: `${Math.min(i, 6) * 10}px` }} className="transition-all">
              <div className={cn('flex overflow-hidden rounded-xl border transition', open ? 'shadow-md ring-2 ring-primary/40' : 'hover:bg-muted/60', i > at && 'opacity-70')}>
                <span className={cn('w-1.5 shrink-0', t.bar)} />
                <div className="flex-1">
                  <button type="button" onClick={() => setAt(i)} aria-expanded={open} className="w-full p-3 text-left">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-bold">{i + 1}</span>
                      <span className="font-semibold">{r.title}</span>
                      {t.label.toLowerCase() !== r.title.toLowerCase() && <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide', t.chip)}>{t.label}</span>}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">{r.when}</span>
                  </button>
                  {open && (
                    <div className="fade-in px-3 pb-3 text-sm leading-relaxed">
                      {r.action}
                      {!!r.drugs?.length && (
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">
                          {r.drugs.map((n) => {
                            const d = drug(n);
                            return (
                              <div key={n} className="rounded-lg bg-muted/70 p-2 text-xs">
                                <div className="flex items-center gap-1 font-semibold"><Pill className="h-3 w-3" />{n}</div>
                                {d && <div className="mt-0.5 text-muted-foreground">{d.dose}</div>}
                                {d && <Cite ids={d.src} className="mt-1" />}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
