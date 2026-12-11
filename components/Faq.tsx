export function Faq({ items, className = "" }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <div className={`divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white ${className}`}>
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="np flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream text-lg transition group-open:rotate-45 group-open:bg-brand group-open:text-white">+</span>
          </summary>
          <p className="np px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
