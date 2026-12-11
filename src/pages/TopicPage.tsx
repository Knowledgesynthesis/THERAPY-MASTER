import { Suspense, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AlertOctagon, ArrowLeft, BookOpen, Brain, CalendarClock, Pill, SlidersHorizontal, Sparkles, Stethoscope, AlertTriangle } from 'lucide-react';
import { TOPIC } from '@/content/topics';
import { QUESTIONS } from '@/content/questions';
import { CASES } from '@/content/cases';
import { SIMS } from '@/components/sims';
import { useProgress } from '@/store/progress';
import { Ladder } from '@/components/visual/Ladder';
import { Timeline } from '@/components/visual/Timeline';
import { DrugGrid } from '@/components/visual/DrugGrid';
import { QuizRunner } from '@/components/quiz/QuizRunner';
import { Card } from '@/components/ui/Card';
import { Cite } from '@/components/ui/Cite';
import { TopicIcon } from '@/components/ui/TopicIcon';
import { cn } from '@/lib/utils';
import NotFound from './NotFound';

const TABS = [
  { k: 'learn', l: 'Learn', icon: BookOpen },
  { k: 'simulate', l: 'Simulate', icon: SlidersHorizontal },
  { k: 'drugs', l: 'Drugs', icon: Pill },
  { k: 'monitor', l: 'Monitor', icon: CalendarClock },
  { k: 'quiz', l: 'Quiz', icon: Brain },
] as const;
type Tab = (typeof TABS)[number]['k'];

export default function TopicPage() {
  const { id = '' } = useParams();
  const t = TOPIC[id];
  const [sp, setSp] = useSearchParams();
  const tab = (TABS.some((x) => x.k === sp.get('tab')) ? sp.get('tab') : 'learn') as Tab;
  const visit = useProgress((s) => s.visit);
  const sim = useProgress((s) => s.sim);
  const [quizKey, setQuizKey] = useState(0);

  useEffect(() => { if (t) visit(t.id); }, [t, visit]);
  useEffect(() => { if (t && tab === 'simulate') sim(t.id); }, [t, tab, sim]);

  if (!t) return <NotFound />;
  const Sim = t.sim ? SIMS[t.sim] : undefined;
  const qs = QUESTIONS.filter((q) => q.topic === t.id);
  const cs = CASES.filter((c) => c.topic === t.id);
  const accent = `hsl(${t.hue} 70% 50%)`;

  return (
    <div>
      <Link to="/topics" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Topics</Link>
      <div className="mb-4 flex items-start gap-3">
        <span className="rounded-2xl p-3" style={{ background: `hsl(${t.hue} 70% 50% / .15)` }}>
          <TopicIcon name={t.icon} className="h-7 w-7" style={{ color: accent }} />
        </span>
        <div>
          <h1 className="text-2xl font-bold">{t.name}</h1>
          <p className="text-muted-foreground">{t.oneLiner}</p>
        </div>
      </div>

      <div className="sticky top-14 z-20 -mx-4 mb-5 overflow-x-auto border-b bg-background/90 px-4 backdrop-blur" role="tablist">
        <div className="flex gap-1">
          {TABS.map((x) => (
            <button
              key={x.k}
              role="tab"
              aria-selected={tab === x.k}
              onClick={() => setSp(x.k === 'learn' ? {} : { tab: x.k }, { replace: true })}
              className={cn('flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition', tab === x.k ? 'text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground')}
              style={tab === x.k ? { borderColor: accent } : undefined}
            >
              <x.icon className="h-4 w-4" /> {x.l}
            </button>
          ))}
        </div>
      </div>

      {tab === 'learn' && (
        <div className="space-y-6">
          <div className="grid gap-3 md:grid-cols-3">
            {t.bigIdeas.map((b, i) => (
              <Card key={i} className="p-4" style={{ borderTop: `3px solid ${accent}` }}>
                <div className="mb-1 text-3xl font-black" style={{ color: accent }}>{i + 1}</div>
                <p className="text-sm leading-relaxed">{b}</p>
              </Card>
            ))}
          </div>
          <div className="flex items-start gap-2 rounded-xl border border-dashed p-3 text-sm">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <span><b>What changed:</b> {t.updated}</span>
          </div>
          <section>
            <h2 className="mb-2 text-lg font-semibold">Treatment ladder</h2>
            <Ladder topic={t} />
          </section>
          <section className="grid gap-4 md:grid-cols-2">
            <Card className="p-4">
              <h3 className="mb-2 flex items-center gap-2 font-semibold"><AlertTriangle className="h-4 w-4 text-amber-500" /> Common mistakes</h3>
              <ul className="space-y-2 text-sm">
                {t.pitfalls.map((p, i) => <li key={i} className="flex gap-2"><span className="text-amber-500">✕</span><span>{p.text} <Cite ids={p.src} /></span></li>)}
              </ul>
            </Card>
            <Card className="p-4">
              <h3 className="mb-2 flex items-center gap-2 font-semibold"><AlertOctagon className="h-4 w-4 text-rose-500" /> Send in / admit</h3>
              <ul className="space-y-2 text-sm">
                {t.admit.map((a, i) => <li key={i} className="flex gap-2"><span className="text-rose-500">●</span>{a}</li>)}
              </ul>
            </Card>
          </section>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">Sources: <Cite ids={t.src} /></div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setSp({ tab: 'simulate' })} className="inline-flex items-center gap-2 rounded-xl px-4 py-2 font-medium text-white" style={{ background: accent }}><SlidersHorizontal className="h-4 w-4" /> Try the simulator</button>
            {cs.map((c) => <Link key={c.id} to={`/cases/${c.id}`} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-medium hover:bg-muted"><Stethoscope className="h-4 w-4" /> Case: {c.title}</Link>)}
          </div>
        </div>
      )}

      {tab === 'simulate' && (
        <div>
          <h2 className="mb-1 text-lg font-semibold">{t.simTitle}</h2>
          <p className="mb-4 text-sm text-muted-foreground">Change the patient. The plan on the right updates as you go.</p>
          {Sim ? <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-muted" />}><Sim /></Suspense> : <p>No simulator yet.</p>}
        </div>
      )}

      {tab === 'drugs' && <DrugGrid drugs={t.drugs} hue={t.hue} />}

      {tab === 'monitor' && (
        <div>
          <h2 className="mb-1 text-lg font-semibold">What to check, and when</h2>
          <p className="text-sm text-muted-foreground">Tap a point on the timeline.</p>
          <Timeline items={t.monitoring} hue={t.hue} />
        </div>
      )}

      {tab === 'quiz' && (
        <Card className="mx-auto max-w-2xl p-4 sm:p-6">
          <QuizRunner key={`${t.id}-${quizKey}`} questions={qs} onDone={() => setQuizKey((k) => k + 1)} />
        </Card>
      )}
    </div>
  );
}
