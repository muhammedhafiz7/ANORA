export default function Process() {
  const steps = [
    {
      n: "01",
      title: "Listen",
      copy: "We begin with long conversations — about how you live, what you have collected, the light at home.",
    },
    {
      n: "02",
      title: "Draw",
      copy: "Plans are drawn by hand before they are drawn by machine. Materials are gathered into a single palette.",
    },
    {
      n: "03",
      title: "Make",
      copy: "We oversee every joinery shop, every mason, every upholsterer — until the room is properly finished.",
    },
  ];

  return (
    <section id="process" className="bg-cream py-24 md:py-32 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-20">
          <div className="col-span-12 md:col-span-3">
            <p className="eyebrow">— A clean creative process</p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display text-4xl md:text-6xl font-light leading-[1.05] text-ink max-w-3xl">
              Three quiet stages, repeated for every home we take on.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-10 items-start">
          <div className="col-span-12 md:col-span-6">
            <div className="aspect-[4/3] bg-bone p-10 flex items-center justify-center">
              <svg
                viewBox="0 0 400 300"
                className="w-full h-auto text-ink/70"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
              >
                <rect x="40" y="60" width="320" height="200" />
                <line x1="40" y1="160" x2="360" y2="160" />
                <line x1="200" y1="60" x2="200" y2="260" />
                <rect x="60" y="80" width="120" height="60" />
                <rect x="220" y="80" width="120" height="60" />
                <rect x="60" y="180" width="120" height="60" />
                <rect x="220" y="180" width="120" height="60" />
                <circle cx="120" cy="110" r="14" />
                <circle cx="280" cy="110" r="14" />
                <path d="M70 220 q50 -30 100 0" />
                <path d="M230 220 q50 -30 100 0" />
              </svg>
            </div>
          </div>

          <ol className="col-span-12 md:col-span-6 space-y-10">
            {steps.map((s) => (
              <li
                key={s.n}
                className="grid grid-cols-12 gap-4 border-t border-line pt-6"
              >
                <span className="col-span-2 eyebrow">{s.n}</span>
                <div className="col-span-10">
                  <h3 className="font-display text-2xl text-ink mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-mute leading-relaxed max-w-md">
                    {s.copy}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
