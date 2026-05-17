export default function StudioPortrait() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-10 items-center">
        <div className="col-span-12 md:col-span-5">
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=1200&q=85"
              alt="Two designers conferring in a sunlit studio"
              className="h-full w-full object-cover grayscale contrast-105"
            />
          </div>
        </div>

        <div className="col-span-12 md:col-span-7">
          <p className="eyebrow mb-6">— A small studio</p>
          <p className="font-display text-3xl md:text-4xl leading-[1.2] font-light max-w-2xl text-ink">
            We are a six-person practice working on a handful of projects at a
            time. Each commission is led by a founder from the first sketch to
            the final delivery — long, slow, and properly drawn.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-8 max-w-lg">
            <div>
              <p className="font-display text-4xl text-ink">42</p>
              <p className="eyebrow mt-2">Homes completed</p>
            </div>
            <div>
              <p className="font-display text-4xl text-ink">11</p>
              <p className="eyebrow mt-2">Years of practice</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
