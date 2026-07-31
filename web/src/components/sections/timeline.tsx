export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="ml-1.5 border-l-2 border-line pl-8">
      {entries.map((entry, i) => (
        <li key={entry.year} className={`relative ${i === entries.length - 1 ? "" : "pb-9"}`}>
          <span
            className="absolute -left-[42px] top-1 size-3.5 rounded-full border-[3px] border-paper bg-leaf"
            aria-hidden="true"
          />
          <div className="font-serif text-2xl text-forest">{entry.year}</div>
          <h3 className="my-1 font-sans text-base font-semibold text-ink">{entry.title}</h3>
          <p className="max-w-[60ch] text-[14.5px] text-soft">{entry.description}</p>
        </li>
      ))}
    </ol>
  );
}
