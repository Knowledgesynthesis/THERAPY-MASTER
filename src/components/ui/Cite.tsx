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
            {shortLabel(s.label, s.year)}
          </a>
        );
      })}
    </span>
  );
}

function shortLabel(label: string, year: number) {
  const m = label.match(/^([A-Za-z0-9/\-–. ]+?)(?: FDA label| \(|:| Guideline| Report| Summary| 20\d\d)/);
  const base = (m?.[1] ?? label).trim();
  return base.length > 22 ? base.slice(0, 20) + '…' : label.includes('FDA label') ? base : `${base} ${year}`;
}
