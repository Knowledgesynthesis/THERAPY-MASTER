import { useState } from 'react';
import { AlertTriangle, Eye, Target } from 'lucide-react';
import type { Drug } from '@/content/types';
import { Cite } from '@/components/ui/Cite';
import { cn } from '@/lib/utils';

/** Flip cards: front = name + class (guess the dose), back = dose, monitoring, cautions. */
export function DrugGrid({ drugs, hue }: { drugs: Drug[]; hue: number }) {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const allOpen = drugs.every((d) => flipped[d.name]);
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Say the starting dose out loud, then flip.</p>
        <button className="text-sm font-medium text-primary" onClick={() => setFlipped(allOpen ? {} : Object.fromEntries(drugs.map((d) => [d.name, true])))}>
          {allOpen ? 'Hide all' : 'Show all'}
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {drugs.map((d) => {
          const open = !!flipped[d.name];
          return (
            <div key={d.name} className={cn('rounded-xl border transition hover:shadow-md', open && 'bg-muted/40')} style={{ borderTop: `3px solid hsl(${hue} 70% 50%)` }}>
              <button type="button" onClick={() => setFlipped((f) => ({ ...f, [d.name]: !f[d.name] }))} aria-expanded={open} className="flex w-full items-start justify-between gap-2 p-3 text-left">
                <span>
                  <span className="block font-semibold">{d.name}</span>
                  <span className="block text-xs text-muted-foreground">{d.cls}</span>
                </span>
                <span className="text-[10px] font-medium uppercase text-muted-foreground">{open ? 'hide' : 'flip'}</span>
              </button>
              {open && (
                <div className="fade-in space-y-1.5 px-3 pb-3 text-sm">
                  <div className="flex gap-1.5"><Target className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{d.dose}</span></div>
                  {d.monitor && <div className="flex gap-1.5"><Eye className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" /><span className="text-muted-foreground">{d.monitor}</span></div>}
                  {d.avoid && <div className="flex gap-1.5"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" /><span className="text-muted-foreground">{d.avoid}</span></div>}
                  {d.why && <div className="text-xs italic text-muted-foreground">{d.why}</div>}
                  <Cite ids={d.src} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
