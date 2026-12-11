import { SRC } from '@/content/sources';

/** Small citation chips that link to the primary source. */
export function Cite({ ids, className = '' }: { ids?: string[]; className?: string }) {
  if (!ids?.length) return null;
  return (
    <span className={`inline-flex flex-wrap gap-1 align-middle ${className}`}>
      {ids.map((id) => {
        const s = SRC[id];
        if (!s) return null;
        return (
          <a
            key={id}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            title={s.label + (s.note ? ` (${s.note})` : '')}
            className="rounded-md border px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {shortLabel(id, s.label)}
          </a>
        );
      })}
    </span>
  );
}

const SHORT: Record<string, string> = {
  ada26: 'ADA 2026', htn25: 'AHA/ACC BP 2025', lip26: 'ACC/AHA lipids 2026', lip18tbl: 'ACC/AHA 2018 table',
  hf22: 'AHA/ACC/HFSA HF 2022', ckm26: 'CKM guideline 2026', hfpef26: 'ACC HFpEF 2026', hfdose24: 'GDMT dosing 2024',
  kdigo24: 'KDIGO 2024', gold27: 'GOLD 2027', gina26: 'GINA 2026', gina25tbl: 'GINA 2025 table', ata14: 'ATA 2014',
  ata16: 'ATA 2016', ata26preg: 'ATA pregnancy 2026', uspstf25: 'USPSTF 2025', endo20: 'Endocrine Soc. 2020',
  pathway2: 'PATHWAY-2', improveit: 'IMPROVE-IT', fourier: 'FOURIER', clear: 'CLEAR Outcomes', orion: 'ORION-10/11',
  strong: 'STRONG-HF', albert: 'Albert 2011', reduce: 'REDUCE', 'lbl-anabolic': 'Anabolic labels',
};

function shortLabel(id: string, label: string) {
  if (SHORT[id]) return SHORT[id];
  if (id.startsWith('lbl-')) return label.replace(/ \(.*\)/, '').replace(' FDA label', '') + ' label';
  return label.length > 24 ? label.slice(0, 22) + '…' : label;
}
