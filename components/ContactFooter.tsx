export default function ContactFooter() {
  return (
    <section
      id="contact"
      className="relative bg-ink text-bone overflow-hidden"
    >
      <div className="relative h-[55vh] min-h-[440px]">
        <img
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2000&q=85"
          alt="Quiet interior with sheer linen curtains"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/80" />
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col items-center justify-center text-center">
          <p className="eyebrow text-bone/70 mb-8">— Begin a project</p>
          <h2 className="font-display font-light text-4xl md:text-7xl leading-[1.05] max-w-4xl">
            Let&apos;s shape something
            <br />
            considered, together.
          </h2>
          <a href="mailto:hello@anora.studio" className="mt-10 btn-line border-bone text-bone">
            hello@anora.studio
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>

      <div className="border-t border-bone/15">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-[11px] uppercase tracking-widest text-bone/70">
          <div>
            <p className="text-bone/40 mb-2">Studio</p>
            18 Charlotte Street
            <br />
            London W1T 1RG
          </div>
          <div>
            <p className="text-bone/40 mb-2">Contact</p>
            +44 20 7946 0692
            <br />
            hello@anora.studio
          </div>
          <div>
            <p className="text-bone/40 mb-2">Follow</p>
            Instagram
            <br />
            Pinterest
          </div>
          <div>
            <p className="text-bone/40 mb-2">Hours</p>
            Mon — Fri
            <br />
            09:00 — 18:00 GMT
          </div>
        </div>
      </div>

      <div className="overflow-hidden">
        <h3 className="font-display font-light text-bone leading-[0.78] tracking-tighter text-center text-[40vw] -mb-[7vw] select-none">
          Anora
        </h3>
      </div>

      <div className="border-t border-bone/15">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-widest text-bone/50">
          <p>© Anora Studio Ltd. 2026</p>
          <p>London — Worldwide</p>
        </div>
      </div>
    </section>
  );
}
