import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Layers, SlidersHorizontal, Stethoscope } from 'lucide-react';
import { TOPICS, GROUPS } from '@/content/topics';
import { QUESTIONS } from '@/content/questions';
import { CASES } from '@/content/cases';
import { useProgress } from '@/store/progress';
import { Card } from '@/components/ui/Card';
import { Ring } from '@/components/ui/Ring';
import { TopicIcon } from '@/components/ui/TopicIcon';
import { topicMastery } from '@/lib/mastery';

export default function Home() {
  const p = useProgress();
  const overall = TOPICS.reduce((a, t) => a + topicMastery(t.id, p), 0) / TOPICS.length;
  const correct = Object.values(p.answers).filter(Boolean).length;
  const next = TOPICS.find((t) => topicMastery(t.id, p) < 1) ?? TOPICS[0];

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/15 via-background to-violet-500/10 p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Master chronic disease therapy by doing it.</h1>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Ten conditions. For each: the treatment ladder, a live simulator where you change the patient and watch the plan change, drug flip cards, a monitoring timeline, and questions that test decisions. Updated to ADA 2026, AHA/ACC 2025–2026, KDIGO 2024, GOLD 2027 and GINA 2026.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to={`/topics/${next.id}`} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 font-medium text-primary-foreground">
                {overall > 0 ? 'Continue' : 'Start'} with {next.name} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/practice" className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-medium hover:bg-muted">Mixed practice</Link>
            </div>
          </div>
          <div className="flex items-center gap-4 self-start rounded-2xl bg-background/70 p-4 shadow-sm">
            <Ring value={overall} size={84} stroke={8} label="Overall mastery" />
            <div className="text-sm">
              <div className="font-semibold">Overall mastery</div>
              <div className="text-muted-foreground">{correct}/{QUESTIONS.length} questions right</div>
              <div className="text-muted-foreground">{Object.keys(p.cases).length}/{CASES.length} cases solved</div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-4">
        {[
          { icon: SlidersHorizontal, t: 'Simulate', d: 'Move sliders, watch the plan change.' },
          { icon: Stethoscope, t: 'Cases', d: 'Branching patients with feedback on every choice.' },
          { icon: Brain, t: 'Practice', d: 'Decision questions, retry what you missed.' },
          { icon: Layers, t: 'Drug cards', d: 'Flip to recall doses and cautions.' },
        ].map((f) => (
          <div key={f.t} className="flex items-start gap-3 rounded-2xl border p-4">
            <f.icon className="mt-0.5 h-5 w-5 text-primary" />
            <div><div className="font-semibold">{f.t}</div><div className="text-sm text-muted-foreground">{f.d}</div></div>
          </div>
        ))}
      </section>

      {GROUPS.map((g) => (
        <section key={g}>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{g}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.filter((t) => t.group === g).map((t) => (
              <Link key={t.id} to={`/topics/${t.id}`}>
                <Card className="group flex h-full items-start gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-md">
                  <span className="rounded-xl p-2" style={{ background: `hsl(${t.hue} 70% 50% / .15)` }}>
                    <TopicIcon name={t.icon} className="h-6 w-6" style={{ color: `hsl(${t.hue} 70% 45%)` }} />
                  </span>
                  <div className="flex-1">
                    <div className="font-semibold">{t.name}</div>
                    <div className="mt-0.5 text-sm text-muted-foreground">{t.oneLiner}</div>
                  </div>
                  <Ring value={topicMastery(t.id, p)} size={40} stroke={4} color={`hsl(${t.hue} 70% 50%)`} />
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
