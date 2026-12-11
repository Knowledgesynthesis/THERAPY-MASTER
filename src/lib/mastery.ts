import { QUESTIONS } from '@/content/questions';
import { CASES } from '@/content/cases';

interface P { answers: Record<string, boolean>; cases: Record<string, boolean>; visited: Record<string, boolean>; simmed: Record<string, boolean> }

/** 0–1: lesson opened (10%), simulator used (20%), questions right (50%), cases solved (20%). */
export function topicMastery(id: string, p: P) {
  const qs = QUESTIONS.filter((q) => q.topic === id);
  const cs = CASES.filter((c) => c.topic === id);
  const q = qs.length ? qs.filter((x) => p.answers[x.id]).length / qs.length : 1;
  const c = cs.length ? cs.filter((x) => p.cases[x.id]).length / cs.length : 1;
  return (p.visited[id] ? 0.1 : 0) + (p.simmed[id] ? 0.2 : 0) + q * 0.5 + c * 0.2 * (cs.length ? 1 : 0) + (cs.length ? 0 : 0.2 * q);
}
