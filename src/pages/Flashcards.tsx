import { useMemo, useState } from 'react';
import { Check, RotateCcw, Shuffle, X } from 'lucide-react';
import { TOPICS } from '@/content/topics';
import { useProgress } from '@/store/progress';
import { Button } from '@/components/ui/Button';
import { Cite } from '@/components/ui/Cite';
import { cn } from '@/lib/utils';

const ALL = TOPICS.flatMap((t) => t.drugs.map((d) => ({ ...d, topic: t })));

export default function Flashcards() {
  const known = useProgress((s) => s.known);
  const setKnown = useProgress((s) => s.setKnown);
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [seed, setSeed] = useState(0);
  const deck = useMemo(() => {
    const d = ALL.filter((c) => !onlyUnknown || !known[c.topic.id + c.name]);
    if (!seed) return d;
    return [...d].sort(() => Math.random() - 0.5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onlyUnknown, seed]);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const c = deck[Math.min(i, deck.length - 1)];
  const knownCount = ALL.filter((x) => known[x.topic.id + x.name]).length;

  const go = (k: boolean) => {
    if (!c) return;
    setKnown(c.topic.id + c.name, k);
    setFlip(false);
    setI((x) => (x + 1) % Math.max(1, deck.length));
  };

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-bold">Drug cards</h1>
      <p className="text-muted-foreground">Recall the dose and the main caution, then flip. {knownCount}/{ALL.length} marked known.</p>
      <div className="my-4 flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => { setSeed((s) => s + 1); setI(0); setFlip(false); }}><Shuffle className="h-4 w-4" /> Shuffle</Button>
        <Button variant={onlyUnknown ? 'primary' : 'outline'} onClick={() => { setOnlyUnknown(!onlyUnknown); setI(0); setFlip(false); }}>Only ones I don't know</Button>
      </div>
      {!c ? (
        <div className="rounded-2xl border p-8 text-center">All known. <button className="font-medium text-primary" onClick={() => setOnlyUnknown(false)}>Show all</button></div>
      ) : (
        <>
          <div className="[perspective:1200px]">
            <button
              type="button"
              onClick={() => setFlip(!flip)}
              aria-label={flip ? 'Show front' : 'Show answer'}
              className="relative h-80 w-full transition-transform duration-500 [transform-style:preserve-3d]"
              style={{ transform: flip ? 'rotateY(180deg)' : undefined }}
            >
              <div aria-hidden={flip} className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 bg-card p-6 [backface-visibility:hidden]" style={{ borderColor: `hsl(${c.topic.hue} 70% 50%)` }}>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{c.topic.name}</div>
                <div className="mt-2 text-3xl font-bold">{c.name}</div>
                <div className="mt-1 text-muted-foreground">{c.cls}</div>
                <div className="mt-6 text-sm text-muted-foreground">Starting dose? Main caution? Tap to flip.</div>
              </div>
              <div aria-hidden={!flip} className="absolute inset-0 overflow-auto rounded-3xl border-2 bg-card p-5 text-left [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ borderColor: `hsl(${c.topic.hue} 70% 50%)` }}>
                <div className="font-bold">{c.name}</div>
                <div className="mt-2 text-sm"><b>Dose:</b> {c.dose}</div>
                {c.monitor && <div className="mt-2 text-sm"><b>Monitor:</b> {c.monitor}</div>}
                {c.avoid && <div className="mt-2 text-sm"><b>Avoid:</b> {c.avoid}</div>}
                {c.why && <div className="mt-2 text-sm italic text-muted-foreground">{c.why}</div>}
              </div>
            </button>
          </div>
          {flip && <div className="mt-2"><Cite ids={c.src} /></div>}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm tabular-nums text-muted-foreground">{Math.min(i, deck.length - 1) + 1} / {deck.length}</span>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => go(false)} className={cn(known[c.topic.id + c.name] === false && 'border-rose-500')}><X className="h-4 w-4 text-rose-500" /> Again</Button>
              <Button onClick={() => go(true)}><Check className="h-4 w-4" /> Knew it</Button>
            </div>
          </div>
          <button className="mt-6 inline-flex items-center gap-1 text-xs text-muted-foreground" onClick={() => ALL.forEach((x) => setKnown(x.topic.id + x.name, false))}><RotateCcw className="h-3 w-3" /> Reset card progress</button>
        </>
      )}
    </div>
  );
}
