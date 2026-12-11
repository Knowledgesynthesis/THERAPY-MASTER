import { Link } from 'react-router-dom';
import { TOPICS, GROUPS } from '@/content/topics';
import { useProgress } from '@/store/progress';
import { topicMastery } from '@/lib/mastery';
import { Card } from '@/components/ui/Card';
import { Ring } from '@/components/ui/Ring';
import { TopicIcon } from '@/components/ui/TopicIcon';

export default function Topics() {
  const p = useProgress();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Topics</h1>
      {GROUPS.map((g) => (
        <section key={g}>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{g}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {TOPICS.filter((t) => t.group === g).map((t) => (
              <Link key={t.id} to={`/topics/${t.id}`}>
                <Card className="h-full p-4 transition hover:shadow-md" style={{ borderLeft: `4px solid hsl(${t.hue} 70% 50%)` }}>
                  <div className="flex items-center gap-3">
                    <TopicIcon name={t.icon} className="h-6 w-6" style={{ color: `hsl(${t.hue} 70% 45%)` }} />
                    <div className="flex-1 font-semibold">{t.name}</div>
                    <Ring value={topicMastery(t.id, p)} size={36} stroke={4} color={`hsl(${t.hue} 70% 50%)`} />
                  </div>
                  <ol className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {t.bigIdeas.map((b, i) => <li key={i} className="flex gap-2"><span className="font-bold" style={{ color: `hsl(${t.hue} 70% 45%)` }}>{i + 1}</span>{b}</li>)}
                  </ol>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
