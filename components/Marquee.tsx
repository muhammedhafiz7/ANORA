export default function Marquee() {
  const words = [
    "Crafted Interior Spaces",
    "Timeless Design",
    "Considered Materials",
    "Calm Residences",
    "Drawn by Hand",
  ];
  const line = words.join(" / ") + " / ";

  return (
    <section className="bg-ink text-bone py-10 overflow-hidden border-y border-bone/10">
      <div className="marquee whitespace-nowrap">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="font-display font-light text-[10vw] md:text-[6vw] leading-none px-6"
          >
            {line.repeat(3)}
          </span>
        ))}
      </div>
    </section>
  );
}
