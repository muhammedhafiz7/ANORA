export default function KnownFor() {
  const rows = [
    { title: "Residential interiors", note: "Townhouses, apartments, country homes" },
    { title: "Architecture & layout", note: "Working alongside RIBA-registered partners" },
    { title: "Joinery & built-ins", note: "Drawn in-house, made in our workshops" },
    { title: "Furniture commissions", note: "One-off pieces, finished by hand" },
    { title: "Art & object curation", note: "Working with galleries we trust" },
  ];

  return (
    <section className="bg-cream py-24 md:py-32 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-10">
        <div className="col-span-12 md:col-span-4">
          <p className="eyebrow mb-6">— What we are known for</p>
          <h2 className="font-display text-4xl md:text-5xl font-light leading-[1.05] text-ink">
            A short list, kept short on purpose.
          </h2>
        </div>

        <ul className="col-span-12 md:col-span-8 divide-y divide-line border-y border-line">
          {rows.map((r) => (
            <li
              key={r.title}
              className="flex items-baseline justify-between gap-6 py-6 group"
            >
              <div className="flex items-baseline gap-6">
                <span className="text-mute text-xs">＋</span>
                <span className="font-display text-2xl md:text-3xl text-ink">
                  {r.title}
                </span>
              </div>
              <span className="hidden md:block text-xs text-mute uppercase tracking-widest">
                {r.note}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
