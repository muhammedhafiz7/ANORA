export default function FeaturedProject() {
  return (
    <section id="projects" className="bg-cream pb-24 md:pb-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="relative">
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
              alt="Bright kitchen with travertine island and arched windows"
              className="h-full w-full object-cover"
            />
          </div>

          <aside className="hidden md:block absolute right-8 bottom-8 bg-cream p-8 max-w-sm shadow-sm border border-line">
            <p className="eyebrow mb-3">— Featured residence</p>
            <h2 className="font-display text-3xl text-ink leading-tight mb-3">
              Marylebone House
            </h2>
            <p className="text-sm text-mute leading-relaxed mb-5">
              A four-storey townhouse reimagined as a quiet family home —
              limewashed walls, hand-thrown stoneware and a kitchen carved from
              a single block of travertine.
            </p>
            <a href="#" className="btn-line">
              View project
              <span aria-hidden>→</span>
            </a>
          </aside>
        </div>

        <div className="md:hidden mt-6">
          <p className="eyebrow mb-2">— Featured residence</p>
          <h2 className="font-display text-3xl text-ink leading-tight">
            Marylebone House
          </h2>
          <p className="text-sm text-mute mt-3 leading-relaxed">
            A four-storey townhouse reimagined as a quiet family home —
            limewashed walls, hand-thrown stoneware and a kitchen carved from a
            single block of travertine.
          </p>
          <a href="#" className="btn-line mt-5">
            View project <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
