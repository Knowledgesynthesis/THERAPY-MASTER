import { Activity, Bone, Droplet, Filter, Flame, Gauge, Heart, HeartPulse, Wind, type LucideIcon } from 'lucide-react';

const MAP: Record<string, LucideIcon> = { Activity, Bone, Droplet, Filter, Flame, Gauge, Heart, HeartPulse, Wind };

export function TopicIcon({ name, className, style }: { name: string; className?: string; style?: React.CSSProperties }) {
  const I = MAP[name] ?? Activity;
  return <I className={className} style={style} aria-hidden />;
}
