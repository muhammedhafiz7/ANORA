import Link from "next/link";

const links = [
  { href: "#studio", label: "Studio" },
  { href: "#projects", label: "Projects" },
  { href: "#process", label: "Process" },
  { href: "#journal", label: "Journal" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 flex items-center justify-start">
        <Link
          href="/"
          className="text-[12px] uppercase tracking-widest text-bone flex-shrink-0"
        >
          Anora
        </Link>
        <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[11px] uppercase tracking-widest text-bone/80 hover:text-bone transition"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
