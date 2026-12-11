import { SOURCES } from '@/content/sources';
import { useProgress } from '@/store/progress';
import { Button } from '@/components/ui/Button';

const NOT_CONFIRMED = [
  'AHA/ACC/HFSA 2022 heart failure guideline: full text was not reachable; HF doses checked against FDA labels and a 2024 dosing review.',
  'ICD after "≥3 months of GDMT" and CRT criteria (LBBB, QRS ≥150 ms): standard criteria, not re-read in the 2022 text.',
  'GOLD 2027 group A (LAMA first) and group E (≥1 moderate or severe exacerbation): read in GOLD key-changes documents, not the full report. ICS eosinophil cut-offs are from earlier GOLD reports.',
  'Levothyroxine "start low" dose for older adults: the label gives no number. ATA 2014 and 2016 items and the ATA 2026 pregnancy guideline were read through summaries.',
  'Osteoporosis treatment thresholds, very-high-risk definition and drug-holiday timing: Endocrine Society 2020 and AACE 2020 positions, not re-read.',
  'Lipid goal for LDL ≥190 / FH, and simulator LDL projections: averages from guideline tables and outcome trials, not individual predictions.',
  'All guideline and trial DOIs were confirmed in PubMed except the 2026 HFpEF pathway, which links to the ACC key-takeaways sheet.',
  'KDIGO per-cell monitoring frequency: shown as "1–4 times a year by risk", not cell by cell.',
  'Hypertension follow-up interval (about monthly until controlled) and initial lab list: common practice, not found in the summaries read.',
];

export default function Sources() {
  const reset = useProgress((s) => s.reset);
  const sorted = [...SOURCES].sort((a, b) => b.year - a.year);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Sources and how they were checked</h1>
        <p className="mt-1 text-muted-foreground">Doses were checked against current FDA labels on DailyMed; thresholds and treatment steps against the guideline text or its official summary. Every clinical card links to its source.</p>
      </div>
      <section className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-4">
        <h2 className="font-semibold">Read only in summary or not confirmed</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{NOT_CONFIRMED.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <section>
        <h2 className="mb-2 font-semibold">{SOURCES.length} sources</h2>
        <ul className="divide-y rounded-2xl border">
          {sorted.map((s) => (
            <li key={s.id} className="flex items-start gap-3 p-3 text-sm">
              <span className="w-12 shrink-0 font-semibold tabular-nums text-muted-foreground">{s.year}</span>
              <span className="flex-1">
                <a href={s.url} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">{s.label}</a>
                {s.note && <span className="block text-xs text-muted-foreground">{s.note}</span>}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-2xl border p-4 text-sm">
        <h2 className="font-semibold">Your progress</h2>
        <p className="mt-1 text-muted-foreground">Saved in this browser only. Works offline after the first visit.</p>
        <Button variant="outline" className="mt-3" onClick={() => { if (confirm('Clear all progress?')) reset(); }}>Reset progress</Button>
      </section>
    </div>
  );
}
