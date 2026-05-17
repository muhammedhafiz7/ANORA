export default function Philosophy() {
  const pieces = [
    {
      img: "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?auto=format&fit=crop&w=900&q=80",
      title: "Considered materials",
      copy: "Stone, lime plaster and aged oak — chosen for how they soften with time.",
    },
    {
      img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
      title: "Quiet proportion",
      copy: "Rooms drawn around the way light moves through them, hour by hour.",
    },
    {
      img: "https://images.unsplash.com/photo-1601993957728-1e56ab70c5a8?auto=format&fit=crop&w=900&q=80",
      title: "Personal objects",
      copy: "Pieces collected slowly — commissioned, inherited, found on travels.",
    },
  ];

  return (
    <section id="studio" className="bg-cream py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-16 md:mb-24">
          <p className="eyebrow col-span-12 md:col-span-3">
            — The Anora philosophy
          </p>
          <div className="col-span-12 md:col-span-9">
            <p className="font-display text-3xl md:text-5xl leading-[1.15] font-light text-ink max-w-3xl">
              We design homes that feel still. Spaces shaped around the people
              who will live in them, drawn from a palette of materials meant to
              age well and be inherited.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {pieces.map((p) => (
            <article key={p.title}>
              <div className="aspect-[4/5] bg-bone overflow-hidden mb-5">
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="font-display text-2xl text-ink mb-2">{p.title}</h3>
              <p className="text-sm text-mute leading-relaxed max-w-xs">
                {p.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
