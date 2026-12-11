import type { ReactNode } from 'react';

/** Two-pane layout: inputs on the left, live result on the right (stacked on phones). */
export function SimFrame({ inputs, output }: { inputs: ReactNode; output: ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="space-y-3 rounded-2xl border bg-muted/30 p-4">{inputs}</div>
      <div className="space-y-3">{output}</div>
    </div>
  );
}

export function Step({ n, title, children, tone = 'default' }: { n?: number | string; title: string; children?: ReactNode; tone?: 'default' | 'on' | 'off' | 'warn' }) {
  const cls = {
    default: 'border',
    on: 'border-emerald-500/50 bg-emerald-500/10',
    off: 'border-dashed opacity-60',
    warn: 'border-amber-500/50 bg-amber-500/10',
  }[tone];
  return (
    <div className={`rounded-xl p-3 transition-all ${cls}`}>
      <div className="flex items-center gap-2 font-semibold">
        {n !== undefined && <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-background px-1.5 text-xs shadow-sm">{n}</span>}
        <span>{title}</span>
      </div>
      {children && <div className="mt-1 text-sm text-muted-foreground">{children}</div>}
    </div>
  );
}
